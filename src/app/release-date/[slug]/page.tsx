import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { Metadata } from "next";
import { fetchMangaDetails, getFallbackMangaList } from "@/lib/anilist";
import { isMangaDelisted } from "@/lib/mangaOverrides";
import { buildMetadata, formatCountdownSnippetTimes, generateCountdownSchema, SITE_URL } from "@/lib/seo";
import CountdownTimer from "@/components/CountdownTimer";
import OfficialActions from "@/components/OfficialActions";
import MangaDetailActions from "@/components/MangaDetailActions";
import MangaCard from "@/components/MangaCard";
import { getVerifiedSchedule, getFlagshipStaticParams } from "@/lib/mangaScheduleDb";
import { getGuideForManga } from "@/lib/guideMapping";
import { findCuratedSeries } from "@/data/curatedSeriesEditorial";
import { Clock, Globe, ArrowLeft, Calendar, HelpCircle, CheckCircle, Bookmark, BookOpen, ChevronRight, Sparkles } from "lucide-react";

export const revalidate = 1800; // 30 minutes ISR cache; CountdownTimer ticks live client-side
export const dynamicParams = true;

export async function generateStaticParams() {
  return getFlagshipStaticParams();
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  if (await isMangaDelisted(slug)) {
    return buildMetadata({
      title: "Release Date Not Found",
      path: `/release-date/${slug}`,
      noIndex: true,
    });
  }

  const { manga } = await fetchMangaDetails(slug);

  if (!manga) {
    return buildMetadata({
      title: "Release Date Not Found",
      path: `/release-date/${slug}`,
      noIndex: true,
    });
  }

  const verified = getVerifiedSchedule(manga.id, manga.displayTitle, manga.status, manga.chapters, manga.slug);
  const matchingGuide = getGuideForManga(manga.slug, manga.id) || getGuideForManga(slug);
  const curated = findCuratedSeries(manga.slug, manga.id);
  const isFinished = verified.isVerifiedInDb ? verified.isFinished : manga.status === "FINISHED";
  const isHiatus = verified.isVerifiedInDb ? verified.isHiatus : manga.status === "HIATUS";
  // Only index active/ongoing curated release schedules; finished or unreviewed countdowns carry noindex
  const isIndexableReleasePage = Boolean(curated && !isFinished);

  const chapterNum = verified.nextChapter || manga.nextAiringChapter?.episodeOrChapter || (manga.chapters ? manga.chapters + 1 : "Upcoming");
  const targetTs = verified.targetTimestamp || manga.nextAiringChapter?.airingAt || null;
  const snippetTimes = formatCountdownSnippetTimes(targetTs);

  let title = "";
  let description = "";

  if (isFinished) {
    const total = (verified.isVerifiedInDb && (verified.totalChapters || verified.latestChapter)) ? (verified.totalChapters || verified.latestChapter) : manga.chapters;
    title = `${manga.displayTitle} — All ${total ? `${total} ` : ""}Chapters Released & Reading Guide`;
    description = `Official serialization for ${manga.displayTitle} has concluded with all ${total ? `${total} ` : ""}chapters released. Complete volume guide, reading order, and authorized legal platforms.`;
  } else if (isHiatus) {
    title = `${manga.displayTitle} Hiatus Status & Next Chapter Updates`;
    description = `Current publication status and hiatus updates for ${manga.displayTitle}. Verified latest chapter ${verified.latestChapter || manga.chapters || ""} and official release updates.`;
  } else if (snippetTimes) {
    title = `${manga.displayTitle} Chapter ${chapterNum} Release Date & Countdown`;
    description = `Live countdown and verified release schedule for ${manga.displayTitle} Chapter ${chapterNum}. Check your local drop time across EST, PST, UTC & JST, break status, and official reading links.`;
  } else {
    title = `${manga.displayTitle} Serialization Status & Official Links`;
    description = `Current publication status (${verified.cadenceText}) and authorized official reading links for ${manga.displayTitle} on ${verified.publisher || "licensed platforms"}.`;
  }

  return buildMetadata({
    title,
    description,
    path: `/release-date/${manga.slug}`,
    image: manga.coverImage.extraLarge || manga.coverImage.large || undefined,
    noIndex: !isIndexableReleasePage,
  });
}

