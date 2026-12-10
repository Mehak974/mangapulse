import { pool, query, queryOne } from "@/lib/serverDb";
import { createClient } from "@supabase/supabase-js";

export type DescriptionSubmissionStatus = "pending" | "approved" | "declined";
export type DescriptionModerationAction = "approve" | "decline";

export interface DescriptionSubmissionItem {
  id: string;
  manga_slug: string;
  manga_id: number | null;
  manga_title: string;
  proposed_description: string;
  current_description: string | null;
  submitted_by_name: string;
  edit_reason: string | null;
  status: DescriptionSubmissionStatus;
  ip_address: string | null;
  reviewed_by: string | null;
  reviewed_at: string | null;
  review_note: string | null;
  created_at: string;
}

const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const VALID_STATUSES = new Set<DescriptionSubmissionStatus>(["pending", "approved", "declined"]);
const VALID_ACTIONS = new Set<DescriptionModerationAction>(["approve", "decline"]);

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "";

let tablesEnsured = false;

// Short-lived in-memory cache per slug (invalidated immediately on admin approval)
const descriptionCache = new Map<string, { value: string | null; fetchedAt: number }>();
const CACHE_TTL_MS = 30_000;

export function stripHtmlTags(raw: string): string {
  return raw.replace(/<[^>]*>/g, "").replace(/\r\n/g, "\n").trim();
}

export async function ensureDescriptionTables(): Promise<void> {
  if (tablesEnsured || !pool) return;
  await query(`
    ALTER TABLE public.manga_overrides
      ADD COLUMN IF NOT EXISTS description_override TEXT;

    CREATE TABLE IF NOT EXISTS public.description_submissions (
      id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
      manga_slug TEXT NOT NULL,
      manga_id INTEGER,
      manga_title TEXT NOT NULL,
      proposed_description TEXT NOT NULL,
      current_description TEXT,
      submitted_by_name TEXT NOT NULL DEFAULT 'Anonymous Reader',
      edit_reason TEXT,
      status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'declined')),
      ip_address TEXT,
      reviewed_by UUID REFERENCES auth.users(id),
      reviewed_at TIMESTAMPTZ,
      review_note TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
    );

    CREATE INDEX IF NOT EXISTS idx_description_submissions_status_created
      ON public.description_submissions (status, created_at DESC);

    CREATE INDEX IF NOT EXISTS idx_description_submissions_slug
      ON public.description_submissions (manga_slug, created_at DESC);
  `);
  tablesEnsured = true;
}

export function isValidDescriptionStatus(status: unknown): status is DescriptionSubmissionStatus {
  return typeof status === "string" && VALID_STATUSES.has(status as DescriptionSubmissionStatus);
}

export function isValidDescriptionAction(action: unknown): action is DescriptionModerationAction {
  return typeof action === "string" && VALID_ACTIONS.has(action as DescriptionModerationAction);
}

export function validateDescriptionSubmission(input: {
  mangaSlug?: unknown;
  mangaId?: unknown;
  mangaTitle?: unknown;
  proposedDescription?: unknown;
  currentDescription?: unknown;
  submittedByName?: unknown;
  editReason?: unknown;
}):
  | {
      ok: true;
      data: {
        mangaSlug: string;
        mangaId: number | null;
        mangaTitle: string;
        proposedDescription: string;
        currentDescription: string | null;
        submittedByName: string;
        editReason: string | null;
      };
    }
  | { ok: false; error: string } {
  const mangaSlug = typeof input.mangaSlug === "string" ? input.mangaSlug.trim().toLowerCase() : "";
  const mangaTitle = typeof input.mangaTitle === "string" ? stripHtmlTags(input.mangaTitle) : "";
  const proposedDescription =
    typeof input.proposedDescription === "string" ? stripHtmlTags(input.proposedDescription) : "";
  const currentDescription =
    typeof input.currentDescription === "string" && input.currentDescription.trim()
      ? stripHtmlTags(input.currentDescription).slice(0, 2500)
      : null;
  const submittedByNameRaw =
    typeof input.submittedByName === "string" ? stripHtmlTags(input.submittedByName) : "";
  const submittedByName = submittedByNameRaw || "Anonymous Reader";
  const editReasonRaw =
    typeof input.editReason === "string" ? stripHtmlTags(input.editReason) : "";
  const editReason = editReasonRaw || null;

  const parsedId =
    typeof input.mangaId === "number" && Number.isFinite(input.mangaId) && input.mangaId > 0
      ? Math.floor(input.mangaId)
      : null;

  if (!mangaSlug || mangaSlug.length > 200 || !SLUG_REGEX.test(mangaSlug)) {
    return { ok: false, error: "Invalid manga slug." };
  }
  if (!mangaTitle || mangaTitle.length > 200) {
    return { ok: false, error: "Invalid manga title." };
  }
  if (proposedDescription.length < 40) {
    return { ok: false, error: "Description must be at least 40 characters." };
  }
  if (proposedDescription.length > 2500) {
    return { ok: false, error: "Description cannot exceed 2,500 characters." };
  }
  if (submittedByName.length > 60) {
    return { ok: false, error: "Name cannot exceed 60 characters." };
  }
  if (editReason && editReason.length > 300) {
    return { ok: false, error: "Reason cannot exceed 300 characters." };
  }
  if (currentDescription && proposedDescription === currentDescription) {
    return { ok: false, error: "Please modify the description before submitting." };
  }

  return {
    ok: true,
    data: {
      mangaSlug,
      mangaId: parsedId,
      mangaTitle,
      proposedDescription,
      currentDescription,
      submittedByName,
      editReason,
    },
  };
}

export function invalidateDescriptionOverrideCache(mangaSlug?: string): void {
  if (!mangaSlug) {
    descriptionCache.clear();
    return;
  }
  descriptionCache.delete(mangaSlug.toLowerCase().trim());
}

/**
 * Fetches an admin-approved custom description for a manga series (if any).
 */
export async function getApprovedDescriptionOverride(mangaSlug: string): Promise<string | null> {
  if (!mangaSlug) return null;
  const key = mangaSlug.toLowerCase().trim();
  const cached = descriptionCache.get(key);
  const now = Date.now();
  if (cached && now - cached.fetchedAt < CACHE_TTL_MS) {
    return cached.value;
  }

  try {
    let result: string | null = null;
    if (pool) {
      await ensureDescriptionTables();
      const row = await queryOne<{ description_override: string | null }>(
        `SELECT description_override
         FROM public.manga_overrides
         WHERE manga_slug = $1
         LIMIT 1;`,
        [key]
      );
      result = row?.description_override?.trim() || null;
    } else if (supabaseUrl && supabaseAnonKey) {
      const supabase = createClient(supabaseUrl, supabaseAnonKey);
      const { data } = await supabase
        .from("manga_overrides")
        .select("description_override")
        .eq("manga_slug", key)
        .maybeSingle();
      result = (data as any)?.description_override?.trim() || null;
    }
    descriptionCache.set(key, { value: result, fetchedAt: now });
    return result;
  } catch {
    return null;
  }
}
