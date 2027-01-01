import { MangaItem, MangaTitle, ReleaseSchedule } from "@/types/manga";
import { getOfficialLinksForManga } from "./officialLinks";
import { getExpandedSearchTerms, rankMangaSearchResults } from "./searchResolver";
import type { CuratedSeriesEntry } from "@/data/curatedSeriesEditorial";
import { slugify as _slugify, getVerifiedSchedule, getVerifiedScheduleItem, VerifiedSchedule } from "./mangaScheduleDb";

const ANILIST_ENDPOINT = "https://graphql.anilist.co";

// In-flight coalescing to avoid duplicate requests
const inFlightRequests = new Map<string, Promise<any>>();

export const slugify = _slugify;

export function getDisplayTitle(title?: MangaTitle | null): string {
  if (!title) return "Unknown Title";
  return (
    title.english ||
    title.romaji ||
    title.userPreferred ||
    title.native ||
    "Unknown Title"
  );
}

// Verified schedule helpers already imported at top

/**
 * Calculates accurate, distinct chapter release schedules based on verified publication data.
 * Finished or cancelled series return null (no countdown).
 * Releasing series drop on their specific magazine day (Sun, Mon, Tue, Wed, Thu, Fri, Sat, or Monthly).
 */
export function calculateMangaReleaseSchedule(media: any): ReleaseSchedule | null {
  const displayTitle = getDisplayTitle(media.title);
  const verified = getVerifiedSchedule(media.id, displayTitle, media.status, media.chapters);

  if (verified.isVerifiedInDb) {
    if (verified.isFinished || verified.isHiatus || !verified.targetTimestamp) {
      return null;
    }
  } else {
    const isFinished =
      media?.status === "FINISHED" ||
      media?.status === "CANCELLED" ||
      (typeof media?.status === "string" && (media.status.toUpperCase() === "FINISHED" || media.status.toUpperCase() === "CANCELLED"));
    if (isFinished || verified.isHiatus || !verified.targetTimestamp) {
      return null;
    }
  }

  const now = Math.floor(Date.now() / 1000);
  const diff = Math.max(0, verified.targetTimestamp - now);

  return {
    episodeOrChapter: verified.nextChapter,
    airingAt: verified.targetTimestamp,
    timeUntilAiring: diff,
  };
}

export function formatMangaItem(media: any): MangaItem {
  const displayTitle = getDisplayTitle(media.title);
  const slug = `${slugify(displayTitle)}-${media.id}`;

  const verified = getVerifiedSchedule(media.id, displayTitle, media.status, media.chapters);

  // Verified schedule DB overrides stale third-party status (e.g. AniList Part 1/Part 2 splits)
  const rawFinished =
    media.status === "FINISHED" ||
    media.status === "CANCELLED" ||
    (typeof media.status === "string" && (media.status.toUpperCase() === "FINISHED" || media.status.toUpperCase() === "CANCELLED"));
  const isFinishedMedia = verified.isVerifiedInDb ? verified.isFinished : rawFinished;

  const isVerifiedOngoing = !isFinishedMedia && !verified.isHiatus && verified.targetTimestamp !== null;
  const status = isFinishedMedia
    ? "FINISHED"
    : verified.isHiatus
      ? "HIATUS"
      : isVerifiedOngoing
        ? "RELEASING"
        : media.status || "RELEASING";

  const nextAiringChapter = status === "FINISHED" ? null : calculateMangaReleaseSchedule(media);

  // Chapter counts: prioritize verified database, then AniList media.chapters.
  // NEVER inject hallucinated fallback numbers.
  const chapters = verified.isVerifiedInDb
    ? verified.latestChapter
    : media.chapters || null;

  // Clean description of HTML tags and raw markdown artifacts (e.g. "Notes: - Nominated...")
  const cleanDescription = media.description
    ? media.description
      .replace(/<[^>]*>/g, "")
      .replace(/Notes:\s*-\s*/gi, "")
      .replace(/\n\s*-\s*/g, "\n• ")
      .trim()
    : "";

  const item: MangaItem = {
    id: media.id,
    slug,
    title: media.title,
    displayTitle,
    coverImage: media.coverImage || {},
    bannerImage: media.bannerImage || null,
    description: cleanDescription,
    genres: media.genres || [],
    status,
    averageScore: media.averageScore || null,
    popularity: media.popularity || null,
    chapters,
    volumes: media.volumes || null,
    countryOfOrigin: media.countryOfOrigin || "JP",
    startDate: media.startDate,
    nextAiringChapter,
    synonyms: media.synonyms || [],
  };

  item.officialLinks = getOfficialLinksForManga(item);
  return item;
}

interface CacheEntry<T> {
  data: T;
  expiresAt: number;
}
const anilistCache = new Map<string, CacheEntry<any>>();
const kitsuCache = new Map<string, CacheEntry<MangaItem[]>>();
const CACHE_MAX_SIZE = 2500;
const DEFAULT_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours in-memory cache to protect AniList 90 req/min limit
let anilistBlockedUntil = 0;

