import { pool, query, queryOne } from "@/lib/serverDb";
import { createClient } from "@supabase/supabase-js";
import { EDITORIAL_GUIDES, GuideArticle, stripOffTopicSectionCovers } from "@/data/guidesData";

export type GuideSubmissionStatus = "pending" | "approved" | "declined";
export type GuideModerationAction = "approve" | "decline";

export interface GuideSubmissionItem {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: GuideArticle["category"];
  author: string;
  published_at: string;
  last_verified: string | null;
  read_time: string;
  cover_image: string;
  tags: string[];
  related_slugs: string[];
  sections: GuideArticle["sections"];
  source_urls: string[];
  needs_human_signoff: boolean;
  submitted_by: string;
  status: GuideSubmissionStatus;
  reviewed_by: string | null;
  reviewed_at: string | null;
  review_note: string | null;
  created_at: string;
  updated_at: string;
}

const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const VALID_STATUSES = new Set<GuideSubmissionStatus>(["pending", "approved", "declined"]);
const VALID_ACTIONS = new Set<GuideModerationAction>(["approve", "decline"]);
const VALID_CATEGORIES = new Set<GuideArticle["category"]>([
  "Industry Guide",
  "Reading Guide",
  "Platform Comparison",
  "Series Analysis",
  "Industry Analysis",
]);
const STATIC_SLUGS = new Set(EDITORIAL_GUIDES.map((g) => g.slug));

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "";

let tablesEnsured = false;

// Short-lived cache for approved dynamic guides (invalidated immediately on admin moderation)
let approvedGuidesCache: { items: GuideArticle[]; fetchedAt: number } | null = null;
const CACHE_TTL_MS = 30_000;

export function stripHtml(raw: string): string {
  return raw.replace(/<[^>]*>/g, "").replace(/\r\n/g, "\n").trim();
}

export async function ensureGuideTables(): Promise<void> {
  if (tablesEnsured || !pool) return;
  await query(`
    CREATE TABLE IF NOT EXISTS public.guide_submissions (
      id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      summary TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT 'Industry Guide',
      author TEXT NOT NULL DEFAULT 'Mahir Tariq',
      published_at TEXT NOT NULL,
      last_verified TEXT,
      read_time TEXT NOT NULL DEFAULT '7 min read',
      cover_image TEXT NOT NULL DEFAULT '/images/guides/winter-2027-anime-hero.png',
      tags JSONB NOT NULL DEFAULT '[]'::jsonb,
      related_slugs JSONB NOT NULL DEFAULT '[]'::jsonb,
      sections JSONB NOT NULL DEFAULT '[]'::jsonb,
      source_urls JSONB NOT NULL DEFAULT '[]'::jsonb,
      needs_human_signoff BOOLEAN NOT NULL DEFAULT true,
      submitted_by TEXT NOT NULL DEFAULT 'n8n-bot',
      status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'declined')),
      reviewed_by UUID REFERENCES auth.users(id),
      reviewed_at TIMESTAMPTZ,
      review_note TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
    );

    CREATE INDEX IF NOT EXISTS idx_guide_submissions_status_created
      ON public.guide_submissions (status, created_at DESC);

    ALTER TABLE public.guide_submissions ENABLE ROW LEVEL SECURITY;

    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1 FROM pg_policies
        WHERE schemaname = 'public'
          AND tablename = 'guide_submissions'
          AND policyname = 'Public read approved guides'
      ) THEN
        CREATE POLICY "Public read approved guides"
          ON public.guide_submissions
          FOR SELECT
          USING (status = 'approved');
      END IF;
    END $$;
  `);
  tablesEnsured = true;
}

export function isValidGuideStatus(status: unknown): status is GuideSubmissionStatus {
  return typeof status === "string" && VALID_STATUSES.has(status as GuideSubmissionStatus);
}

export function isValidGuideAction(action: unknown): action is GuideModerationAction {
  return typeof action === "string" && VALID_ACTIONS.has(action as GuideModerationAction);
}

function sanitizeImagePath(raw: unknown, fallback: string): string | null {
  if (typeof raw !== "string" || !raw.trim()) return fallback;
  const val = raw.trim();
  if (val.startsWith("/images/") || val.startsWith("/api/guide-cover/")) return val.slice(0, 300);
  if (val.startsWith("https://")) return val.slice(0, 500);
  return null;
}

