import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { verifyAdminRequest, recordAuditLog } from "@/lib/adminAuth";
import { pool, query, queryOne } from "@/lib/serverDb";
import {
  DescriptionSubmissionItem,
  ensureDescriptionTables,
  invalidateDescriptionOverrideCache,
  isValidDescriptionAction,
  isValidDescriptionStatus,
  stripHtmlTags,
} from "@/lib/descriptionSubmissionsDb";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const { errorResponse } = await verifyAdminRequest(req, true);
  if (errorResponse) return errorResponse;

  try {
    if (!pool) {
      return NextResponse.json({ submissions: [], pendingCount: 0 });
    }

    await ensureDescriptionTables();

    const url = new URL(req.url);
    const statusFilter = (url.searchParams.get("status") || "all").toLowerCase();
    const search = (url.searchParams.get("q") || "").trim();

    const conditions: string[] = [];
    const params: any[] = [];

    if (isValidDescriptionStatus(statusFilter)) {
      params.push(statusFilter);
      conditions.push(`status = $${params.length}`);
    }

    if (search) {
      params.push(`%${search}%`);
      const idx = params.length;
      conditions.push(
        `(manga_title ILIKE $${idx} OR manga_slug ILIKE $${idx} OR submitted_by_name ILIKE $${idx} OR proposed_description ILIKE $${idx})`
      );
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

    const [submissions, pendingRow] = await Promise.all([
      query<DescriptionSubmissionItem>(
        `SELECT id, manga_slug, manga_id, manga_title, proposed_description, current_description,
                submitted_by_name, edit_reason, status, ip_address, reviewed_by, reviewed_at, review_note, created_at
         FROM public.description_submissions
         ${whereClause}
         ORDER BY
           CASE WHEN status = 'pending' THEN 0 ELSE 1 END ASC,
           created_at DESC
         LIMIT 200;`,
        params
      ),
      queryOne<{ count: string }>(
        `SELECT COUNT(*)::text as count FROM public.description_submissions WHERE status = 'pending';`
      ),
    ]);

    return NextResponse.json({
      submissions,
      pendingCount: parseInt(pendingRow?.count || "0", 10),
    });
  } catch (err: any) {
    console.error("Error fetching description submissions:", err);
    return NextResponse.json({ error: "Failed to load description submissions." }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  const { admin, errorResponse } = await verifyAdminRequest(req, true);
  if (errorResponse) return errorResponse;

  try {
    await ensureDescriptionTables();
    const body = await req.json();
    const id = typeof body?.id === "string" ? body.id.trim() : "";
    const action = body?.action;
    const reviewNote =
      typeof body?.reviewNote === "string" && body.reviewNote.trim()
        ? stripHtmlTags(body.reviewNote).slice(0, 300)
        : null;

    if (!id) {
      return NextResponse.json({ error: "Submission id is required." }, { status: 400 });
    }
    if (!isValidDescriptionAction(action)) {
      return NextResponse.json({ error: "Invalid action. Use 'approve' or 'decline'." }, { status: 400 });
    }

    const existing = await queryOne<DescriptionSubmissionItem>(
      `SELECT id, manga_slug, manga_id, manga_title, proposed_description, current_description,
              submitted_by_name, edit_reason, status, ip_address, reviewed_by, reviewed_at, review_note, created_at
       FROM public.description_submissions
       WHERE id = $1;`,
      [id]
    );

    if (!existing) {
      return NextResponse.json({ error: "Description submission not found." }, { status: 404 });
    }

    let finalDescription = existing.proposed_description;
    if (action === "approve" && typeof body?.editedDescription === "string" && body.editedDescription.trim()) {
      const cleaned = stripHtmlTags(body.editedDescription);
      if (cleaned.length < 40 || cleaned.length > 2500) {
        return NextResponse.json(
          { error: "Edited description must be between 40 and 2,500 characters." },
          { status: 400 }
        );
      }
      finalDescription = cleaned;
    }

    const nextStatus = action === "approve" ? "approved" : "declined";

    const updated = await queryOne<DescriptionSubmissionItem>(
      `UPDATE public.description_submissions
       SET status = $1,
           proposed_description = $2,
           reviewed_by = $3,
           reviewed_at = NOW(),
           review_note = $4
       WHERE id = $5
       RETURNING id, manga_slug, manga_id, manga_title, proposed_description, current_description,
                 submitted_by_name, edit_reason, status, ip_address, reviewed_by, reviewed_at, review_note, created_at;`,
      [nextStatus, finalDescription, admin!.id, reviewNote, id]
    );

    if (action === "approve" && updated) {
      await query(
        `INSERT INTO public.manga_overrides (manga_slug, description_override, reason, updated_by, updated_at)
         VALUES ($1, $2, $3, $4, NOW())
         ON CONFLICT (manga_slug) DO UPDATE SET
           description_override = EXCLUDED.description_override,
           reason = COALESCE(EXCLUDED.reason, public.manga_overrides.reason),
           updated_by = EXCLUDED.updated_by,
           updated_at = NOW();`,
        [
          updated.manga_slug,
          finalDescription,
          `Approved community description by ${updated.submitted_by_name}`,
          admin!.id,
        ]
      );

      invalidateDescriptionOverrideCache(updated.manga_slug);
      try {
        revalidatePath(`/manga/${updated.manga_slug}`);
        revalidatePath(`/release-date/${updated.manga_slug}`);
      } catch {
        // Non-fatal in non-Next test contexts
      }
    }

    await recordAuditLog(
      admin!.id,
      action === "approve" ? "DESCRIPTION_SUBMISSION_APPROVED" : "DESCRIPTION_SUBMISSION_DECLINED",
      id,
      {
        mangaSlug: existing.manga_slug,
        mangaTitle: existing.manga_title,
        submittedBy: existing.submitted_by_name,
        reviewNote,
      }
    );

    return NextResponse.json({ submission: updated });
  } catch (err: any) {
    console.error("Error moderating description submission:", err);
    return NextResponse.json({ error: "Failed to moderate description submission." }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const { admin, errorResponse } = await verifyAdminRequest(req, true);
  if (errorResponse) return errorResponse;

  try {
    await ensureDescriptionTables();
    const url = new URL(req.url);
    const id = url.searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Submission id is required." }, { status: 400 });
    }

    const deleted = await queryOne<{ id: string; manga_slug: string }>(
      `DELETE FROM public.description_submissions WHERE id = $1 RETURNING id, manga_slug;`,
      [id]
    );
    if (!deleted) {
      return NextResponse.json({ error: "Submission not found." }, { status: 404 });
    }

    await recordAuditLog(admin!.id, "DESCRIPTION_SUBMISSION_DELETED", id, {
      mangaSlug: deleted.manga_slug,
    });

    return NextResponse.json({ deleted: true, id });
  } catch (err: any) {
    console.error("Error deleting description submission:", err);
    return NextResponse.json({ error: "Failed to delete submission." }, { status: 500 });
  }
}