export async function fetchAnilistGraphQL<T>(
  query: string,
  variables: Record<string, any> = {},
  revalidate: number = 21600
): Promise<T | null> {
  const cacheKey = `${query}::${JSON.stringify(variables)}`;
  const now = Date.now();

  // 1. Check in-memory cache to save 90 req/min rate limit
  const cached = anilistCache.get(cacheKey);
  if (cached && cached.expiresAt > now) {
    anilistCache.delete(cacheKey);
    anilistCache.set(cacheKey, cached);
    return cached.data as T;
  }

  // Short-circuit briefly when AniList WAF/rate-limit (403/429) blocks this server IP
  if (now < anilistBlockedUntil) {
    return cached?.data ? (cached.data as T) : null;
  }

  // 2. Coalesce in-flight duplicate requests
  const existing = inFlightRequests.get(cacheKey);
  if (existing) return existing;

  const promise = (async () => {
    try {
      const requestOnce = () =>
        fetch(ANILIST_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            "User-Agent": "MangaPulse/1.0 (+https://www.mangapulse.co)",
          },
          body: JSON.stringify({ query, variables }),
          next: { revalidate },
          signal: AbortSignal.timeout(4500),
        });

      let res = await requestOnce();
      if (res.status === 429 && !cached?.data) {
        const retrySec = Number(res.headers.get("retry-after") || "1");
        const delayMs = Math.min(1500, Math.max(400, retrySec * 1000));
        await new Promise((r) => setTimeout(r, delayMs));
        res = await requestOnce();
      }

      if (!res.ok) {
        console.warn(`AniList API returned ${res.status}`);
        if (res.status === 403 || res.status === 429) {
          anilistBlockedUntil = Date.now() + 30_000;
        }
        // If 429/403 or transient error and we have stale cached data, serve stale!
        if (cached?.data) {
          console.warn(`Serving stale cached data for ${cacheKey.slice(0, 45)} due to HTTP ${res.status}`);
          return cached.data as T;
        }
        return null;
      }

      const json = await res.json();
      const resultData = json.data || null;

      if (resultData) {
        // Enforce LRU cap
        while (anilistCache.size >= CACHE_MAX_SIZE) {
          const oldest = anilistCache.keys().next().value;
          if (oldest) anilistCache.delete(oldest);
          else break;
        }

        anilistCache.set(cacheKey, {
          data: resultData,
          expiresAt: now + DEFAULT_TTL_MS,
        });
      }

      return resultData as T;
    } catch (err: any) {
      console.error("AniList fetch error:", err.message);
      if (cached?.data) return cached.data as T;
      return null;
    } finally {
      inFlightRequests.delete(cacheKey);
    }
  })();

  inFlightRequests.set(cacheKey, promise);
  return promise;
}

const MANGA_FIELDS = `
  id
  countryOfOrigin
  title {
    english
    romaji
    native
    userPreferred
  }
  synonyms
  coverImage {
    extraLarge
    large
    medium
    color
  }
  bannerImage
  description
  genres
  status
  averageScore
  popularity
  chapters
  volumes
  startDate {
    year
    month
    day
  }
  nextAiringEpisode {
    episode
    airingAt
    timeUntilAiring
  }
`;

export const POPULAR_MANGA_QUERY = `
  query ($page: Int, $perPage: Int, $genre: String) {
    Page(page: $page, perPage: $perPage) {
      pageInfo {
        total
        currentPage
        hasNextPage
      }
      media(type: MANGA, sort: POPULARITY_DESC, genre: $genre, isAdult: false) {
        ${MANGA_FIELDS}
      }
    }
  }
`;

export const TRENDING_MANGA_QUERY = `
  query ($page: Int, $perPage: Int) {
    Page(page: $page, perPage: $perPage) {
      pageInfo {
        total
        currentPage
        hasNextPage
      }
      media(type: MANGA, sort: TRENDING_DESC, isAdult: false) {
        ${MANGA_FIELDS}
      }
    }
  }
`;

export const SINGLE_MANGA_QUERY = `
  query ($id: Int, $search: String) {
    Media(id: $id, search: $search, type: MANGA, isAdult: false) {
      ${MANGA_FIELDS}
      recommendations(sort: RATING_DESC, perPage: 8) {
        nodes {
          rating
          mediaRecommendation {
            ${MANGA_FIELDS}
          }
        }
      }
    }
  }
`;

export const SEARCH_MANGA_QUERY = `
  query ($search: String, $perPage: Int) {
    Page(page: 1, perPage: $perPage) {
      media(search: $search, type: MANGA, sort: POPULARITY_DESC, isAdult: false) {
        ${MANGA_FIELDS}
      }
    }
  }
`;

export const BROWSE_MANGA_QUERY = `
  query ($page: Int, $perPage: Int, $search: String, $genre: String, $sort: [MediaSort], $format: MediaFormat, $status: MediaStatus, $country: CountryCode) {
    Page(page: $page, perPage: $perPage) {
      pageInfo {
        total
        perPage
        currentPage
        lastPage
        hasNextPage
      }
      media(
        search: $search,
        genre: $genre,
        sort: $sort,
        format: $format,
        status: $status,
        countryOfOrigin: $country,
        type: MANGA,
        isAdult: false
      ) {
        ${MANGA_FIELDS}
      }
    }
  }
`;

export interface BrowseFilters {
  page?: number;
  perPage?: number;
  search?: string;
  genre?: string;
  sort?: string;
  format?: string;
  status?: string;
  country?: string;
}

export async function fetchBrowseManga(filters: BrowseFilters = {}): Promise<{
  items: MangaItem[];
  pageInfo: { currentPage: number; hasNextPage: boolean; total: number };
}> {
  const page = filters.page || 1;
  const perPage = filters.perPage || 24;

  const variables: Record<string, any> = {
    page,
    perPage,
    sort: filters.sort ? [filters.sort] : ["POPULARITY_DESC"],
  };

  if (filters.search && filters.search.trim()) variables.search = filters.search.trim();
  if (filters.genre && filters.genre !== "All") variables.genre = filters.genre;
  if (filters.format && filters.format !== "All") variables.format = filters.format;
  if (filters.status && filters.status !== "All") variables.status = filters.status;
  if (filters.country && filters.country !== "All") variables.country = filters.country;

  try {
    let data = await fetchAnilistGraphQL<any>(BROWSE_MANGA_QUERY, variables);
    let mediaList = data?.Page?.media || [];

    // If search returned 0 results, resolve prefix expansions (e.g. "duk" -> "duke")
    if (mediaList.length === 0 && filters.search && filters.search.trim()) {
      const cleanSearch = filters.search.trim().toLowerCase();
      const expansions = getExpandedSearchTerms(cleanSearch);
      if (expansions.length > 0) {
        for (const exp of expansions.slice(0, 2)) {
          const expData = await fetchAnilistGraphQL<any>(BROWSE_MANGA_QUERY, {
            ...variables,
            search: exp,
          });
          const expMedia = expData?.Page?.media || [];
          if (expMedia.length > 0) {
            mediaList = expMedia;
            data = expData;
            break;
          }
        }
      }
    }

    const pageInfo = data?.Page?.pageInfo || { currentPage: page, hasNextPage: false, total: mediaList.length };
    const formatted = mediaList.map(formatMangaItem);
    const ranked = filters.search ? rankMangaSearchResults(formatted, filters.search) : formatted;

    return {
      items: ranked,
      pageInfo,
    };
  } catch (err) {
    console.error("Browse query failed, falling back to local list:", err);
    let fallback = getFallbackMangaList();

    if (filters.genre && filters.genre !== "All") {
      fallback = fallback.filter((m) => m.genres.includes(filters.genre!));
    }
    if (filters.search) {
      const q = filters.search.toLowerCase();
      fallback = fallback.filter((m) => m.displayTitle.toLowerCase().includes(q));
    }

    return {
      items: fallback,
      pageInfo: { currentPage: 1, hasNextPage: false, total: fallback.length },
    };
  }
}

