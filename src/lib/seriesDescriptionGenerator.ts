import { MangaItem } from "@/types/manga";
import { getVerifiedSchedule } from "@/lib/mangaScheduleDb";
import {
  CURATED_BY_SLUG,
  CURATED_SERIES_LIST,
  CuratedSeriesEntry,
  SeriesArcRange,
  SeriesRecommendationLink,
  findCuratedSeries,
} from "@/data/curatedSeriesEditorial";

export interface GeneratedSeriesEditorial {
  headline: string;
  hook: string;
  synopsis: string;
  editorialAnalysis?: string;
  personalNote?: string;
  authorName?: string;
  creators?: string;
  publication?: string;
  arcs?: SeriesArcRange[];
  startHere?: string;
  statusHistory?: string;
  ifYouLike?: SeriesRecommendationLink[];
  simulpubGuide: string;
  readingRecommendation: string;
  highlights: { label: string; value: string }[];
  isBespoke: boolean;
  metaDescription?: string;
  shortBlurb?: string;
}

// Re-export for compatibility with sitemap and any direct imports
export const BESPOKE_EDITORIAL_REVIEWS: Record<string, CuratedSeriesEntry> = CURATED_BY_SLUG;
export { CURATED_SERIES_LIST, findCuratedSeries };

/**
 * Resolves original, human-authored editorial data for curated series.
 * Unreviewed series omit scraped AniList blurbs and spun Mad-Libs filler.
 */
export function generateEditorialSeriesDescription(
  manga: Partial<MangaItem>,
  options?: { communityDescription?: string | null }
): GeneratedSeriesEditorial {
  const title = manga.displayTitle || manga.title?.english || manga.title?.romaji || "This series";
  const isKorean = manga.countryOfOrigin === "KR";
  const isChinese = manga.countryOfOrigin === "CN";
  const originText = isKorean ? "Korean Webtoon / Manhwa" : isChinese ? "Chinese Manhua" : "Japanese Manga";
  const genres = manga.genres && manga.genres.length > 0 ? manga.genres : ["Action", "Drama"];
  const genreList = genres.slice(0, 3).join(", ");
  const verified = getVerifiedSchedule(manga.id, title, manga.status, manga.chapters, manga.slug);
  const totalChapters =
    verified.isVerifiedInDb && (verified.totalChapters || verified.latestChapter)
      ? verified.totalChapters || verified.latestChapter
      : manga.chapters;
  const isFinished = verified.isVerifiedInDb ? verified.isFinished : manga.status === "FINISHED";
  const isHiatus = verified.isVerifiedInDb ? verified.isHiatus : manga.status === "HIATUS";
  const effectiveStatus = isFinished ? "FINISHED" : isHiatus ? "HIATUS" : manga.status || "RELEASING";
  const score = manga.averageScore ? (manga.averageScore / 20).toFixed(1) : null;

  const curated = findCuratedSeries(manga.slug, manga.id);
  const communityOverride = options?.communityDescription?.trim() || "";

  const highlights = [
    { label: "Original Format", value: originText },
    { label: "Primary Genres", value: genreList },
    {
      label: "Serialization Status",
      value: effectiveStatus === "RELEASING" ? "Active Simulpub" : effectiveStatus === "FINISHED" ? "Completed" : "On Hiatus",
    },
    { label: "Total Chapters", value: totalChapters ? `${totalChapters} Chapters` : "Ongoing" },
    { label: "Reader Rating", value: score ? `${score} / 5.0` : "Community Rated" },
    {
      label: "Legal Access",
      value: verified.publisher || (isKorean ? "LINE Webtoon / Tapas / Retailers" : isChinese ? "Webnovel / Tapas / Retailers" : "Authorized Publisher Retailers"),
    },
  ];

  if (curated) {
    const normalizedIfYouLike = curated.ifYouLike.map((rec) => {
      if (rec.slug.startsWith("/")) return rec;
      const target = findCuratedSeries(rec.slug);
      const resolved = target?.anilistIds[0]
        ? `/manga/${target.slug}-${target.anilistIds[0]}`
        : `/manga/${rec.slug}`;
      return { ...rec, slug: resolved };
    });
    return {
      headline: curated.headline,
      hook: curated.personalNote,
      synopsis: communityOverride || curated.premise,
      editorialAnalysis: curated.editorialTake,
      personalNote: curated.personalNote,
      authorName: curated.authorName,
      creators: curated.creators,
      publication: curated.publication,
      arcs: curated.arcs,
      startHere: curated.startHere,
      statusHistory: curated.statusHistory,
      ifYouLike: normalizedIfYouLike,
      simulpubGuide: curated.simulpubGuide,
      readingRecommendation: curated.startHere,
      highlights,
      isBespoke: true,
      metaDescription: curated.metaDescription,
      shortBlurb: curated.shortBlurb,
    };
  }

  // Unreviewed fallback: strictly factual, no copied AniList blurb and no boilerplate filler.
  const statusLabel =
    effectiveStatus === "FINISHED"
      ? "completed serialization"
      : effectiveStatus === "HIATUS"
        ? "publication hiatus"
        : "ongoing serialization";

  return {
    headline: `${title} — Official ${originText} Directory`,
    hook: "",
    synopsis: communityOverride,
    simulpubGuide: verified.isVerifiedInDb
      ? `Officially serialized in ${verified.magazine || "licensed publications"} via ${verified.publisher}.`
      : `Factual catalog record (${originText}, ${statusLabel}). Direct readers only to licensed publishers.`,
    readingRecommendation: "",
    highlights,
    isBespoke: false,
  };
}