function sanitizeStringList(raw: unknown, maxItems: number, maxLen: number): string[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((v): v is string => typeof v === "string" && Boolean(v.trim()))
    .map((v) => stripHtml(v).slice(0, maxLen))
    .slice(0, maxItems);
}

export function sanitizeSections(raw: unknown): GuideArticle["sections"] | null {
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > 20) return null;

  const cleaned: GuideArticle["sections"] = [];
  for (const sec of raw) {
    if (!sec || typeof sec !== "object") return null;
    const heading = typeof (sec as any).heading === "string" ? stripHtml((sec as any).heading).slice(0, 200) : "";
    if (!heading) return null;

    const entry: GuideArticle["sections"][number] = { heading };

    if (Array.isArray((sec as any).body)) {
      const body = sanitizeStringList((sec as any).body, 30, 4000);
      if (body.length > 0) entry.body = body;
    }

    if (Array.isArray((sec as any).subheadings)) {
      const subs = (sec as any).subheadings
        .filter((s: any) => s && typeof s.title === "string" && Array.isArray(s.body))
        .map((s: any) => ({
          title: stripHtml(s.title).slice(0, 200),
          body: sanitizeStringList(s.body, 15, 3000),
        }))
        .filter((s: any) => s.title && s.body.length > 0)
        .slice(0, 15);
      if (subs.length > 0) entry.subheadings = subs;
    }

    if ((sec as any).callout && typeof (sec as any).callout === "object") {
      const cTitle = typeof (sec as any).callout.title === "string" ? stripHtml((sec as any).callout.title).slice(0, 160) : "";
      const cText = typeof (sec as any).callout.text === "string" ? stripHtml((sec as any).callout.text).slice(0, 1500) : "";
      if (cTitle && cText) entry.callout = { title: cTitle, text: cText };
    }

    if ((sec as any).table && typeof (sec as any).table === "object") {
      const headers = sanitizeStringList((sec as any).table.headers, 10, 120);
      const rows = Array.isArray((sec as any).table.rows)
        ? (sec as any).table.rows
            .filter((r: any) => Array.isArray(r))
            .map((r: any[]) => r.map((cell) => stripHtml(String(cell ?? "")).slice(0, 300)).slice(0, 10))
            .slice(0, 40)
        : [];
      if (headers.length > 0 && rows.length > 0) entry.table = { headers, rows };
    }

    if ((sec as any).image && typeof (sec as any).image === "object") {
      const src = sanitizeImagePath((sec as any).image.src, "");
      const alt = typeof (sec as any).image.alt === "string" ? stripHtml((sec as any).image.alt).slice(0, 240) : "";
      const caption = typeof (sec as any).image.caption === "string" ? stripHtml((sec as any).image.caption).slice(0, 300) : undefined;
      const layout = (sec as any).image.layout === "cover" || (sec as any).image.layout === "banner" ? (sec as any).image.layout : undefined;
      const href = typeof (sec as any).image.href === "string" && /^\/[a-z0-9\-\/]+$/i.test((sec as any).image.href.trim()) ? (sec as any).image.href.trim().slice(0, 240) : undefined;
      if (src && alt) entry.image = { src, alt, ...(caption ? { caption } : {}), ...(layout ? { layout } : {}), ...(href ? { href } : {}) };
    }

    if (!entry.body && !entry.subheadings && !entry.callout && !entry.table && !entry.image) {
      return null;
    }
    cleaned.push(entry);
  }

  return cleaned;
}

