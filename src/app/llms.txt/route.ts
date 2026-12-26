import { SITE_URL } from "@/lib/seo";
import { VERIFIED_SCHEDULES } from "@/lib/mangaScheduleDb";
import { EDITORIAL_GUIDES } from "@/data/guidesData";
import { CURATED_SERIES_LIST } from "@/data/curatedSeriesEditorial";

export const dynamic = "force-static";
export const revalidate = 86400; // 24 hours

export async function GET() {
  const guideList = EDITORIAL_GUIDES.map(
    (g) => `- [${g.title}](${SITE_URL}/guides/${g.slug}): ${g.summary}`
  ).join("\n");

  const activeCountdowns = VERIFIED_SCHEDULES.filter(
    (s) => !s.isFinished && !s.isHiatus && Boolean(s.id)
  )
    .slice(0, 35)
    .map((s) => {
      const title = s.titleMatch?.[0] ? s.titleMatch[0].replace(/\b\w/g, (c) => c.toUpperCase()) : "Manga";
      const slug = s.slugMatch?.[0] || s.titleMatch?.[0]?.replace(/[^\w\s-]/g, "").trim().replace(/\s+/g, "-");
      const url = `${SITE_URL}/release-date/${slug}-${s.id}`;
      const status = `Next Ch. ${s.nextChapter} (${s.cadence === "monthly" && s.monthlyDay ? `Monthly ~${s.monthlyDay}th` : s.cadence}, ${s.publisher})`;
      return `- [${title}](${url}): ${status}`;
    })
    .join("\n");

  const flagshipReviews = CURATED_SERIES_LIST.filter((s) => s.tier === 1 && s.anilistIds.length > 0)
    .slice(0, 45)
    .map((s) => {
      const url = `${SITE_URL}/manga/${s.slug}-${s.anilistIds[0]}`;
      return `- [${s.displayTitle}](${url}): By ${s.creators}. ${s.publication}.`;
    })
    .join("\n");

  const markdown = `# MangaPulse

> MangaPulse (${SITE_URL}) is an independent, zero-piracy editorial directory featuring ${CURATED_SERIES_LIST.length} original human-reviewed manga and manhwa series pages, ${EDITORIAL_GUIDES.length} long-form reading order guides, and live official simulpub countdowns.

## Editorial Policy & Zero Piracy Guarantee
MangaPulse publishes bespoke spoiler-free premises, story arc chapter maps, anime-to-manga transition guides, and verified global release calendars for Japanese manga and South Korean manhwa/webtoons. All external reading links point exclusively to authorized publishers (MANGA Plus by Shueisha, Viz Media, Kodansha K Manga, Square Enix Manga UP!, WEBTOON, Tapas, Tappytoon, Yen Press).

## Core Architecture
- **Series Editorial Reviews & Arc Maps:** \`${SITE_URL}/manga/[slug]\` — Curated reviews, chapter counts, anime cutoff advice, and FAQ answers.
- **Editorial Reading Guides & Timelines:** \`${SITE_URL}/guides/[slug]\` — Deep franchise reading orders, arc roadmaps, and publisher comparisons.
- **Live Chapter Release Countdowns:** \`${SITE_URL}/release-date/[slug]\` — Synchronized countdowns and global timezone tables for ongoing serializations.
- **Reviewed Trending Directory:** \`${SITE_URL}/trending\` — Popular and active curated titles.

## Editorial Guides (${EDITORIAL_GUIDES.length})
${guideList}

## Active Ongoing Release Countdowns
${activeCountdowns}

## Flagship Curated Series Reviews
${flagshipReviews}

## Canonical Endpoints & Feeds
- Sitemap Index: ${SITE_URL}/sitemap.xml
- RSS 2.0 Feed: ${SITE_URL}/api/feed/latest-drops
- Search Engine: ${SITE_URL}/search/manga?q={query}
`;

  return new Response(markdown, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
