import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { getClientIp } from "@/lib/adminAuth";
import { pool, queryOne } from "@/lib/serverDb";
import {
  ensureDescriptionTables,
  validateDescriptionSubmission,
} from "@/lib/descriptionSubmissionsDb";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validation = validateDescriptionSubmission(body);
    if (!validation.ok) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const {
      mangaSlug,
      mangaId,
      mangaTitle,
      proposedDescription,
      currentDescription,
      submittedByName,
      editReason,
    } = validation.data;
    const ipAddress = getClientIp(req);

    if (pool) {
      await ensureDescriptionTables();

      // Basic rate limit: max 5 pending edits per IP within 15 minutes
      if (ipAddress && ipAddress !== "unknown" && ipAddress !== "::1" && ipAddress !== "127.0.0.1") {
        const recentRow = await queryOne<{ count: string }>(
          `SELECT COUNT(*)::text as count
           FROM public.description_submissions
           WHERE ip_address = $1
             AND created_at >= NOW() - INTERVAL '15 minutes';`,
          [ipAddress]
        );
        if (parseInt(recentRow?.count || "0", 10) >= 5) {
          return NextResponse.json(
            { error: "Too many description submissions. Please wait a few minutes and try again." },
            { status: 429 }
          );
        }
      }

      const duplicate = await queryOne<{ id: string }>(
        `SELECT id FROM public.description_submissions
         WHERE manga_slug = $1 AND status = 'pending' AND proposed_description = $2
         LIMIT 1;`,
        [mangaSlug, proposedDescription]
      );
      if (duplicate) {
        return NextResponse.json(
          { error: "This exact edit is already waiting for admin review." },
          { status: 409 }
        );
      }

      const inserted = await queryOne<{ id: string }>(
        `INSERT INTO public.description_submissions
          (manga_slug, manga_id, manga_title, proposed_description, current_description, submitted_by_name, edit_reason, status, ip_address)
         VALUES ($1, $2, $3, $4, $5, $6, $7, 'pending', $8)
         RETURNING id;`,
        [
          mangaSlug,
          mangaId,
          mangaTitle,
          proposedDescription,
          currentDescription,
          submittedByName,
          editReason,
          ipAddress,
        ]
      );

      return NextResponse.json({
        success: true,
        id: inserted?.id || null,
        status: "pending",
      });
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
    const supabaseKey =
      process.env.SUPABASE_SERVICE_ROLE_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
      "";

    if (!supabaseUrl || !supabaseKey) {
      return NextResponse.json({ error: "Database connection not configured." }, { status: 500 });
    }

    const supabase = createClient(supabaseUrl, supabaseKey);
    const { data, error: insertErr } = await supabase
      .from("description_submissions")
      .insert({
        manga_slug: mangaSlug,
        manga_id: mangaId,
        manga_title: mangaTitle,
        proposed_description: proposedDescription,
        current_description: currentDescription,
        submitted_by_name: submittedByName,
        edit_reason: editReason,
        status: "pending",
        ip_address: ipAddress,
      })
      .select("id")
      .maybeSingle();

    if (insertErr) {
      throw new Error(insertErr.message);
    }

    return NextResponse.json({
      success: true,
      id: data?.id || null,
      status: "pending",
    });
  } catch (err: any) {
    console.error("Description submission error:", err);
    return NextResponse.json({ error: "Failed to submit description edit." }, { status: 500 });
  }
}
