import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { Metadata } from "next";
import { fetchMangaDetails } from "@/lib/anilist";
import { isMangaDelisted } from "@/lib/mangaOverrides";
import { getApprovedDescriptionOverride } from "@/lib/descriptionSubmissionsDb";
import { findCuratedSeries } from "@/data/curatedSeriesEditorial";
import AdSenseScript from "@/components/AdSenseScript";
import { buildMetadata, buildSeriesFaqItems, generateBookSchema, generateSeriesFaqJsonLd, SITE_URL } from "@/lib/seo";
import { indexDiscoveredPages } from "@/lib/indexnow";
import { recordVisitedPage } from "@/lib/visitedPages";
import MangaDetailActions from "@/components/MangaDetailActions";
import MangaDetailTabs from "@/components/MangaDetailTabs";
import { generateEditorialSeriesDescription } from "@/lib/seriesDescriptionGenerator";
import { getOfficialLinksForManga } from "@/lib/officialLinks";
import { getVerifiedSchedule, getFlagshipStaticParams } from "@/lib/mangaScheduleDb";
import { Star, ShieldCheck } from "lucide-react";

export const revalidate = 1800; // 30 minutes ISR cache for fast TTFB and Googlebot crawl efficiency
export const dynamicParams = true;

export async function generateStaticParams() {
  return getFlagshipStaticParams();
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

function buildSeriesKeywords(
  displayTitle: string,
  romajiTitle: string | null | undefined,
  genres: string[] | undefined,
  publisher: string | null | undefined,
  curated: ReturnType<typeof findCuratedSeries>
): string[] {
  return Array.from(
    new Set(
      [
        ...(curated?.keywords || []),
        displayTitle,
        romajiTitle,
        `${displayTitle} manga`,
        `${displayTitle} review`,
        `where to read ${displayTitle}`,
        `${displayTitle} chapters`,
        `${displayTitle} release schedule`,
        curated?.creators,
        publisher,
        ...(genres || []),
        "manga guide",
        "read manga legally",
      ].filter((k): k is string => Boolean(k && k.trim()))
    )
  ).slice(0, 18);
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  if (await isMangaDelisted(slug)) {
    return buildMetadata({
      title: "Manga Delisted / Not Found",
      path: `/manga/${slug}`,
      noIndex: true,
    });
  }

  const { manga } = await fetchMangaDetails(slug);

  if (!manga) {
    return buildMetadata({
      title: "Manga Not Found",
      path: `/manga/${slug}`,
      noIndex: true,
    });
  }

  const curated = findCuratedSeries(manga.slug, manga.id);
  const approvedDescription = await getApprovedDescriptionOverride(manga.slug);
  const isIndexableSeries = Boolean(curated || approvedDescription);

  const verified = getVerifiedSchedule(manga.id, manga.displayTitle, manga.status, manga.chapters, manga.slug);
  const isFinished = verified.isVerifiedInDb ? verified.isFinished : manga.status === "FINISHED";
  const nextChapter = verified.nextChapter || manga.nextAiringChapter?.episodeOrChapter;
  const total = (verified.isVerifiedInDb && (verified.totalChapters || verified.latestChapter)) ? (verified.totalChapters || verified.latestChapter) : manga.chapters;

  let title = "";
  let description = "";

  if (isFinished) {
    title = `${manga.displayTitle} Manga: All ${total ? `${total} ` : ""}Chapters${manga.volumes ? ` (${manga.volumes} Vols)` : ""} & Where to Read`;
    description =
      curated?.metaDescription ||
      `Complete official reading directory for ${manga.displayTitle} (${total ? `${total} chapters, ` : ""}concluded). Find licensed publishers, volumes, and legal reading links.`;
  } else {
    title = `${manga.displayTitle} Manga: Chapters, Story Review & Where to Read`;
    description =
      curated?.metaDescription ||
      `Where to read ${manga.displayTitle} legally on ${verified.publisher || "authorized platforms"}, plus story review, arc map, and complete chapter directory with zero scanlations.`;
  }

  const pageKeywords = buildSeriesKeywords(
    manga.displayTitle,
    manga.title.romaji,
    manga.genres,
    verified.publisher,
    curated
  );

  return buildMetadata({
    title,
    description,
    path: `/manga/${manga.slug}`,
    image: manga.coverImage.extraLarge || manga.coverImage.large || undefined,
    noIndex: !isIndexableSeries,
    keywords: pageKeywords,
  });
}

export default async function MangaDetailPage({ params }: PageProps) {
  const { slug } = await params;
  if (await isMangaDelisted(slug)) notFound();

  const { manga, recommendations } = await fetchMangaDetails(slug);

  if (!manga) notFound();
  if (await isMangaDelisted(manga.slug) || await isMangaDelisted(manga.displayTitle)) notFound();
  if (manga.slug && slug.toLowerCase() !== manga.slug.toLowerCase()) {
    permanentRedirect(`/manga/${manga.slug}`);
  }

  // Auto-index canonical manga path to IndexNow & Sitemap
  recordVisitedPage(`/manga/${manga.slug}`, { title: manga.displayTitle });

  const coverUrl =
    manga.coverImage.extraLarge ||
    manga.coverImage.large ||
    manga.coverImage.medium ||
    "/placeholder-cover.png";

  const ratingFormatted = manga.averageScore
    ? (manga.averageScore / 20).toFixed(1)
    : null;

  const curated = findCuratedSeries(manga.slug, manga.id);
  const approvedDescription = await getApprovedDescriptionOverride(manga.slug);
  const isIndexableSeries = Boolean(curated || approvedDescription);

  const effectiveManga = {
    ...manga,
    description: approvedDescription || curated?.premise || null,
  };

  const verified = getVerifiedSchedule(manga.id, manga.displayTitle, manga.status, manga.chapters, manga.slug);
  const effectiveChapters =
    verified.isVerifiedInDb && (verified.totalChapters || verified.latestChapter)
      ? verified.totalChapters || verified.latestChapter
      : manga.chapters;
  const pageKeywords = buildSeriesKeywords(
    manga.displayTitle,
    manga.title.romaji,
    manga.genres,
    verified.publisher,
    curated
  );
  const bookSchema = generateBookSchema(effectiveManga, {
    creators: curated?.creators,
    reviewerName: curated?.authorName,
    reviewHeadline: curated?.headline,
    reviewBody: curated ? `${curated.editorialTake}\n\n${curated.personalNote}` : undefined,
    keywords: pageKeywords,
  });
  const seriesFaqs = isIndexableSeries
    ? buildSeriesFaqItems({
        title: manga.displayTitle,
        chapters: effectiveChapters,
        volumes: manga.volumes,
        statusHistory: curated?.statusHistory,
        startHere: curated?.startHere,
        simulpubGuide: curated?.simulpubGuide,
        isFinished: verified.isFinished,
        isHiatus: verified.isHiatus,
        publisher: verified.publisher,
      })
    : [];
  const faqSchema = generateSeriesFaqJsonLd(seriesFaqs);
  const officialLinks = getOfficialLinksForManga(
    manga,
    curated ? `${curated.publication} ${curated.simulpubGuide}` : ""
  );
  const effectiveMangaWithLinks = {
    ...effectiveManga,
    officialLinks: officialLinks.length > 0 ? officialLinks : effectiveManga.officialLinks,
  };
  const editorial = generateEditorialSeriesDescription(effectiveMangaWithLinks, {
    communityDescription: approvedDescription,
  });

  return (
    <div className="pb-20 space-y-12">
      {isIndexableSeries && <AdSenseScript />}
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(bookSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      {/* Main Header / Overview Area */}
      <section className="border-b border-[#1e2430] bg-[#0f1217] py-8 px-4 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Left Column: Cover & Quick Facts */}
          <div className="md:col-span-4 lg:col-span-3 flex flex-col gap-4">
            <div className="relative aspect-[3/4.4] w-full max-w-xs mx-auto md:mx-0 rounded-xl overflow-hidden border border-[#2a3344] bg-[#0c0e12] shadow-xl">
              <Image
                src={coverUrl}
                alt={manga.displayTitle}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 320px"
                className="object-cover"
              />
            </div>

            {/* Structured Specifications Sidebar */}
            <div className="surface-card rounded-xl p-4 border border-[#2a3344] space-y-3 text-xs">
              <div className="font-mono text-[11px] uppercase text-white font-bold pb-2 border-b border-[#1e2430]">
                Series Specifications
              </div>

              <div className="flex justify-between">
                <span className="text-[#94a1b5]">Format</span>
                <span className="font-semibold text-white">
                  {manga.countryOfOrigin === "KR"
                    ? "Manhwa (Webtoon)"
                    : manga.countryOfOrigin === "CN" || manga.countryOfOrigin === "TW"
                    ? "Manhua (Digital Comics)"
                    : "Manga (Print & Digital)"}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-[#94a1b5]">Country</span>
                <span className="font-semibold text-white">
                  {manga.countryOfOrigin === "KR"
                    ? "South Korea"
                    : manga.countryOfOrigin === "CN"
                    ? "China"
                    : manga.countryOfOrigin === "TW"
                    ? "Taiwan"
                    : "Japan"}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-[#94a1b5]">Status</span>
                <span className={`font-semibold ${manga.status === "RELEASING" ? "text-emerald-400" : manga.status === "HIATUS" ? "text-amber-400" : "text-white"}`}>
                  {manga.status === "RELEASING" ? "Publishing (Ongoing)" : manga.status === "HIATUS" ? "On Hiatus" : manga.status === "FINISHED" ? "Completed" : manga.status}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-[#94a1b5]">Total Chapters</span>
                <span className="font-mono font-semibold text-white">
                  {manga.chapters ? `${manga.chapters} Chapters` : manga.status === "FINISHED" ? "Completed" : "Publishing (Ongoing)"}
                </span>
              </div>

              {manga.volumes && (
                <div className="flex justify-between">
                  <span className="text-[#94a1b5]">Tankobon Volumes</span>
                  <span className="font-mono font-semibold text-white">{manga.volumes} Volumes</span>
                </div>
              )}

              {manga.startDate?.year && (
                <div className="flex justify-between">
                  <span className="text-[#94a1b5]">Serialized Since</span>
                  <span className="font-mono font-semibold text-white">
                    {manga.startDate.year}
                  </span>
                </div>
              )}

              <div className="flex justify-between">
                <span className="text-[#94a1b5]">Rating</span>
                <span className="font-mono font-bold text-amber-400">
                  {ratingFormatted ? `${ratingFormatted} / 5.0` : "—"}
                </span>
              </div>
            </div>

            {/* Alternative Names & Synonyms below Series Specifications */}
            <div className="surface-card rounded-xl p-4 border border-[#2a3344] space-y-3 text-xs">
              <div className="font-mono text-[11px] uppercase text-white font-bold pb-2 border-b border-[#1e2430]">
                Alternative Names
              </div>

              {manga.title.english && (
                <div>
                  <span className="text-[#94a1b5] block text-[10px] uppercase font-mono">English</span>
                  <span className="text-white font-medium">{manga.title.english}</span>
                </div>
              )}

              {manga.title.romaji && (
                <div>
                  <span className="text-[#94a1b5] block text-[10px] uppercase font-mono">Romaji</span>
                  <span className="text-white font-medium">{manga.title.romaji}</span>
                </div>
              )}

              {manga.title.native && (
                <div>
                  <span className="text-[#94a1b5] block text-[10px] uppercase font-mono">Native</span>
                  <span className="text-white font-medium">{manga.title.native}</span>
                </div>
              )}

              {manga.synonyms && manga.synonyms.length > 0 && (
                <div>
                  <span className="text-[#94a1b5] block text-[10px] uppercase font-mono">Synonyms & Aliases</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {manga.synonyms.map((syn, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded bg-[#13171f] border border-[#1e2430] text-[11px] text-[#94a1b5]"
                      >
                        {syn}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Title, Countdown, Official Read/Buy, Synopsis */}
          <div className="md:col-span-8 lg:col-span-9 space-y-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-[#1e2430] text-[#94a1b5] border border-[#2a3344]">
                  {manga.countryOfOrigin === "KR" ? "Korean Webtoon" : "Japanese Manga"}
                </span>
                {manga.status === "RELEASING" && (
                  <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    Active Simulpub
                  </span>
                )}
                {manga.status === "HIATUS" && (
                  <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    On Hiatus
                  </span>
                )}
                {manga.status === "FINISHED" && (
                  <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                    Completed Series
                  </span>
                )}
                {ratingFormatted && (
                  <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center gap-1 font-bold">
                    <Star className="w-3 h-3 fill-amber-400" />
                    {ratingFormatted} Rating
                  </span>
                )}
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                {manga.displayTitle}
              </h1>

              {/* Bot & User Verified Legal Notice */}
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] font-mono">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                <span>Verified Legal Directory • Zero Image Hosting • Direct Publisher Links</span>
              </div>

              {manga.title.romaji && manga.title.romaji !== manga.displayTitle && (
                <div className="text-xs font-mono text-[#5e6b82]">
                  Romaji: {manga.title.romaji}
                  {manga.title.native ? ` • Native: ${manga.title.native}` : ""}
                </div>
              )}

              {/* Genre Chips */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {manga.genres.map((genre) => (
                  <span
                    key={genre}
                    className="px-2.5 py-1 rounded bg-[#13171f] border border-[#2a3344] text-[11px] text-[#94a1b5]"
                  >
                    {genre}
                  </span>
                ))}
              </div>

              {/* User Reading & Collection Actions */}
              <MangaDetailActions manga={manga} />
            </div>

            {/* Interactive Section Tabs: Overview | Stats | Reviews */}
            <MangaDetailTabs
              manga={effectiveMangaWithLinks}
              editorial={editorial}
              coverUrl={coverUrl}
              recommendations={recommendations}
              hasCommunityDescription={Boolean(approvedDescription)}
              seriesFaqs={seriesFaqs}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