// Fetch popular manga
export async function fetchPopular(page = 1, perPage = 18, genre?: string): Promise<MangaItem[]> {
  const data = await fetchAnilistGraphQL<any>(POPULAR_MANGA_QUERY, {
    page,
    perPage,
    genre: genre === "All" ? undefined : genre,
  });

  if (!data?.Page?.media) return getFallbackMangaList();
  return data.Page.media.map(formatMangaItem);
}

// Fetch trending manga
export async function fetchTrending(page = 1, perPage = 10): Promise<MangaItem[]> {
  const data = await fetchAnilistGraphQL<any>(TRENDING_MANGA_QUERY, {
    page,
    perPage,
  });

  if (!data?.Page?.media) return getFallbackMangaList().slice(0, perPage);
  return data.Page.media.map(formatMangaItem);
}

// Extract AniList ID from composite slug (e.g. "one-piece-30013" -> 30013)
export function extractIdFromSlug(slug: string): number | null {
  const match = slug.match(/-(\d+)$/);
  if (match) return parseInt(match[1], 10);
  if (/^\d+$/.test(slug)) return parseInt(slug, 10);
  return null;
}

function synthesizeMangaFromVerified(
  verified: VerifiedSchedule,
  requestedId?: number | null,
  requestedSlug?: string | null
): MangaItem {
  const displayTitle = verified.titleMatch?.[0]
    ? verified.titleMatch[0]
      .split(" ")
      .map((w: string) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ")
    : "Verified Series";
  const finalId = verified.id || requestedId || 100000;
  const canonicalSlug = `${slugify(displayTitle)}-${finalId}`;
  const slug = verified.id || requestedId ? canonicalSlug : (requestedSlug || canonicalSlug);

  const schedule = calculateMangaReleaseSchedule({
    id: finalId,
    title: { english: displayTitle, romaji: displayTitle },
    status: verified.isFinished ? "FINISHED" : verified.isHiatus ? "HIATUS" : "RELEASING",
    chapters: verified.latestChapter,
  });

  const item: MangaItem = {
    id: finalId,
    slug,
    title: { english: displayTitle, romaji: displayTitle },
    displayTitle,
    coverImage: {
      extraLarge: verified.customCover || "/placeholder-cover.png",
      large: verified.customCover || "/placeholder-cover.png",
      medium: verified.customCover || "/placeholder-cover.png",
    },
    bannerImage: null,
    description: verified.customDescription || `Official serialization in ${verified.magazine}. Published legally by ${verified.publisher}. Track verified chapter release countdowns and official simulpub reading links on MangaPulse.`,
    genres: verified.customGenres || ["Manga", "Action", "Supernatural"],
    status: verified.isFinished ? "FINISHED" : verified.isHiatus ? "HIATUS" : "RELEASING",
    averageScore: 85,
    popularity: 45000,
    chapters: verified.latestChapter,
    volumes: null,
    countryOfOrigin: verified.countryOfOrigin || "JP",
    nextAiringChapter: schedule,
    synonyms: verified.titleMatch || [],
  };

  item.officialLinks = getOfficialLinksForManga(item);
  return item;
}

function synthesizeMangaFromCurated(
  curated: CuratedSeriesEntry,
  requestedId?: number | null
): MangaItem {
  const finalId = curated.anilistIds[0] || requestedId || 100000;
  const slug = curated.anilistIds[0] ? `${curated.slug}-${curated.anilistIds[0]}` : curated.slug;
  const metaText = `${curated.publication} ${curated.simulpubGuide}`;
  const isKorean = /(webtoon|manhwa|kakaopage|naver|tapas|tappytoon|lezhin)/i.test(metaText);
  const statusText = `${curated.publication} ${curated.statusHistory}`;
  const isFinished = /\b(concluded|completed|finished|ended)\b/i.test(statusText);
  const isHiatus = !isFinished && /\bhiatus\b/i.test(statusText);
  const status = isFinished ? "FINISHED" : isHiatus ? "HIATUS" : "RELEASING";

  const verified = getVerifiedSchedule(finalId, curated.displayTitle, status, null);
  const verifiedRaw = getVerifiedScheduleItem(finalId, curated.displayTitle, slug);
  const fallbackMatch = getFallbackMangaList().find((f) => f.id === finalId);
  const fallbackCover =
    verifiedRaw?.customCover ||
    fallbackMatch?.coverImage?.extraLarge ||
    fallbackMatch?.coverImage?.large ||
    "/placeholder-cover.png";
  const schedule =
    status === "FINISHED" || status === "HIATUS"
      ? null
      : calculateMangaReleaseSchedule({
        id: finalId,
        title: { english: curated.displayTitle, romaji: curated.displayTitle },
        status,
        chapters: verified.latestChapter || null,
      });

  const item: MangaItem = {
    id: finalId,
    slug,
    title: { english: curated.displayTitle, romaji: curated.displayTitle },
    displayTitle: curated.displayTitle,
    coverImage: {
      extraLarge: fallbackCover,
      large: fallbackCover,
      medium: fallbackCover,
    },
    bannerImage: null,
    description: curated.premise,
    genres: verifiedRaw?.customGenres || fallbackMatch?.genres || [isKorean ? "Manhwa" : "Manga", "Drama", "Action"],
    status,
    averageScore: fallbackMatch?.averageScore || 86,
    popularity: curated.tier === 1 ? 80000 : 45000,
    chapters: verified.isVerifiedInDb ? verified.latestChapter : (fallbackMatch?.chapters || null),
    volumes: fallbackMatch?.volumes || null,
    countryOfOrigin: isKorean ? "KR" : "JP",
    nextAiringChapter: schedule,
    synonyms: [],
  };

  item.officialLinks = getOfficialLinksForManga(item, `${curated.publication} ${curated.simulpubGuide}`);
  return item;
}

// Smart recommendation generator for non-AniList or unindexed series
async function getSmartRecommendations(manga: MangaItem): Promise<MangaItem[]> {
  const genres = manga.genres || [];
  const primaryGenre = genres[0] || "Action";

  // 1. Try to fetch live genre-matched recommendations from AniList
  try {
    const genreData = await fetchAnilistGraphQL<any>(POPULAR_MANGA_QUERY, {
      genre: primaryGenre,
      perPage: 12,
    });
    if (genreData?.Page?.media && Array.isArray(genreData.Page.media)) {
      const filtered = genreData.Page.media
        .filter((m: any) => m.id !== manga.id)
        .map(formatMangaItem)
        .slice(0, 8);
      if (filtered.length >= 4) {
        return filtered;
      }
    }
  } catch {
    // Silently proceed to local catalog fallback
  }

  // 2. Fallback: match by overlapping genres from local catalog
  return getFallbackMangaList()
    .filter((m) => m.id !== manga.id)
    .sort((a, b) => {
      const aOverlap = a.genres.filter((g) => genres.includes(g)).length;
      const bOverlap = b.genres.filter((g) => genres.includes(g)).length;
      return bOverlap - aOverlap;
    })
    .slice(0, 8);
}

// Fetch single manga details by slug or ID
export async function fetchMangaDetails(slugOrId: string | number): Promise<{
  manga: MangaItem | null;
  recommendations: MangaItem[];
}> {
  let id: number | null = null;
  let search: string | null = null;

  if (typeof slugOrId === "number") {
    id = slugOrId;
  } else {
    id = extractIdFromSlug(slugOrId);
    if (!id) {
      search = slugOrId.replace(/-/g, " ");
    }
  }

  // Fast-path for custom non-AniList catalog entries (id >= 900000) to avoid wasted AniList roundtrips
  const customMatch = getFallbackMangaList().find(
    (m) =>
      m.id >= 900000 &&
      (m.id === id ||
        slugify(m.displayTitle) === slugOrId ||
        m.slug === slugOrId ||
        m.synonyms?.some((s) => slugify(s) === slugOrId))
  );
  if (customMatch) {
    const recs = await getSmartRecommendations(customMatch);
    return { manga: customMatch, recommendations: recs };
  }

  const variables: Record<string, any> = {};
  if (id) variables.id = id;
  else if (search) variables.search = search;

  const data = await fetchAnilistGraphQL<any>(SINGLE_MANGA_QUERY, variables);
  const media = data?.Media;

  if (!media) {
    // 1. Check fallback list
    const fallback = getFallbackMangaList().find(
      (m) =>
        m.id === id ||
        slugify(m.displayTitle) === slugOrId ||
        m.slug === slugOrId ||
        m.synonyms?.some((s) => slugify(s) === slugOrId)
    );
    if (fallback) {
      const recs = await getSmartRecommendations(fallback);
      return {
        manga: fallback,
        recommendations: recs,
      };
    }

    // 2. Check verified database to protect against 429 rate limit errors
    const verifiedItem = getVerifiedScheduleItem(
      id,
      search,
      typeof slugOrId === "string" ? slugOrId : null
    );
    if (verifiedItem) {
      const synthesized = synthesizeMangaFromVerified(
        verifiedItem,
        id,
        typeof slugOrId === "string" ? slugOrId : null
      );
      const recs = await getSmartRecommendations(synthesized);
      return {
        manga: synthesized,
        recommendations: recs,
      };
    }

    // 3. Check curated editorial catalog on the server so reviewed series never 404 under AniList 429s
    if (typeof window === "undefined") {
      const { findCuratedSeries } = await import("@/data/curatedSeriesEditorial");
      const curatedItem = findCuratedSeries(
        typeof slugOrId === "string" ? slugOrId : undefined,
        id
      );
      if (curatedItem) {
        const synthesized = synthesizeMangaFromCurated(curatedItem, id);
        const recs = await getSmartRecommendations(synthesized);
        return {
          manga: synthesized,
          recommendations: recs,
        };
      }

      // 4. Fallback to Kitsu public catalog when AniList blocks/rate-limits the server IP
      const slugTitle =
        typeof slugOrId === "string"
          ? slugOrId.replace(/-\d+$/, "").replace(/-/g, " ").trim()
          : "";
      if (slugTitle) {
        const kitsuMatch = await fetchKitsuMatchForSlug(slugTitle, id, typeof slugOrId === "string" ? slugOrId : null);
        if (kitsuMatch) {
          const recs = await getSmartRecommendations(kitsuMatch);
          return { manga: kitsuMatch, recommendations: recs };
        }
      }

      // 5. Last-resort safe fallback for valid existing AniList-ID URLs (stays noindex in page metadata)
      if (typeof slugOrId === "string" && id && id >= 1000 && /^([a-z0-9-]+)-(\d{3,8})$/i.test(slugOrId)) {
        const synthesized = synthesizeMangaFromSlugId(slugOrId, id);
        const recs = getFallbackMangaList().slice(0, 8);
        return { manga: synthesized, recommendations: recs };
      }
    }

    return { manga: null, recommendations: [] };
  }

  const manga = formatMangaItem(media);
  const recommendations: MangaItem[] = (media.recommendations?.nodes || [])
    .map((node: any) => node.mediaRecommendation)
    .filter(Boolean)
    .map(formatMangaItem);

  // Ensure at least 8 recommendations by backfilling from fallback series if needed
  if (recommendations.length < 8) {
    const existingIds = new Set([manga.id, ...recommendations.map((r) => r.id)]);
    const fillers = getFallbackMangaList().filter((f) => !existingIds.has(f.id));
    recommendations.push(...fillers.slice(0, 8 - recommendations.length));
  }

  return { manga, recommendations };
}

// Fetch recommendations by genre / user interests
export async function fetchRecommendationsByGenres(
  genres: string[],
  perPage = 8
): Promise<MangaItem[]> {
  const primaryGenre = genres.length > 0 ? genres[0] : undefined;
  try {
    const list = await fetchPopular(1, perPage, primaryGenre);
    return list;
  } catch (err) {
    console.error("Failed to fetch genre recommendations:", err);
    return getFallbackMangaList().slice(0, perPage);
  }
}

// Search manga titles
export async function searchManga(query: string, perPage = 6): Promise<MangaItem[]> {
  if (!query || query.trim().length === 0) return [];
  const clean = query.trim();
  const cleanLower = clean.toLowerCase();

  // Match local non-AniList / verified catalog
  const localMatches = getFallbackMangaList().filter((m) => {
    const eng = (m.title.english || "").toLowerCase();
    const rom = (m.title.romaji || "").toLowerCase();
    const disp = (m.displayTitle || "").toLowerCase();
    const syn = (m.synonyms || []).some((s) => s.toLowerCase().includes(cleanLower) || cleanLower.includes(s.toLowerCase()));
    return eng.includes(cleanLower) || rom.includes(cleanLower) || disp.includes(cleanLower) || syn;
  });

  let data = await fetchAnilistGraphQL<any>(SEARCH_MANGA_QUERY, {
    search: clean,
    perPage,
  });

  let list = data?.Page?.media || [];

  // If search produced 0 results, resolve prefix expansions (e.g. "duk" -> "duke")
  if (list.length === 0 && localMatches.length === 0) {
    const expansions = getExpandedSearchTerms(clean);
    if (expansions.length > 0) {
      for (const exp of expansions.slice(0, 2)) {
        const expData = await fetchAnilistGraphQL<any>(SEARCH_MANGA_QUERY, {
          search: exp,
          perPage: Math.max(perPage, 12),
        });
        const expMedia = expData?.Page?.media || [];
        if (expMedia.length > 0) {
          list = expMedia;
          break;
        }
      }
    }
  }

  const formatted: MangaItem[] = list.map(formatMangaItem);
  const localIds = new Set(localMatches.map((m) => m.id));
  const uniqueFormatted = formatted.filter((m: MangaItem) => !localIds.has(m.id));
  let combined = [...localMatches, ...uniqueFormatted];

  if (combined.length === 0) {
    const kitsuResults = await searchKitsuManga(clean, perPage);
    if (kitsuResults.length > 0) {
      combined = kitsuResults;
    }
  }

  return rankMangaSearchResults(combined, clean).slice(0, perPage);
}

function titleCaseFromSlug(slugWithoutId: string): string {
  return slugWithoutId
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function synthesizeMangaFromSlugId(rawSlug: string, id: number): MangaItem {
  const cleanBase = rawSlug.replace(/-\d+$/, "");
  const displayTitle = titleCaseFromSlug(cleanBase) || `Series #${id}`;
  const verified = getVerifiedSchedule(id, displayTitle, "RELEASING", null, rawSlug);
  const item: MangaItem = {
    id,
    slug: rawSlug.toLowerCase(),
    title: { english: displayTitle, romaji: displayTitle },
    displayTitle,
    coverImage: {
      extraLarge: "/placeholder-cover.png",
      large: "/placeholder-cover.png",
      medium: "/placeholder-cover.png",
    },
    bannerImage: null,
    description: `${displayTitle} publication directory and official publisher links on MangaPulse.`,
    genres: ["Manga"],
    status: verified.isVerifiedInDb && verified.isFinished ? "FINISHED" : "RELEASING",
    averageScore: null,
    popularity: 1000,
    chapters: verified.isVerifiedInDb ? verified.latestChapter : null,
    volumes: null,
    countryOfOrigin: "JP",
    nextAiringChapter: null,
    synonyms: [],
  };
  item.officialLinks = getOfficialLinksForManga(item);
  return item;
}

export async function searchKitsuManga(queryText: string, perPage = 6): Promise<MangaItem[]> {
  const clean = (queryText || "").trim();
  if (!clean) return [];
  const cacheKey = `${clean.toLowerCase()}:${perPage}`;
  const now = Date.now();
  const cached = kitsuCache.get(cacheKey);
  if (cached && cached.expiresAt > now) {
    return cached.data;
  }

  try {
    const url = `https://kitsu.io/api/edge/manga?filter[text]=${encodeURIComponent(clean)}&page[limit]=${Math.min(10, Math.max(1, perPage))}&include=categories`;
    const res = await fetch(url, {
      headers: {
        Accept: "application/vnd.api+json",
        "User-Agent": "MangaPulse/1.0 (+https://www.mangapulse.co)",
      },
      signal: AbortSignal.timeout(4500),
    });
    if (!res.ok) return [];
    const json = await res.json();
    const rows = Array.isArray(json?.data) ? json.data : [];
    const includedCats = new Map<string, string>();
    for (const inc of Array.isArray(json?.included) ? json.included : []) {
      if (inc?.type === "categories" && inc?.id && inc?.attributes?.title) {
        includedCats.set(String(inc.id), String(inc.attributes.title));
      }
    }

    const mapped: MangaItem[] = rows.map((row: any) => {
      const attrs = row?.attributes || {};
      const enTitle = attrs.titles?.en || attrs.titles?.en_us || attrs.canonicalTitle || "Untitled";
      const romajiTitle = attrs.titles?.en_jp || attrs.canonicalTitle || enTitle;
      const numId = parseInt(String(row?.id || "0"), 10) || 100000;
      const rawSubtype = String(attrs.subtype || "manga").toLowerCase();
      const countryOfOrigin = rawSubtype === "manhwa" ? "KR" : rawSubtype === "manhua" ? "CN" : "JP";
      const rawStatus = String(attrs.status || "current").toLowerCase();
      const status: MangaItem["status"] =
        rawStatus === "finished"
          ? "FINISHED"
          : rawStatus === "tba" || rawStatus === "unreleased"
            ? "NOT_YET_RELEASED"
            : "RELEASING";
      const relCatIds: string[] = (row?.relationships?.categories?.data || []).map((c: any) => String(c.id));
      const genres = relCatIds.map((cid) => includedCats.get(cid)).filter((g): g is string => Boolean(g)).slice(0, 6);
      const avgRating = attrs.averageRating ? Math.round(parseFloat(attrs.averageRating)) : null;
      const cover = attrs.posterImage?.large || attrs.posterImage?.medium || attrs.posterImage?.original || "/placeholder-cover.png";

      const item: MangaItem = {
        id: numId,
        slug: `${slugify(enTitle)}-${numId}`,
        title: { english: enTitle, romaji: romajiTitle, native: attrs.titles?.ja_jp || undefined },
        displayTitle: enTitle,
        coverImage: { extraLarge: cover, large: cover, medium: cover },
        bannerImage: attrs.coverImage?.large || null,
        description: typeof attrs.synopsis === "string" ? attrs.synopsis.replace(/\s*\(Source:[^)]+\)\s*$/i, "").trim() : null,
        genres: genres.length > 0 ? genres : ["Manga"],
        status,
        averageScore: avgRating && !Number.isNaN(avgRating) ? avgRating : null,
        popularity: attrs.userCount || 5000,
        chapters: typeof attrs.chapterCount === "number" ? attrs.chapterCount : null,
        volumes: typeof attrs.volumeCount === "number" ? attrs.volumeCount : null,
        countryOfOrigin,
        nextAiringChapter: null,
        synonyms: Array.isArray(attrs.abbreviatedTitles) ? attrs.abbreviatedTitles : [],
      };
      item.officialLinks = getOfficialLinksForManga(item);
      return item;
    });

    while (kitsuCache.size >= 500) {
      const oldest = kitsuCache.keys().next().value;
      if (oldest) kitsuCache.delete(oldest);
      else break;
    }
    kitsuCache.set(cacheKey, { data: mapped, expiresAt: now + DEFAULT_TTL_MS });
    return mapped;
  } catch {
    return [];
  }
}

async function fetchKitsuMatchForSlug(
  slugTitle: string,
  requestedId: number | null,
  rawSlug: string | null
): Promise<MangaItem | null> {
  const candidates = await searchKitsuManga(slugTitle, 5);
  if (candidates.length === 0) return null;

  const queryTokens = slugTitle.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length >= 2);
  let best: MangaItem | null = null;
  for (const c of candidates) {
    const titleBag = [c.displayTitle, c.title.english, c.title.romaji, ...(c.synonyms || [])]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    const matched = queryTokens.filter((t) => titleBag.includes(t)).length;
    if (queryTokens.length === 0 || matched >= Math.max(1, Math.ceil(queryTokens.length * 0.5))) {
      best = c;
      break;
    }
  }
  if (!best) return null;

  const canonicalId = requestedId || best.id;
  const canonicalSlug = rawSlug ? rawSlug.toLowerCase() : `${slugify(best.displayTitle)}-${canonicalId}`;
  const verified = getVerifiedSchedule(canonicalId, best.displayTitle, best.status, best.chapters, canonicalSlug);
  const patched: MangaItem = {
    ...best,
    id: canonicalId,
    slug: canonicalSlug,
    chapters: verified.isVerifiedInDb ? verified.latestChapter : best.chapters,
    nextAiringChapter: verified.isVerifiedInDb ? calculateMangaReleaseSchedule({ ...best, id: canonicalId }) : null,
  };
  patched.officialLinks = getOfficialLinksForManga(patched);
  return patched;
}