export function validateGuideSubmission(input: Record<string, unknown>):
  | {
      ok: true;
      data: {
        slug: string;
        title: string;
        summary: string;
        category: GuideArticle["category"];
        author: string;
        publishedAt: string;
        lastVerified: string | null;
        readTime: string;
        coverImage: string;
        tags: string[];
        relatedSlugs: string[];
        sections: GuideArticle["sections"];
        sourceUrls: string[];
        needsHumanSignoff: boolean;
        submittedBy: string;
      };
    }
  | { ok: false; error: string } {
  const slug = typeof input.slug === "string" ? input.slug.trim().toLowerCase() : "";
  const title = typeof input.title === "string" ? stripHtml(input.title) : "";
  const summary = typeof input.summary === "string" ? stripHtml(input.summary) : "";
  const category = typeof input.category === "string" && VALID_CATEGORIES.has(input.category as GuideArticle["category"])
    ? (input.category as GuideArticle["category"])
    : "Industry Guide";
  const author =
    typeof input.author === "string" && input.author.trim()
      ? stripHtml(input.author).slice(0, 80)
      : "Mahir Tariq";
  const defaultDate = new Date().toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
  const publishedAt =
    typeof input.publishedAt === "string" && input.publishedAt.trim()
      ? stripHtml(input.publishedAt).slice(0, 60)
      : defaultDate;
  const lastVerified =
    typeof input.lastVerified === "string" && input.lastVerified.trim()
      ? stripHtml(input.lastVerified).slice(0, 60)
      : publishedAt;
  const readTime =
    typeof input.readTime === "string" && input.readTime.trim()
      ? stripHtml(input.readTime).slice(0, 40)
      : "7 min read";
  const isDefaultPlaceholder =
    typeof input.coverImage !== "string" ||
    !input.coverImage.trim() ||
    input.coverImage.trim() === "/images/guides/winter-2027-anime-hero.png";
  const coverImage = isDefaultPlaceholder && slug
    ? `/api/guide-cover/${slug}`
    : sanitizeImagePath(input.coverImage, slug ? `/api/guide-cover/${slug}` : "/images/guides/winter-2027-anime-hero.png");
  const tags = sanitizeStringList(input.tags, 10, 50);
  const relatedSlugs = sanitizeStringList(input.relatedSlugs, 6, 160).filter((s) => SLUG_REGEX.test(s));
  const sections = sanitizeSections(input.sections);
  const sourceUrls = sanitizeStringList(
    input.sourceUrls ?? input.sources,
    12,
    400
  ).filter((u) => /^https:\/\/[^\s]+$/i.test(u));
  const needsHumanSignoff = input.needsHumanSignoff !== false;
  const submittedBy =
    typeof input.submittedBy === "string" && input.submittedBy.trim()
      ? stripHtml(input.submittedBy).slice(0, 60)
      : "n8n-bot";

  if (!slug || slug.length > 160 || !SLUG_REGEX.test(slug)) {
    return { ok: false, error: "Invalid guide slug (use lowercase kebab-case)." };
  }
  if (STATIC_SLUGS.has(slug)) {
    return { ok: false, error: "Slug conflicts with an existing published editorial guide." };
  }
  if (!title || title.length > 55) {
    return { ok: false, error: "Guide title must be 1–55 characters for SEO compliance." };
  }
  if (summary.length < 20 || summary.length > 155) {
    return { ok: false, error: "Guide summary must be 20–155 characters for SEO compliance." };
  }
  if (!coverImage) {
    return { ok: false, error: "coverImage must be a relative /images/... path or https:// URL." };
  }
  if (!sections) {
    return { ok: false, error: "sections must be a non-empty array of valid GuideArticle sections." };
  }

  return {
    ok: true,
    data: {
      slug,
      title,
      summary,
      category,
      author,
      publishedAt,
      lastVerified,
      readTime,
      coverImage,
      tags: tags.length > 0 ? tags : ["Manga", "Anime News"],
      relatedSlugs,
      sections,
      sourceUrls,
      needsHumanSignoff,
      submittedBy,
    },
  };
}

export function rowToGuideArticle(row: GuideSubmissionItem): GuideArticle {
  return {
    slug: row.slug,
    title: row.title,
    summary: row.summary,
    category: VALID_CATEGORIES.has(row.category) ? row.category : "Industry Guide",
    author: row.author || "Mahir Tariq",
    publishedAt: row.published_at,
    lastVerified: row.last_verified || undefined,
    readTime: row.read_time || "7 min read",
    coverImage: row.cover_image || "/images/guides/winter-2027-anime-hero.png",
    tags: Array.isArray(row.tags) ? row.tags : [],
    relatedSlugs: Array.isArray(row.related_slugs) ? row.related_slugs : [],
    sections: stripOffTopicSectionCovers(Array.isArray(row.sections) ? row.sections : [], row.title),
  };
}

