import { EDITORIAL_GUIDES, GuideArticle } from "@/data/guidesData";

/**
 * Mapping of manga slugs and AniList IDs to their corresponding editorial guide slug.
 */
const MANGA_GUIDE_MAP: Record<string, string> = {
  // Kagurabachi
  "kagurabachi": "jump-festa-2027-schedule-stream-times",
  "169355": "jump-festa-2027-schedule-stream-times",

  // Sakamoto Days
  "sakamoto-days": "jump-festa-2027-schedule-stream-times",
  "125828": "jump-festa-2027-schedule-stream-times",

  // Akane-banashi
  "akane-banashi": "winter-2027-anime-release-dates-read-manga",
  "144866": "winter-2027-anime-release-dates-read-manga",

  // Shangri-La Frontier
  "shangri-la-frontier": "winter-2027-anime-release-dates-read-manga",
  "122063": "winter-2027-anime-release-dates-read-manga",

  // Frieren
  "frieren": "crunchyroll-manga-december-2026-expansion-print-releases",
  "frieren-beyond-journeys-end": "crunchyroll-manga-december-2026-expansion-print-releases",
  "118586": "crunchyroll-manga-december-2026-expansion-print-releases",

  // Goodnight Punpun
  "goodnight-punpun": "crunchyroll-manga-december-2026-expansion-print-releases",
  "34632": "crunchyroll-manga-december-2026-expansion-print-releases",

  // Chainsaw Man
  "chainsaw-man": "chainsaw-man-reading-order-and-release-guide",
  "105778": "chainsaw-man-reading-order-and-release-guide",

  // One Piece
  "one-piece": "one-piece-final-saga-reading-guide",
  "30013": "one-piece-final-saga-reading-guide",

  // Dandadan
  "dandadan": "dandadan-manga-guide-and-simulpub-timing",
  "132029": "dandadan-manga-guide-and-simulpub-timing",

  // Berserk
  "berserk": "berserk-reading-order-and-arc-chronology-guide",
  "30002": "berserk-reading-order-and-arc-chronology-guide",

  // Solo Leveling
  "solo-leveling": "solo-leveling-to-ragnarok-sequel-reading-guide",
  "105398": "solo-leveling-to-ragnarok-sequel-reading-guide",
  "solo-leveling-ragnarok": "solo-leveling-to-ragnarok-sequel-reading-guide",

  // Jujutsu Kaisen
  "jujutsu-kaisen": "jujutsu-kaisen-manga-continuation-and-culling-game-guide",
  "101517": "jujutsu-kaisen-manga-continuation-and-culling-game-guide",

  // Omniscient Reader's Viewpoint
  "omniscient-reader": "omniscient-readers-viewpoint-webtoon-vs-webnovel-guide",
  "omniscient-readers-viewpoint": "omniscient-readers-viewpoint-webtoon-vs-webnovel-guide",
  "119257": "omniscient-readers-viewpoint-webtoon-vs-webnovel-guide",

  // Vinland Saga
  "vinland-saga": "vinland-saga-reading-guide-the-four-major-sagas",
  "30642": "vinland-saga-reading-guide-the-four-major-sagas",

  // Tower of God
  "tower-of-god": "tower-of-god-complete-reading-order-and-lore-guide",
  "85143": "tower-of-god-complete-reading-order-and-lore-guide",

  // Hunter x Hunter
  "hunter-x-hunter": "hunter-x-hunter-succession-contest-arc-guide",
  "30026": "hunter-x-hunter-succession-contest-arc-guide",

  // Blue Lock
  "blue-lock": "blue-lock-neo-egoist-league-and-bidding-guide",
  "106130": "blue-lock-neo-egoist-league-and-bidding-guide",

  // Tokyo Ghoul
  "tokyo-ghoul": "tokyo-ghoul-and-tokyo-ghoul-re-complete-reading-guide",
  "63327": "tokyo-ghoul-and-tokyo-ghoul-re-complete-reading-guide",
  "tokyo-ghoul-re": "tokyo-ghoul-and-tokyo-ghoul-re-complete-reading-guide",
  "85370": "tokyo-ghoul-and-tokyo-ghoul-re-complete-reading-guide",

  // Spy x Family
  "spy-x-family": "spy-x-family-complete-arc-roadmap-and-canon-timeline",
  "108556": "spy-x-family-complete-arc-roadmap-and-canon-timeline",
};

/**
 * Returns the matching GuideArticle for a manga slug or id, if one exists.
 */
export function getGuideForManga(slug: string, id?: number | string): GuideArticle | undefined {
  const normalizedSlug = slug.toLowerCase().trim();
  const baseSlug = normalizedSlug.replace(/-\d+$/, "");
  const extractedId = normalizedSlug.match(/-(\d+)$/)?.[1];

  const guideSlug =
    MANGA_GUIDE_MAP[normalizedSlug] ||
    MANGA_GUIDE_MAP[baseSlug] ||
    (id ? MANGA_GUIDE_MAP[String(id)] : undefined) ||
    (extractedId ? MANGA_GUIDE_MAP[extractedId] : undefined);

  if (!guideSlug) return undefined;
  return EDITORIAL_GUIDES.find((g) => g.slug === guideSlug);
}