// Curated fallback series so development and cold-starts are instantaneous
export function getFallbackMangaList(): MangaItem[] {
  const items: Partial<MangaItem>[] = [
    {
      id: 30013,
      title: { english: "One Piece", romaji: "One Piece" },
      coverImage: {
        extraLarge: "/images/guides/30013-hbbRZqC5MjYh.jpg",
        large: "/images/guides/30013-hbbRZqC5MjYh.jpg",
        color: "#f15a24",
      },
      description: "Gol D. Roger was known as the 'Pirate King', the strongest and most infamous being to have sailed the Grand Line. Monkey D. Luffy sets out to find Roger's treasure and become the next Pirate King.",
      genres: ["Action", "Adventure", "Comedy", "Fantasy"],
      status: "RELEASING",
      averageScore: 92,
      chapters: 1200,
      countryOfOrigin: "JP",
    },
    {
      id: 105778,
      title: { english: "Chainsaw Man", romaji: "Chainsaw Man" },
      coverImage: {
        extraLarge: "/images/guides/105778-ppHaMwown6c9.jpg",
        large: "/images/guides/105778-ppHaMwown6c9.jpg",
        color: "#e84118",
      },
      description: "Denji has a simple dream—to live a happy and peaceful life. But the devil-hunting teen's debt catches up to him until he merges with his devil pet Pochita to become Chainsaw Man.",
      genres: ["Action", "Horror", "Supernatural"],
      status: "FINISHED",
      averageScore: 88,
      chapters: 232,
      countryOfOrigin: "JP",
    },
    {
      id: 105398,
      title: { english: "Solo Leveling", romaji: "Na Honjaman Level Up" },
      coverImage: {
        extraLarge: "/images/guides/105398-4UrEhdqZukrg.jpg",
        large: "/images/guides/105398-4UrEhdqZukrg.jpg",
        color: "#3498db",
      },
      description: "10 years ago, after 'the Gate' that connected the real world with the monster world opened, some ordinary people received the power to hunt monsters. Sung Jin-woo discovers a secret quest only he can see.",
      genres: ["Action", "Adventure", "Fantasy"],
      status: "FINISHED",
      averageScore: 86,
      chapters: 179,
      countryOfOrigin: "KR",
    },
    {
      id: 101517,
      title: { english: "Jujutsu Kaisen", romaji: "Jujutsu Kaisen" },
      coverImage: {
        extraLarge: "/images/guides/101517-FrJtb3Th3HtF.jpg",
        large: "/images/guides/101517-FrJtb3Th3HtF.jpg",
        color: "#2c3e50",
      },
      description: "Yuji Itadori is a boy with tremendous physical strength, though he lives an ordinary high school life. To save a friend, he swallows the finger of Ryomen Sukuna and enters the world of curses.",
      genres: ["Action", "Supernatural"],
      status: "FINISHED",
      averageScore: 85,
      chapters: 271,
      countryOfOrigin: "JP",
    },
    {
      id: 125828,
      title: { english: "Sakamoto Days", romaji: "Sakamoto Days" },
      coverImage: {
        extraLarge: "/images/guides/125828-wnmpFCNg0WkK.jpg",
        large: "/images/guides/125828-wnmpFCNg0WkK.jpg",
        color: "#f39c12",
      },
      description: "Taro Sakamoto was the ultimate assassin, feared by villains and admired by hitmen. But one day, he fell in love, retired, got married, had a child, and got fat! Now he runs a neighborhood store.",
      genres: ["Action", "Comedy"],
      status: "FINISHED",
      averageScore: 83,
      chapters: 284,
      countryOfOrigin: "JP",
    },
    {
      id: 132029,
      title: { english: "Dandadan", romaji: "Dandadan" },
      coverImage: {
        extraLarge: "/images/guides/132029-V1x9JAh3G8QK.jpg",
        large: "/images/guides/132029-V1x9JAh3G8QK.jpg",
        color: "#9b59b6",
      },
      description: "Momo Ayase strikes up an unusual friendship with the school's UFO fanatic, whom she nicknames 'Okarun' because he has a name that is not to be said aloud. Ghosts meet aliens!",
      genres: ["Action", "Comedy", "Sci-Fi", "Supernatural"],
      status: "RELEASING",
      averageScore: 86,
      chapters: 254,
      countryOfOrigin: "JP",
    },
    {
      id: 169355,
      title: { english: "Kagurabachi", romaji: "Kagurabachi" },
      coverImage: {
        extraLarge: "/images/custom/169355.jpg",
        large: "/images/custom/169355.jpg",
        color: "#c0392b",
      },
      description: "Young Chihiro spends his days training under his renowned swordsmith father. One day he hopes to become a great sword maker himself. The goofy father and serious son thought these days would go on forever.",
      genres: ["Action", "Supernatural", "Drama"],
      status: "RELEASING",
      averageScore: 84,
      chapters: 141,
      countryOfOrigin: "JP",
    },
    {
      id: 128896,
      title: { english: "Witch Watch", romaji: "Witch Watch" },
      coverImage: {
        extraLarge: "/images/custom/128896.jpg",
        large: "/images/custom/128896.jpg",
        color: "#8e44ad",
      },
      description: "Morihito, a boy with the strength of an ogre, is about to start living with his childhood friend Nico, who is training to be a witch. Nico's magic leads to all sorts of unpredictable troubles!",
      genres: ["Comedy", "Romance", "Supernatural"],
      status: "FINISHED",
      averageScore: 80,
      chapters: 270,
      countryOfOrigin: "JP",
    },
    {
      id: 87395,
      title: { english: "Grand Blue Dreaming", romaji: "Grand Blue" },
      coverImage: {
        extraLarge: "/images/custom/87395.jpg",
        large: "/images/custom/87395.jpg",
        color: "#2980b9",
      },
      description: "A new life begins for Iori Kitahara as he begins his college career near the ocean in Izu city. A fresh ocean breeze and diving fun await, mixed with hilarious college party antics.",
      genres: ["Comedy", "Slice of Life"],
      status: "RELEASING",
      averageScore: 89,
      chapters: 112,
      countryOfOrigin: "JP",
    },
    {
      id: 126693,
      title: { english: "Choujin X", romaji: "Choujin X" },
      coverImage: {
        extraLarge: "/images/custom/126693.jpg",
        large: "/images/custom/126693.jpg",
        color: "#34495e",
      },
      description: "Two high school friends get tangled with superhuman beings called Choujin in Yamato Prefecture. To survive, they must make an unimaginable choice.",
      genres: ["Action", "Psychological", "Supernatural"],
      status: "RELEASING",
      averageScore: 82,
      chapters: 79,
      countryOfOrigin: "JP",
    },
    {
      id: 117195,
      title: { english: "[Oshi no Ko]", romaji: "[Oshi no Ko]" },
      coverImage: {
        extraLarge: "/images/custom/117195.jpg",
        large: "/images/custom/117195.jpg",
        color: "#e84393",
      },
      description: "In the entertainment world, lies are weapons. Gorou is an ob-gyn who happens to be a fan of the idol Ai Hoshino. When Ai appears at his hospital, a shocking twist of fate changes everything.",
      genres: ["Drama", "Mystery", "Supernatural"],
      status: "FINISHED",
      averageScore: 86,
      chapters: 166,
      countryOfOrigin: "JP",
    },
    {
      id: 108556,
      title: { english: "Spy x Family", romaji: "SPY×FAMILY" },
      coverImage: {
        extraLarge: "/images/guides/108556-iCiPfU0GU4OM.jpg",
        large: "/images/guides/108556-iCiPfU0GU4OM.jpg",
        color: "#e67e22",
      },
      description: "Master spy Twilight must disguise himself as a family man in order to infiltrate an elite private school. Unbeknownst to him, his wife is an assassin and his daughter is a telepath!",
      genres: ["Action", "Comedy", "Slice of Life"],
      status: "RELEASING",
      averageScore: 86,
      chapters: 144,
      countryOfOrigin: "JP",
      synonyms: ["SPY_FAMILY", "Spy Family"],
    },
    {
      id: 106130,
      title: { english: "Blue Lock", romaji: "Blue Lock" },
      coverImage: {
        extraLarge: "/images/guides/106130-4UbnMTU80zur.jpg",
        large: "/images/guides/106130-4UbnMTU80zur.jpg",
        color: "#2980b9",
      },
      description: "After a disastrous defeat at the 2018 World Cup, Japan's team struggles to regroup. The Union creates an unorthodox training facility called Blue Lock to create the world's greatest striker.",
      genres: ["Sports", "Drama", "Action"],
      status: "RELEASING",
      averageScore: 84,
      chapters: 371,
      countryOfOrigin: "JP",
      synonyms: ["BLUELOCK"],
    },
    // Non-AniList Verified Webtoons & Webcomics
    {
      id: 900001,
      title: { english: "Hero Eden", romaji: "Hero Eden" },
      coverImage: {
        extraLarge: "/images/custom/hero-eden.jpg",
        large: "/images/custom/hero-eden.jpg",
        medium: "/images/custom/hero-eden.jpg",
        color: "#3b82f6",
      },
      description: "In Panthera, a totalitarian state where resistance heroes were executed as traitors, Eden—the son of a fallen hero—experiences a sudden Soma Awakening and is thrust into a lethal struggle against a corrupt regime.",
      genres: ["Action", "Superhero", "Fantasy", "Drama"],
      status: "RELEASING",
      averageScore: 86,
      chapters: 35,
      countryOfOrigin: "KR",
      synonyms: ["hero: eden", "히어로 이든", "hero's eden"],
    },
    {
      id: 900002,
      title: { english: "Deor", romaji: "Deor" },
      coverImage: {
        extraLarge: "/images/custom/deor.jpg",
        large: "/images/custom/deor.jpg",
        medium: "/images/custom/deor.jpg",
        color: "#8b5cf6",
      },
      description: "In a kingdom besieged by deadly demons, young prince Deor was born without the ability to wield magius (magic). Armed only with his tactical intellect and unbreakable willpower, he must defend his realm and prove his legitimacy to the throne.",
      genres: ["Fantasy", "Action", "Supernatural", "Drama"],
      status: "FINISHED",
      averageScore: 88,
      chapters: 116,
      countryOfOrigin: "KR",
      synonyms: ["prince deor", "deor webtoon"],
    },
    {
      id: 900003,
      title: { english: "Covenant", romaji: "Covenant" },
      coverImage: {
        extraLarge: "/images/custom/covenant.jpg",
        large: "/images/custom/covenant.jpg",
        medium: "/images/custom/covenant.jpg",
        color: "#ef4444",
      },
      description: "Exorcists armed with heavy firearms and holy tattoos wage secret war against encroaching demons. Ezra, an exceptionally gifted exorcist who harbors a secret lack of religious faith, is assigned to protect Sunny—an ordinary college student mysteriously targeted by the demonic underworld.",
      genres: ["Supernatural", "Action", "Fantasy", "Drama"],
      status: "RELEASING",
      averageScore: 89,
      chapters: 90,
      countryOfOrigin: "KR",
      synonyms: ["convenant", "covenant webtoon"],
    },
    {
      id: 900004,
      title: { english: "Steel Covenant", romaji: "Steel Covenant" },
      coverImage: {
        extraLarge: "/images/custom/steel-covenant.jpg",
        large: "/images/custom/steel-covenant.jpg",
        medium: "/images/custom/steel-covenant.jpg",
        color: "#64748b",
      },
      description: "Three centuries after the fall of human civilization, Qiao An fails his combat armor qualification and is demoted to logistics. Deep in debt, he accidentally discovers he has formed secret sync contracts with multiple legendary, top-tier battle armors.",
      genres: ["Action", "Sci-Fi", "Mecha", "Post-Apocalyptic"],
      status: "RELEASING",
      averageScore: 84,
      chapters: 85,
      countryOfOrigin: "CN",
      synonyms: ["steel convenant", "gangtie qiyue", "钢铁契约"],
    },
    {
      id: 900005,
      title: { english: "Ordeal", romaji: "Ordeal" },
      coverImage: {
        extraLarge: "/images/custom/ordeal.jpg",
        large: "/images/custom/ordeal.jpg",
        medium: "/images/custom/ordeal.jpg",
        color: "#f59e0b",
      },
      description: "Humans and Kimyos—superpowered beings born with extraordinary talents that defy natural evolution—coexist in an uneasy peace. When his martial arts mentor is assassinated, Che embarks on a relentless path of vengeance, awakening Illios: the legendary solar talent of the sun.",
      genres: ["Action", "Supernatural", "Fantasy", "Shounen"],
      status: "RELEASING",
      averageScore: 91,
      chapters: 135,
      countryOfOrigin: "KR",
      synonyms: ["che ordeal", "ordeal webtoon"],
    },
  ];

  return items.map((item) => formatMangaItem(item));
}