export function invalidateApprovedGuidesCache(): void {
  approvedGuidesCache = null;
}

/**
 * Fetches all admin-approved dynamic guides (gracefully returns [] if DB/table not present yet).
 */
export async function getApprovedDynamicGuides(): Promise<GuideArticle[]> {
  const now = Date.now();
  if (approvedGuidesCache && now - approvedGuidesCache.fetchedAt < CACHE_TTL_MS) {
    return approvedGuidesCache.items;
  }

  try {
    let rows: GuideSubmissionItem[] = [];
    if (pool) {
      await ensureGuideTables();
      rows = await query<GuideSubmissionItem>(
        `SELECT id, slug, title, summary, category, author, published_at, last_verified,
                read_time, cover_image, tags, related_slugs, sections, source_urls,
                needs_human_signoff, submitted_by, status, reviewed_by, reviewed_at,
                review_note, created_at, updated_at
         FROM public.guide_submissions
         WHERE status = 'approved'
         ORDER BY COALESCE(reviewed_at, created_at) DESC
         LIMIT 200;`
      );
    } else if (supabaseUrl && supabaseAnonKey) {
      const supabase = createClient(supabaseUrl, supabaseAnonKey);
      const { data, error } = await supabase
        .from("guide_submissions")
        .select(
          "id, slug, title, summary, category, author, published_at, last_verified, read_time, cover_image, tags, related_slugs, sections, source_urls, needs_human_signoff, submitted_by, status, reviewed_by, reviewed_at, review_note, created_at, updated_at"
        )
        .eq("status", "approved")
        .order("reviewed_at", { ascending: false })
        .limit(200);
      if (!error && Array.isArray(data)) {
        rows = data as GuideSubmissionItem[];
      }
    }

    const mapped = rows.map(rowToGuideArticle);
    approvedGuidesCache = { items: mapped, fetchedAt: now };
    return mapped;
  } catch {
    return [];
  }
}

/**
 * Returns approved dynamic guides merged with built-in EDITORIAL_GUIDES (deduplicated by slug).
 */
export async function getAllPublishedGuides(): Promise<GuideArticle[]> {
  const approvedDynamic = await getApprovedDynamicGuides();
  if (approvedDynamic.length === 0) return EDITORIAL_GUIDES;

  const seen = new Set<string>();
  const merged: GuideArticle[] = [];
  for (const guide of [...approvedDynamic, ...EDITORIAL_GUIDES]) {
    if (!guide?.slug || seen.has(guide.slug)) continue;
    seen.add(guide.slug);
    merged.push(guide);
  }
  return merged;
}

/**
 * Fetches a single guide by slug (including pending drafts) for cover rendering.
 */
export async function getGuideForCover(slug: string): Promise<GuideArticle | null> {
  const staticMatch = EDITORIAL_GUIDES.find((g) => g.slug === slug);
  if (staticMatch) return staticMatch;

  try {
    if (pool) {
      await ensureGuideTables();
      const row = await queryOne<GuideSubmissionItem>(
        `SELECT id, slug, title, summary, category, author, published_at, last_verified,
                read_time, cover_image, tags, related_slugs, sections, source_urls,
                needs_human_signoff, submitted_by, status, reviewed_by, reviewed_at,
                review_note, created_at, updated_at
         FROM public.guide_submissions
         WHERE slug = $1
         LIMIT 1;`,
        [slug]
      );
      if (row) return rowToGuideArticle(row);
    } else if (supabaseUrl && supabaseAnonKey) {
      const supabase = createClient(supabaseUrl, supabaseAnonKey);
      const { data } = await supabase
        .from("guide_submissions")
        .select(
          "id, slug, title, summary, category, author, published_at, last_verified, read_time, cover_image, tags, related_slugs, sections, source_urls, needs_human_signoff, submitted_by, status, reviewed_by, reviewed_at, review_note, created_at, updated_at"
        )
        .eq("slug", slug)
        .eq("status", "approved")
        .maybeSingle();
      if (data) return rowToGuideArticle(data as GuideSubmissionItem);
    }
  } catch {
    return null;
  }
  return null;
}
