import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { verifyAdminRequest, recordAuditLog } from "@/lib/adminAuth";
import { pool, query, queryOne } from "@/lib/serverDb";
import { submitToIndexNow } from "@/lib/indexnow";
import { SITE_URL } from "@/lib/seo";
import { stripOffTopicSectionCovers } from "@/data/guidesData";
import {
  ensureGuideTables,
  GuideSubmissionItem,
  invalidateApprovedGuidesCache,
  isValidGuideAction,
  isValidGuideStatus,
  sanitizeSections,
  stripHtml,
  validateGuideSubmission,
} from "@/lib/guideSubmissionsDb";

export const dynamic = "force-dynamic";

function verifyBotSecret(req: NextRequest): boolean {
  const configuredSecret = process.env.GUIDE_BOT_SECRET || process.env.CRON_SECRET || "";
  if (!configuredSecret) return false;
  const authHeader = req.headers.get("authorization") || "";
  const token = authHeader.replace(/^Bearer\s+/i, "").trim();
  if (!token || token.length !== configuredSecret.length) return false;
  try {
    return crypto.timingSafeEqual(Buffer.from(token), Buffer.from(configuredSecret));
  } catch {
    return false;
  }
}

export async function GET(req: NextRequest) {
  const { errorResponse } = await verifyAdminRequest(req, true);
  if (errorResponse) return errorResponse;

  try {
    if (!pool) {
      return NextResponse.json({ submissions: [], pendingCount: 0 });
    }

    await ensureGuideTables();

    const url = new URL(req.url);
    const statusFilter = (url.searchParams.get("status") || "all").toLowerCase();
    const search = (url.searchParams.get("q") || "").trim();

    const conditions: string[] = [];
    const params: any[] = [];

    if (isValidGuideStatus(statusFilter)) {
      params.push(statusFilter);
      conditions.push(`status = $${params.length}`);
    }

    if (search) {
      params.push(`%${search}%`);
      const idx = params.length;
      conditions.push(
        `(title ILIKE $${idx} OR slug ILIKE $${idx} OR summary ILIKE $${idx} OR submitted_by ILIKE $${idx})`
      );
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

    const [submissions, pendingRow] = await Promise.all([
      query<GuideSubmissionItem>(
        `SELECT id, slug, title, summary, category, author, published_at, last_verified,
                read_time, cover_image, tags, related_slugs, sections, source_urls,
                needs_human_signoff, submitted_by, status, reviewed_by, reviewed_at,
                review_note, created_at, updated_at
         FROM public.guide_submissions
         ${whereClause}
         ORDER BY
           CASE WHEN status = 'pending' THEN 0 ELSE 1 END ASC,
           created_at DESC
         LIMIT 100;`,
        params
      ),
      queryOne<{ count: string }>(
        `SELECT COUNT(*)::text as count FROM public.guide_submissions WHERE status = 'pending';`
      ),
    ]);

    return NextResponse.json({
      submissions,
      pendingCount: parseInt(pendingRow?.count || "0", 10),
    });
  } catch (err: any) {
    console.error("Error fetching guide submissions:", err);
    return NextResponse.json({ error: "Failed to load guide submissions." }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  let actorId: string | null = null;
  const isBotAuthorized = verifyBotSecret(req);

  if (!isBotAuthorized) {
    const { admin, errorResponse } = await verifyAdminRequest(req, true);
    if (errorResponse) return errorResponse;
    actorId = admin?.id || null;
  }

  try {
    if (!pool) {
      return NextResponse.json(
        { error: "Database connection (DATABASE_URL) is not configured on the server." },
        { status: 503 }
      );
    }

    await ensureGuideTables();
    const body = await req.json();
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
    }

    const validated = validateGuideSubmission(body as Record<string, unknown>);
    if (!validated.ok) {
      return NextResponse.json({ error: validated.error }, { status: 400 });
    }

    const g = validated.data;
    const existing = await queryOne<{ id: string; status: string }>(
      `SELECT id, status FROM public.guide_submissions WHERE slug = $1 LIMIT 1;`,
      [g.slug]
    );

    if (existing && existing.status === "approved") {
      return NextResponse.json(
        { error: `Guide '${g.slug}' is already approved and live. Edit or delete it in /admin first.` },
        { status: 409 }
      );
    }

    // Always force status = 'pending' on ingestion regardless of payload
    const saved = await queryOne<GuideSubmissionItem>(
      `INSERT INTO public.guide_submissions (
         slug, title, summary, category, author, published_at, last_verified,
         read_time, cover_image, tags, related_slugs, sections, source_urls,
         needs_human_signoff, submitted_by, status, updated_at
       )
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10::jsonb, $11::jsonb, $12::jsonb, $13::jsonb, $14, $15, 'pending', NOW())
       ON CONFLICT (slug) DO UPDATE SET
         title = EXCLUDED.title,
         summary = EXCLUDED.summary,
         category = EXCLUDED.category,
         author = EXCLUDED.author,
         published_at = EXCLUDED.published_at,
         last_verified = EXCLUDED.last_verified,
         read_time = EXCLUDED.read_time,
         cover_image = EXCLUDED.cover_image,
         tags = EXCLUDED.tags,
         related_slugs = EXCLUDED.related_slugs,
         sections = EXCLUDED.sections,
         source_urls = EXCLUDED.source_urls,
         needs_human_signoff = EXCLUDED.needs_human_signoff,
         submitted_by = EXCLUDED.submitted_by,
         status = 'pending',
         reviewed_by = NULL,
         reviewed_at = NULL,
         updated_at = NOW()
       RETURNING id, slug, title, summary, category, author, published_at, last_verified,
                 read_time, cover_image, tags, related_slugs, sections, source_urls,
                 needs_human_signoff, submitted_by, status, reviewed_by, reviewed_at,
                 review_note, created_at, updated_at;`,
      [
        g.slug,
        g.title,
        g.summary,
        g.category,
        g.author,
        g.publishedAt,
        g.lastVerified,
        g.readTime,
        g.coverImage,
        JSON.stringify(g.tags),
        JSON.stringify(g.relatedSlugs),
        JSON.stringify(g.sections),
        JSON.stringify(g.sourceUrls),
        g.needsHumanSignoff,
        g.submittedBy,
      ]
    );

    if (!saved) {
      return NextResponse.json({ error: "Failed to save pending guide submission." }, { status: 500 });
    }

    if (actorId) {
      await recordAuditLog(actorId, "GUIDE_SUBMISSION_CREATED", saved.id, {
        slug: saved.slug,
        submittedBy: saved.submitted_by,
      });
    }

    const coverUrl = `${SITE_URL}${
      saved.cover_image.startsWith("/") ? saved.cover_image : `/api/guide-cover/${saved.slug}`
    }`;

    return NextResponse.json(
      {
        ok: true,
        submission: saved,
        status: "pending",
        guideUrl: `${SITE_URL}/guides/${saved.slug}`,
        coverUrl,
        reelCoverUrl: `${SITE_URL}/api/guide-cover/${saved.slug}?format=reel`,
        squareCoverUrl: `${SITE_URL}/api/guide-cover/${saved.slug}?format=square`,
        adminUrl: `${SITE_URL}/admin`,
        message: "Guide saved as pending. Approve in /admin -> Pending Guides to publish live.",
      },
      { status: 201 }
    );
  } catch (err: any) {
    console.error("Error saving pending guide:", err);
    return NextResponse.json({ error: "Failed to save pending guide submission." }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  const { admin, errorResponse } = await verifyAdminRequest(req, true);
  if (errorResponse) return errorResponse;

  try {
    await ensureGuideTables();
    const body = await req.json();
    const id = typeof body?.id === "string" ? body.id.trim() : "";
    const action = body?.action;
    const reviewNote =
      typeof body?.reviewNote === "string" && body.reviewNote.trim()
        ? stripHtml(body.reviewNote).slice(0, 300)
        : null;

    if (!id) {
      return NextResponse.json({ error: "Submission id is required." }, { status: 400 });
    }
    if (!isValidGuideAction(action)) {
      return NextResponse.json({ error: "Invalid action. Use 'approve' or 'decline'." }, { status: 400 });
    }

    const existing = await queryOne<GuideSubmissionItem>(
      `SELECT id, slug, title, summary, category, author, published_at, last_verified,
              read_time, cover_image, tags, related_slugs, sections, source_urls,
              needs_human_signoff, submitted_by, status, reviewed_by, reviewed_at,
              review_note, created_at, updated_at
       FROM public.guide_submissions
       WHERE id = $1;`,
      [id]
    );

    if (!existing) {
      return NextResponse.json({ error: "Guide submission not found." }, { status: 404 });
    }

    let finalTitle = existing.title;
    if (typeof body?.title === "string" && body.title.trim()) {
      const cleanTitle = stripHtml(body.title);
      if (cleanTitle.length > 55) {
        return NextResponse.json({ error: "Title must stay <= 55 characters." }, { status: 400 });
      }
      finalTitle = cleanTitle;
    }

    let finalSummary = existing.summary;
    if (typeof body?.summary === "string" && body.summary.trim()) {
      const cleanSummary = stripHtml(body.summary);
      if (cleanSummary.length < 20 || cleanSummary.length > 155) {
        return NextResponse.json({ error: "Summary must be 20–155 characters." }, { status: 400 });
      }
      finalSummary = cleanSummary;
    }

    let finalSections = existing.sections;
    if (body?.sections !== undefined) {
      const parsedSections = sanitizeSections(body.sections);
      if (!parsedSections) {
        return NextResponse.json({ error: "Edited sections JSON is invalid." }, { status: 400 });
      }
      finalSections = parsedSections;
    }
    if (action === "approve" && Array.isArray(finalSections)) {
      finalSections = stripOffTopicSectionCovers(finalSections, finalTitle);
    }

    const nextStatus = action === "approve" ? "approved" : "declined";
    const updated = await queryOne<GuideSubmissionItem>(
      `UPDATE public.guide_submissions
       SET status = $1,
           title = $2,
           summary = $3,
           sections = $4::jsonb,
           reviewed_by = $5,
           reviewed_at = NOW(),
           review_note = $6,
           updated_at = NOW()
       WHERE id = $7
       RETURNING id, slug, title, summary, category, author, published_at, last_verified,
                 read_time, cover_image, tags, related_slugs, sections, source_urls,
                 needs_human_signoff, submitted_by, status, reviewed_by, reviewed_at,
                 review_note, created_at, updated_at;`,
      [nextStatus, finalTitle, finalSummary, JSON.stringify(finalSections), admin!.id, reviewNote, id]
    );

    invalidateApprovedGuidesCache();
    try {
      revalidatePath("/guides");
      revalidatePath(`/guides/${existing.slug}`);
      revalidatePath("/sitemap.xml");
      revalidatePath("/");
    } catch {
      // Non-fatal outside Next request context
    }

    const publishedUrl = `${SITE_URL}/guides/${existing.slug}`;
    const coverImageUrl = existing.cover_image.startsWith("http")
      ? existing.cover_image
      : `${SITE_URL}${existing.cover_image}`;
    let socialWebhookTriggered = false;

    if (action === "approve") {
      submitToIndexNow([publishedUrl, `${SITE_URL}/guides`]).catch(() => {});

      const socialWebhookUrl = (process.env.SOCIAL_BOT_WEBHOOK_URL || "").trim();
      if (socialWebhookUrl && /^https:\/\//i.test(socialWebhookUrl)) {
        const socialSecret = (process.env.SOCIAL_BOT_SECRET || "").trim();
        try {
          const hookRes = await fetch(socialWebhookUrl, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              ...(socialSecret ? { Authorization: `Bearer ${socialSecret}` } : {}),
            },
            body: JSON.stringify({
              event: "guide_published",
              url: publishedUrl,
              slug: existing.slug,
              title: finalTitle,
              summary: finalSummary,
              category: existing.category,
              cover_image: coverImageUrl,
              square_image: `${SITE_URL}/api/guide-cover/${existing.slug}?format=square`,
              reel_image: `${SITE_URL}/api/guide-cover/${existing.slug}?format=reel`,
              tags: existing.tags || [],
              series_covers: (finalSections || [])
                .map((s) => s.image?.src)
                .filter((s): s is string => typeof s === "string" && s.length > 0),
            }),
            signal: AbortSignal.timeout(5000),
          });
          socialWebhookTriggered = hookRes.ok;
        } catch (hookErr) {
          console.warn("Social bot webhook dispatch failed (non-fatal):", hookErr);
        }
      }
    }

    await recordAuditLog(
      admin!.id,
      action === "approve" ? "GUIDE_SUBMISSION_APPROVED" : "GUIDE_SUBMISSION_DECLINED",
      id,
      {
        slug: existing.slug,
        title: finalTitle,
        reviewNote,
        socialWebhookTriggered,
      }
    );

    return NextResponse.json({
      submission: updated,
      publishedUrl,
      socialWebhookTriggered,
    });
  } catch (err: any) {
    console.error("Error moderating guide submission:", err);
    return NextResponse.json({ error: "Failed to moderate guide submission." }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const { admin, errorResponse } = await verifyAdminRequest(req, true);
  if (errorResponse) return errorResponse;

  try {
    await ensureGuideTables();
    const url = new URL(req.url);
    const id = url.searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Submission id is required." }, { status: 400 });
    }

    const deleted = await queryOne<{ id: string; slug: string }>(
      `DELETE FROM public.guide_submissions WHERE id = $1 RETURNING id, slug;`,
      [id]
    );
    if (!deleted) {
      return NextResponse.json({ error: "Guide submission not found." }, { status: 404 });
    }

    invalidateApprovedGuidesCache();
    try {
      revalidatePath("/guides");
      revalidatePath(`/guides/${deleted.slug}`);
      revalidatePath("/sitemap.xml");
    } catch {
      // Non-fatal
    }

    await recordAuditLog(admin!.id, "GUIDE_SUBMISSION_DELETED", id, { slug: deleted.slug });
    return NextResponse.json({ deleted: true, id });
  } catch (err: any) {
    console.error("Error deleting guide submission:", err);
    return NextResponse.json({ error: "Failed to delete guide submission." }, { status: 500 });
  }
}