export default async function ReleaseDateCountdownPage({ params }: PageProps) {
  const { slug } = await params;
  if (await isMangaDelisted(slug)) notFound();

  const { manga } = await fetchMangaDetails(slug);

  if (!manga) notFound();
  if (await isMangaDelisted(manga.slug) || await isMangaDelisted(manga.displayTitle)) notFound();
  if (manga.slug && slug.toLowerCase() !== manga.slug.toLowerCase()) {
    permanentRedirect(`/release-date/${manga.slug}`);
  }

  const verified = getVerifiedSchedule(manga.id, manga.displayTitle, manga.status, manga.chapters, manga.slug);
  const matchingGuide = getGuideForManga(manga.slug, manga.id) || getGuideForManga(slug);
  const curated = findCuratedSeries(manga.slug, manga.id);
  const isFinished = verified.isVerifiedInDb ? verified.isFinished : manga.status === "FINISHED";
  const isHiatus = verified.isVerifiedInDb ? verified.isHiatus : manga.status === "HIATUS";

  const chapterNum =
    verified.nextChapter ||
    manga.nextAiringChapter?.episodeOrChapter ||
    (manga.chapters ? manga.chapters + 1 : "Upcoming");

  const airingTimestamp =
    verified.targetTimestamp ||
    manga.nextAiringChapter?.airingAt ||
    null;

  const hasConfirmedSchedule = Boolean(!isFinished && !isHiatus && airingTimestamp);
  const releaseDateObj = airingTimestamp ? new Date(airingTimestamp * 1000) : null;

  const formatZone = (tz: string) =>
    releaseDateObj
      ? releaseDateObj.toLocaleString("en-US", {
          timeZone: tz,
          weekday: "long",
          month: "short",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        })
      : "";

  const formatDateOnly = (tz: string) =>
    releaseDateObj
      ? releaseDateObj.toLocaleDateString("en-US", {
          timeZone: tz,
          weekday: "long",
          month: "short",
          day: "numeric",
        })
      : "";

  const formatUtcClock = releaseDateObj
    ? releaseDateObj.toLocaleTimeString("en-US", {
        timeZone: "UTC",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      })
    : "";

  const formatEstClock = releaseDateObj
    ? releaseDateObj.toLocaleTimeString("en-US", {
        timeZone: "America/New_York",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      })
    : "";

  const relatedTrackers = getFallbackMangaList()
    .filter((m) => m.id !== manga.id && m.status === "RELEASING" && Boolean(findCuratedSeries(m.slug, m.id)))
    .slice(0, 6);

  const timezones = [
    { zone: "Japan Standard Time (JST)", abbr: "Tokyo", time: formatZone("Asia/Tokyo") },
    { zone: "Eastern Standard Time (EST)", abbr: "New York / US East", time: formatZone("America/New_York") },
    { zone: "Pacific Standard Time (PST)", abbr: "Los Angeles / US West", time: formatZone("America/Los_Angeles") },
    { zone: "Greenwich Mean Time (UTC / GMT)", abbr: "London / UK", time: formatZone("UTC") },
    { zone: "Central European Time (CET)", abbr: "Paris / Berlin", time: formatZone("Europe/Paris") },
    { zone: "Australian Eastern Time (AEST)", abbr: "Sydney", time: formatZone("Australia/Sydney") },
    { zone: "Philippine / Singapore Time (PHT/SGT)", abbr: "Manila / Singapore", time: formatZone("Asia/Singapore") },
    { zone: "India Standard Time (IST)", abbr: "New Delhi", time: formatZone("Asia/Kolkata") },
  ];

  const countdownSchema = generateCountdownSchema(manga, {
    targetTimestamp: airingTimestamp,
    nextChapter: chapterNum,
    publisher: verified.publisher,
    cadenceText: verified.cadenceText,
    totalChapters: verified.totalChapters,
    isFinished,
    isHiatus,
  });

  return (
    <div className="max-w-4xl mx-auto px-4 lg:px-8 py-8 space-y-8">
      {/* Schema.org Structured Data */}
      {countdownSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(countdownSchema) }}
        />
      )}

      {/* Back button */}
      <div>
        <Link
          href={`/manga/${manga.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-mono text-[#94a1b5] hover:text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to {manga.displayTitle} Directory</span>
        </Link>
      </div>

      {/* Page Header */}
      <div className="space-y-2 border-b border-[#1e2430] pb-6">
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${isFinished ? "bg-emerald-500" : isHiatus ? "bg-amber-500" : hasConfirmedSchedule ? "bg-blue-500" : "bg-slate-400"}`}></span>
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#94a1b5]">
            {isFinished
              ? "Series Completed & Concluded"
              : isHiatus
              ? "Official Publication Hiatus"
              : hasConfirmedSchedule && verified.isVerifiedInDb
              ? "Confirmed Worldwide Simulpub Schedule"
              : "Ongoing Serialization Status"}
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
          {isFinished
            ? `${manga.displayTitle} — All Chapters Released`
            : isHiatus
            ? `${manga.displayTitle} — Publication Hiatus & Status`
            : hasConfirmedSchedule
            ? `${manga.displayTitle} Chapter ${chapterNum} Release Date & Countdown`
            : `${manga.displayTitle} — Serialization Status & Reading Links`}
        </h1>

        <p className="text-xs sm:text-sm text-[#94a1b5] leading-relaxed">
          {isFinished
            ? `Official serialization for ${manga.displayTitle} has completed. Read all released chapters legally on authorized publisher platforms.`
            : isHiatus
            ? `Official serialization for ${manga.displayTitle} is currently on hiatus. Read official chapters and track status updates on licensed platforms.`
            : hasConfirmedSchedule
            ? `${manga.displayTitle} Chapter ${chapterNum} (${verified.cadenceText}) digital release countdown and local timezone guide for ${verified.publisher || "authorized platforms"}.`
            : `Current publication status and authorized legal reading directory for ${manga.displayTitle} (${verified.publisher || "authorized platforms"}).`}
        </p>
      </div>

      {/* AEO / GEO Direct Answer Card (First thing users see above the fold) */}
      <div className="surface-card rounded-xl p-4 sm:p-5 border border-blue-500/30 bg-gradient-to-r from-blue-950/25 via-[#10141d] to-[#0c0e12] space-y-2.5">
        <div className="flex items-center justify-between pb-2 border-b border-[#1e2430]">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <h2 className="font-bold text-xs uppercase tracking-wider text-white">
              {isFinished
                ? "Completed Serialization Summary"
                : isHiatus
                ? "Serialization Status Snapshot"
                : "Release Snapshot & Quick Answer"}
            </h2>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
            {verified.isVerifiedInDb ? "Schedule Summary" : "Estimated Cadence"}
          </span>
        </div>

        <p className="text-xs sm:text-sm text-[#f0f3f8] leading-relaxed">
          {isFinished ? (
            <>
              <strong>{manga.displayTitle}</strong> has officially concluded its serialization across all <strong>{manga.chapters ? `${manga.chapters} chapters` : "published chapters"}</strong>. There are no pending chapters or active countdowns. The complete official series can be read on authorized platforms including <strong>{verified.publisher || "licensed publisher storefronts"}</strong>.
            </>
          ) : isHiatus ? (
            <>
              <strong>{manga.displayTitle}</strong> is currently on a publication hiatus. Existing canon chapters up to <strong>Chapter {verified.latestChapter || manga.chapters || "latest"}</strong> remain available on authorized platforms including <strong>{verified.publisher || "licensed publisher storefronts"}</strong> while the publisher prepares the next release schedule.
            </>
          ) : hasConfirmedSchedule ? (
            <>
              <strong>{manga.displayTitle} Chapter {chapterNum}</strong> is scheduled for simultaneous worldwide release on <strong>{formatDateOnly("UTC")}</strong> at <strong>{formatUtcClock} UTC</strong> ({formatEstClock} EST / {manga.countryOfOrigin === "KR" ? "00:00 KST" : "00:00 JST"} next day). The official digital simulpub is distributed by <strong>{verified.publisher || (manga.countryOfOrigin === "KR" ? "LINE Webtoon / Tapas" : "authorized publisher platforms")}</strong>.
            </>
          ) : (
            <>
              <strong>{manga.displayTitle}</strong> is currently listed as ongoing, and no confirmed publisher timestamp is available for the next chapter yet. Rather than displaying an unverified countdown clock, check the licensed publishers listed below for official release updates.
            </>
          )}
        </p>

        {/* Direct next-step links above the fold to encourage second-page navigation */}
        <div className="flex flex-wrap items-center gap-2 pt-1.5 border-t border-[#1e2430]">
          <Link
            href={`/manga/${manga.slug}`}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/25 text-xs font-semibold transition-colors"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>{manga.displayTitle} Chapter Guide &amp; Reading Links</span>
            <ChevronRight className="w-3 h-3" />
          </Link>
          {matchingGuide && (
            <Link
              href={`/guides/${matchingGuide.slug}`}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#13171f] hover:bg-[#1a1f2a] text-[#cbd5e1] border border-[#2a3344] text-xs font-semibold transition-colors"
            >
              <span>{matchingGuide.title}</span>
              <ChevronRight className="w-3 h-3 text-blue-400" />
            </Link>
          )}
        </div>
      </div>

      {/* Prominent High-Visibility Countdown Timer or Status Box */}
      {isFinished ? (
        <div className="surface-card rounded-xl p-6 border border-emerald-500/30 bg-emerald-500/5 text-center space-y-2">
          <div className="inline-block px-3 py-1 rounded bg-emerald-500/10 text-emerald-400 font-bold text-sm">
            Series Officially Completed
          </div>
          <p className="text-xs text-[#94a1b5] max-w-lg mx-auto">
            {manga.displayTitle} has concluded its official serialization with {manga.chapters ? `${manga.chapters} chapters` : "all chapters released"}. There are no active upcoming chapter countdowns.
          </p>
        </div>
      ) : isHiatus ? (
        <div className="surface-card rounded-xl p-6 border border-amber-500/30 bg-amber-500/5 text-center space-y-2">
          <div className="inline-block px-3 py-1 rounded bg-amber-500/10 text-amber-400 font-bold text-sm">
            Official Publication Hiatus
          </div>
          <p className="text-xs text-[#94a1b5] max-w-lg mx-auto">
            {manga.displayTitle} is currently on an official publication hiatus. Published chapters up to Chapter {manga.chapters || "latest"} are available on authorized platforms below. The next release date will be updated once officially confirmed by the publisher.
          </p>
        </div>
      ) : hasConfirmedSchedule && airingTimestamp ? (
        <CountdownTimer
          targetTimestamp={airingTimestamp}
          chapterNumber={typeof chapterNum === "number" ? chapterNum : undefined}
          cadenceLabel={verified.cadenceText}
          sourcePublisher={verified.publisher}
          isVerified={verified.isVerifiedInDb}
        />
      ) : (
        <div className="surface-card rounded-xl p-6 border border-[#2a3344] bg-[#13171f] text-center space-y-2">
          <div className="inline-block px-3 py-1 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20 font-bold text-sm">
            Ongoing Series — Next Date Pending
          </div>
          <p className="text-xs text-[#94a1b5] max-w-lg mx-auto">
            MangaPulse only displays countdown timers backed by confirmed publisher schedules. Use the official links below to follow {manga.displayTitle} directly on licensed platforms.
          </p>
        </div>
      )}

      {/* Complete Worldwide Timezone Schedule Table (Confirmed ongoing schedules only) */}
      {hasConfirmedSchedule && (
        <div className="surface-card rounded-xl p-5 border border-[#2a3344] space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#1e2430]">
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-blue-400" />
              <h2 className="font-bold text-white text-xs uppercase tracking-wider">
                Exact Release Time Across All Global Timezones
              </h2>
            </div>
            <span className="text-[11px] font-mono text-[#5e6b82]">
              Simultaneous Drop Time
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            {timezones.map((tz) => (
              <div key={tz.zone} className="p-3 bg-[#0c0e12] border border-[#1e2430] rounded-lg flex items-center justify-between">
                <div>
                  <div className="text-white font-semibold text-xs">{tz.abbr}</div>
                  <div className="text-[10px] text-[#5e6b82] font-mono">{tz.zone}</div>
                </div>
                <div className="font-mono font-bold text-xs text-blue-400 text-right">
                  {tz.time}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Editorial Guide Deep-Dive Callout */}
      {matchingGuide && (
        <div className="surface-card rounded-xl p-4 sm:p-5 border border-blue-500/30 bg-gradient-to-r from-blue-950/30 via-[#10141d] to-[#0c0e12] flex flex-col sm:flex-row sm:items-center justify-between gap-4 group">
          <div className="space-y-1.5 flex-1">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-blue-500/20 text-blue-400 border border-blue-500/30 uppercase">
                Editorial Guide
              </span>
              <span className="text-xs font-mono text-[#5e6b82]">{matchingGuide.readTime}</span>
            </div>
            <Link href={`/guides/${matchingGuide.slug}`} className="block group-hover:text-blue-400 transition-colors">
              <h3 className="font-bold text-sm sm:text-base text-white">
                {matchingGuide.title}
              </h3>
            </Link>
            <p className="text-xs text-[#94a1b5] line-clamp-2 leading-relaxed">
              {matchingGuide.summary}
            </p>
          </div>
          <Link
            href={`/guides/${matchingGuide.slug}`}
            className="self-start sm:self-center shrink-0 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-colors flex items-center gap-1.5 shadow-md shadow-blue-500/20"
          >
            <span>Read Guide</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}

      {/* Official Where to Read */}
      <OfficialActions
        links={manga.officialLinks}
        mangaTitle={manga.displayTitle}
      />

      {/* Series-Specific Editorial Context (eliminates thin template-only overlap) */}
      {curated && (
        <div className="surface-card rounded-xl p-5 border border-[#2a3344] space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#1e2430]">
            <h2 className="font-bold text-white text-xs uppercase tracking-wider">
              {manga.displayTitle} — Story Context &amp; Publication Notes
            </h2>
            <span className="text-[11px] font-mono text-emerald-400">
              Reviewed by {curated.authorName}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#cbd5e1] leading-relaxed">
            {curated.premise}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-lg bg-[#0c0e12] border border-[#1e2430]">
              <div className="font-bold text-white mb-1">Serialization &amp; Break Context</div>
              <p className="text-[#94a1b5] leading-relaxed">{curated.statusHistory}</p>
            </div>
            <div className="p-3 rounded-lg bg-[#0c0e12] border border-[#1e2430]">
              <div className="font-bold text-white mb-1">Where to Catch Up</div>
              <p className="text-[#94a1b5] leading-relaxed">{curated.startHere}</p>
            </div>
          </div>
          <div className="pt-1">
            <Link
              href={`/manga/${manga.slug}`}
              className="text-xs font-semibold text-blue-400 hover:underline inline-flex items-center gap-1"
            >
              <span>Read Full {manga.displayTitle} Editorial Review &amp; Arc Map</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      )}

      {/* Extended Release Schedule & Cadence FAQ */}
      <div className="surface-card rounded-xl p-5 border border-[#2a3344] space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-[#1e2430]">
          <HelpCircle className="w-4 h-4 text-blue-400" />
          <h3 className="font-bold text-white text-xs uppercase tracking-wider">
            Release Date & Simulpub FAQ
          </h3>
        </div>

        <div className="space-y-3 text-xs leading-relaxed text-[#94a1b5]">
          <div className="p-3.5 rounded-lg bg-[#0c0e12] border border-[#1e2430]">
            <div className="font-bold text-white mb-1">
              {isFinished
                ? `Is ${manga.displayTitle} officially completed?`
                : `Where can I read ${manga.displayTitle} Chapter ${chapterNum} legally for free?`}
            </div>
            <div>
              {isFinished
                ? `Yes, official serialization for ${manga.displayTitle} has concluded with all ${manga.chapters ? `${manga.chapters} ` : ""}chapters released. You can read the complete series on authorized publisher directories linked above.`
                : manga.countryOfOrigin === "KR"
                ? `Official digital webtoon platforms such as LINE Webtoon, Tapas, and Tappytoon host authorized English releases. Readers can access serialized episodes legally, with many series supporting daily free pass unlocks on official mobile apps.`
                : (verified.publisher.includes("MANGA Plus") || verified.publisher.includes("Shueisha"))
                ? `Shueisha's official MANGA Plus service provides the latest 3 chapters free of charge with simultaneous English translation. You do not need to register an account or provide payment information.`
                : `Official chapters are licensed and distributed across authorized platforms including ${verified.publisher || "official publisher apps and authorized digital storefronts"}.`}
            </div>
          </div>

          <div className="p-3.5 rounded-lg bg-[#0c0e12] border border-[#1e2430]">
            <div className="font-bold text-white mb-1">
              {isFinished
                ? `Will there be any new chapters of ${manga.displayTitle}?`
                : `Is ${manga.displayTitle} on break or delayed this week?`}
            </div>
            <div>
              {isFinished
                ? `The main story serialization has completed in full. Any future special side stories, epilogues, or volume print editions will be cataloged on this official directory.`
                : `Our countdown timer synchronizes automatically with official publisher airing schedules. If the magazine announces a scheduled creative break or national holiday hiatus, the countdown timer updates to reflect the new verified date.`}
            </div>
          </div>

          <div className="p-3.5 rounded-lg bg-[#0c0e12] border border-[#1e2430]">
            <div className="font-bold text-white mb-1">
              Why should I read official releases rather than fan scanlations?
            </div>
            <div>
              Official simulpubs on licensed platforms ensure high-resolution original digital raster scans, verified professional translations, zero malware/popunder advertisements, and direct royalties to the original creators.
            </div>
          </div>
        </div>
      </div>

      {/* Personal Library & Tracker Actions (placed below release schedule) */}
      <div className="surface-card rounded-xl p-4 sm:p-5 border border-[#2a3344] bg-[#10141d] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-sm font-bold text-white flex items-center gap-2">
            <Bookmark className="w-4 h-4 text-blue-400" />
            <span>Track {manga.displayTitle} in Your Library</span>
          </div>
          <p className="text-xs text-[#94a1b5] mt-1">
            Save reading progress, get live chapter release countdowns, and organize into custom collections.
          </p>
        </div>
        <MangaDetailActions manga={manga} />
      </div>

      <Link
        href={`/manga/${manga.slug}#tracker`}
        className="flex items-center justify-between p-4 rounded-xl bg-[#0c0e12] border border-[#1e2430] hover:border-blue-500/50 hover:bg-[#13171f] transition-all group"
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 group-hover:scale-105 transition-transform">
            <BookOpen className="w-4 h-4" />
          </div>
          <div>
            <div className="font-bold text-xs sm:text-sm text-white group-hover:text-blue-400 transition-colors">
              Interactive Chapter Reading Tracker
            </div>
            <div className="text-[11px] text-[#94a1b5]">
              Log read chapters, calculate unread backlog, and track reading streaks
            </div>
          </div>
        </div>
        <div className="px-3 py-1.5 rounded-lg bg-[#1a1f2a] group-hover:bg-blue-600 text-[#94a1b5] group-hover:text-white border border-[#2a3344] group-hover:border-blue-500 text-xs font-semibold font-mono transition-colors flex items-center gap-1.5">
          <span>Open Tracker</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </div>
      </Link>

      {/* Related Ongoing Series (reduces bounce rate by inviting next-series clicks) */}
      {relatedTrackers.length > 0 && (
        <section className="space-y-4 pt-2">
          <div className="flex items-center justify-between pb-2 border-b border-[#1e2430]">
            <div>
              <h2 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                Readers Also Track
              </h2>
              <p className="text-[11px] text-[#94a1b5] mt-0.5">
                Explore active weekly &amp; monthly countdowns and full editorial reviews
              </p>
            </div>
            <Link href="/trending" className="text-xs font-semibold text-blue-400 hover:underline">
              Browse Directory →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {relatedTrackers.map((rec) => (
              <MangaCard key={rec.id} manga={rec} showCountdown={false} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
