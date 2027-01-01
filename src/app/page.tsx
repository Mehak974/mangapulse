import React from "react";
import Link from "next/link";
import { fetchPopular, fetchTrending, getFallbackMangaList } from "@/lib/anilist";
import { getVerifiedSchedule } from "@/lib/mangaScheduleDb";
import { findCuratedSeries } from "@/data/curatedSeriesEditorial";
import { EDITORIAL_GUIDES, GuideArticle } from "@/data/guidesData";
import MangaCard from "@/components/MangaCard";
import CountdownTimer from "@/components/CountdownTimer";
import WeeklyScheduleSection from "@/components/WeeklyScheduleSection";
import AdSenseScript from "@/components/AdSenseScript";
import {
  Calendar,
  Clock,
  Flame,
  Trophy,
  ExternalLink,
  BookOpen,
  ArrowRight,
  Shield,
  Star,
  Layers,
  ChevronRight,
  Crown,
  Sparkles,
  Zap,
  Globe2,
} from "lucide-react";

export const revalidate = 3600; // 1 hour cache

function liveCh(id: number, name: string, fallbackCh: string, slug: string): string {
  const s = getVerifiedSchedule(id, name, "RELEASING", null, slug);
  return String(s.latestChapter || fallbackCh);
}

function buildWeeklySchedule() {
  return [
    {
      day: "Sunday",
      utcTime: "15:00 UTC / 00:00 JST",
      magazine: "Weekly Shonen Jump (Shueisha)",
      platform: "MANGA Plus / Viz Media",
      titles: [
        { name: "One Piece", ch: liveCh(30013, "One Piece", "1202", "one-piece-30013"), slug: "one-piece-30013" },
        { name: "Kagurabachi", ch: liveCh(169355, "Kagurabachi", "143", "kagurabachi-169355"), slug: "kagurabachi-169355" },
        { name: "Akane-banashi", ch: liveCh(144866, "Akane-banashi", "235", "akane-banashi-144866"), slug: "akane-banashi-144866" },
        { name: "Spy x Family", ch: liveCh(108556, "Spy x Family", "144", "spy-x-family-108556"), slug: "spy-x-family-108556" },
      ],
    },
    {
      day: "Monday & Tuesday",
      utcTime: "15:00 UTC / 00:00 JST",
      magazine: "Shonen Jump+ & Naver Webtoon",
      platform: "MANGA Plus / WEBTOON",
      titles: [
        { name: "Dandadan", ch: liveCh(132029, "Dandadan", "254", "dandadan-132029"), slug: "dandadan-132029" },
        { name: "Omniscient Reader", ch: liveCh(119257, "Omniscient Reader", "315", "omniscient-reader-119257"), slug: "omniscient-reader-119257" },
        { name: "Eleceed", ch: liveCh(106929, "Eleceed", "429", "eleceed-106929"), slug: "eleceed-106929" },
        { name: "Infinite Mage", ch: liveCh(159930, "Infinite Mage", "196", "infinite-mage-159930"), slug: "infinite-mage-159930" },
      ],
    },
    {
      day: "Wednesday",
      utcTime: "15:00 UTC / 00:00 JST",
      magazine: "Weekly Shonen Magazine (Kodansha)",
      platform: "K Manga",
      titles: [
        { name: "Blue Lock", ch: liveCh(106130, "Blue Lock", "372", "blue-lock-106130"), slug: "blue-lock-106130" },
        { name: "Shangri-La Frontier", ch: liveCh(122063, "Shangri-La Frontier", "289", "shangri-la-frontier-122063"), slug: "shangri-la-frontier-122063" },
        { name: "Four Knights of the Apocalypse", ch: liveCh(129117, "Four Knights of the Apocalypse", "263", "four-knights-of-the-apocalypse-129117"), slug: "four-knights-of-the-apocalypse-129117" },
      ],
    },
    {
      day: "Thursday",
      utcTime: "15:00 UTC / 00:00 JST",
      magazine: "Weekly Young Jump / Naver Webtoon",
      platform: "MANGA Plus / WEBTOON",
      titles: [
        { name: "Kingdom", ch: liveCh(46765, "Kingdom", "895", "kingdom-46765"), slug: "kingdom-46765" },
        { name: "Choujin X", ch: liveCh(126693, "Choujin X", "79", "choujin-x-126693"), slug: "choujin-x-126693" },
        { name: "Lookism", ch: liveCh(86848, "Lookism", "640", "lookism-86848"), slug: "lookism-86848" },
      ],
    },
    {
      day: "Friday & Monthly",
      utcTime: "15:00 UTC",
      magazine: "Naver Webtoon / V-Jump Monthly",
      platform: "WEBTOON / MANGA Plus",
      titles: [
        { name: "I'm the Max-Level Newbie", ch: liveCh(137280, "I'm the Max-Level Newbie", "264", "im-the-max-level-newbie-137280"), slug: "im-the-max-level-newbie-137280" },
        { name: "Boruto: Two Blue Vortex", ch: liveCh(166442, "Boruto: Two Blue Vortex", "39", "boruto-two-blue-vortex-166442"), slug: "boruto-two-blue-vortex-166442" },
        { name: "The Apothecary Diaries", ch: liveCh(98529, "The Apothecary Diaries", "90", "the-apothecary-diaries-98529"), slug: "the-apothecary-diaries-98529" },
      ],
    },
  ];
}

const ALL_TIME_TOP = [
  { rank: 1, title: "Berserk", score: 9.4, author: "Kentarou Miura", year: 1989, ch: 376, slug: "berserk-30002" },
  { rank: 2, title: "JoJo's Bizarre Adventure: Steel Ball Run", score: 9.3, author: "Hirohiko Araki", year: 2004, ch: 95, slug: "steel-ball-run-31706" },
  { rank: 3, title: "One Piece", score: 9.2, author: "Eiichiro Oda", year: 1997, ch: 1202, slug: "one-piece-30013" },
  { rank: 4, title: "Vagabond", score: 9.2, author: "Takehiko Inoue", year: 1998, ch: 327, slug: "vagabond-30656" },
  { rank: 5, title: "Monster", score: 9.1, author: "Naoki Urasawa", year: 1994, ch: 162, slug: "monster-30001" },
  { rank: 6, title: "Vinland Saga", score: 9.0, author: "Makoto Yukimura", year: 2005, ch: 215, slug: "vinland-saga-30642" },
  { rank: 7, title: "Fullmetal Alchemist", score: 9.0, author: "Hiromu Arakawa", year: 2001, ch: 116, slug: "fullmetal-alchemist-30025" },
  { rank: 8, title: "Grand Blue Dreaming", score: 8.9, author: "Kenji Inoue", year: 2014, ch: 112, slug: "grand-blue-dreaming-87395" },
  { rank: 9, title: "20th Century Boys", score: 8.9, author: "Naoki Urasawa", year: 1999, ch: 249, slug: "20th-century-boys-30003" },
  { rank: 10, title: "Kingdom", score: 8.9, author: "Yasuhisa Hara", year: 2006, ch: 895, slug: "kingdom-46765" },
];

const PUBLISHERS_DIRECTORY = [
  {
    name: "MANGA Plus by Shueisha",
    headquarters: "Tokyo, Japan",
    freePolicy: "First 3 chapters & last 3 chapters permanently free. Complete series free once in app.",
    simulpubDay: "Sundays & Tuesdays 15:00 UTC",
    catalog: "Weekly Shonen Jump, Jump+, Jump SQ (One Piece, Chainsaw Man, Sakamoto Days, Dandadan)",
    url: "https://mangaplus.shueisha.co.jp",
  },
  {
    name: "Viz Media (Shonen Jump)",
    headquarters: "San Francisco, USA",
    freePolicy: "Latest 3 chapters free on web. $2.99/mo digital vault for 15,000+ backlog chapters.",
    simulpubDay: "Sundays & Tuesdays 07:00 PST",
    catalog: "Official English Shonen Jump, Viz Signature, Shojo Beat",
    url: "https://www.viz.com",
  },
  {
    name: "K Manga (Kodansha)",
    headquarters: "Tokyo, Japan / USA",
    freePolicy: "Daily ticket system for free chapters + paid point simulpubs for latest releases.",
    simulpubDay: "Wednesdays 00:00 JST",
    catalog: "Weekly Shonen Magazine, Morning, Afternoon (Blue Lock, Attack on Titan, Vinland Saga)",
    url: "https://kmanga.kodansha.com",
  },
  {
    name: "WEBTOON (Naver)",
    headquarters: "Seoul, South Korea / Los Angeles, USA",
    freePolicy: "Ad-supported weekly free chapters on release + Fast Pass coin system.",
    simulpubDay: "Daily rolling updates at 18:00 EST",
    catalog: "Top South Korean Manhwa (Tower of God, Omniscient Reader, Lore Olympus)",
    url: "https://www.webtoons.com",
  },
];

export default async function HomePage() {
  const [rawPopular, rawTrending] = await Promise.all([
    fetchPopular(1, 36),
    fetchTrending(1, 18),
  ]);

  // Ensure homepage directory cards always link to curated, 400+ word indexable reviews
  const fallbackCurated = getFallbackMangaList().filter((m) =>
    Boolean(findCuratedSeries(m.slug, m.id))
  );
  const seenPopular = new Set<number>();
  const curatedPopular = [...rawPopular, ...fallbackCurated].filter((m) => {
    if (!m?.id || seenPopular.has(m.id)) return false;
    if (!findCuratedSeries(m.slug, m.id)) return false;
    seenPopular.add(m.id);
    return true;
  });
  const popularManga = curatedPopular.slice(0, 18);

  const countdownManga = rawTrending
    .filter(
      (m) =>
        m.nextAiringChapter &&
        m.status === "RELEASING" &&
        Boolean(findCuratedSeries(m.slug, m.id))
    )
    .slice(0, 3);

  const featuredGuide =
    EDITORIAL_GUIDES.find((g) => g.slug === "one-piece-final-saga-reading-guide") ||
    EDITORIAL_GUIDES[0];

  const secondaryGuides: GuideArticle[] = [
    "winter-2027-anime-release-dates-read-manga",
    "official-manga-simulpub-guide-2026",
    "crunchyroll-manga-december-2026-expansion-print-releases",
  ]
    .map((slug) => EDITORIAL_GUIDES.find((g) => g.slug === slug))
    .filter((g): g is GuideArticle => Boolean(g));

  return (
    <div className="space-y-16 pb-20 pt-6">
      <AdSenseScript />
      {/* Hero Editorial Overview (Substantive above-the-fold publication context) */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="rounded-2xl bg-gradient-to-br from-[#13171f] via-[#0f131b] to-[#0c0e12] border border-[#2a3344] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded border border-blue-500/20">
              <span>MangaPulse Editorial &amp; Release Directory</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
              Human-Reviewed Manga Guides, Arc Roadmaps &amp; Legal Simulpub Schedules
            </h1>
            <p className="text-xs sm:text-sm text-[#94a1b5] leading-relaxed">
              MangaPulse pairs verified publisher release calendars with original spoiler-free series reviews, anime-to-manga transition chapters, and complete arc maps across 490+ curated Japanese manga and Korean manhwa titles—with zero piracy or scanned page hosting.
            </p>
          </div>
          <div className="flex flex-wrap lg:flex-col gap-2.5 shrink-0">
            <Link
              href="/guides"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-colors shadow-lg shadow-blue-500/20"
            >
              <BookOpen className="w-4 h-4" />
              <span>Browse {EDITORIAL_GUIDES.length} Editorial Guides</span>
            </Link>
            <Link
              href="/trending"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#1a1f2a] hover:bg-[#232a39] text-white font-semibold text-xs border border-[#2a3344] transition-colors"
            >
              <span>Explore Reviewed Directory</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 1: Active Imminent Chapter Countdowns */}
      {countdownManga.length > 0 && (
        <section id="countdowns" className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between pb-3 mb-6 border-b border-[#1e2430]">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-400" />
              <h2 className="text-base font-bold text-white uppercase tracking-wider text-xs">
                Active Simulpub Chapter Countdowns
              </h2>
            </div>
            <span className="text-[11px] font-mono text-[#5e6b82]">
              Synced to Japanese Midnight JST Drop Times
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {countdownManga.map((manga) => (
              <div
                key={manga.id}
                className="surface-card rounded-xl p-5 border border-[#2a3344] hover:border-[#3d4960] transition-colors flex flex-col justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-16 relative rounded bg-[#0c0e12] overflow-hidden flex-shrink-0 border border-[#1e2430]">
                    <img
                      src={manga.coverImage.medium || manga.coverImage.large || "/placeholder-cover.png"}
                      alt={manga.displayTitle}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <Link
                      href={`/manga/${manga.slug}`}
                      className="font-bold text-sm text-white hover:text-blue-400 transition-colors line-clamp-1"
                    >
                      {manga.displayTitle}
                    </Link>
                    <div className="text-[11px] text-[#94a1b5] mt-0.5">
                      {manga.genres[0]} • {manga.countryOfOrigin === "KR" ? "Manhwa" : "Manga"}
                    </div>
                    <Link
                      href={`/release-date/${manga.slug}`}
                      aria-label={`View release countdown and full schedule for ${manga.displayTitle}`}
                      className="inline-flex items-center gap-1 text-[11px] font-mono text-blue-400 hover:underline mt-1 py-1 min-h-[28px]"
                    >
                      <span>Full Schedule Page</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>

                {manga.nextAiringChapter && (
                  <CountdownTimer
                    targetTimestamp={manga.nextAiringChapter.airingAt}
                    chapterNumber={manga.nextAiringChapter.episodeOrChapter}
                  />
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Section 1.5: Featured Editorial Reading Guide (Hero Showcase) */}
      {featuredGuide && (
        <section id="featured-guide" className="max-w-7xl mx-auto px-4 lg:px-8 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[#1e2430] gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0">
                <BookOpen className="w-4 h-4 text-blue-400" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-bold text-white uppercase tracking-wider text-xs">
                    Featured Reading Guide
                  </h2>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20">
                    EDITORIAL
                  </span>
                </div>
                <p className="text-xs text-[#94a1b5] mt-0.5 hidden sm:block">
                  In-depth series roadmaps, anime-to-manga bridges, and complete arc chronologies
                </p>
              </div>
            </div>
            <Link
              href="/guides"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors whitespace-nowrap self-start sm:self-auto"
            >
              <span>Explore All {EDITORIAL_GUIDES.length} Editorial Guides</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="relative rounded-2xl overflow-hidden bg-[#13171f] border border-[#2a3344] p-6 sm:p-8 shadow-xl group">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-blue-500/20 text-blue-400 border border-blue-500/30 uppercase">
                    Featured Guide
                  </span>
                  <span className="text-xs font-mono text-[#94a1b5]">
                    {featuredGuide.category}
                  </span>
                  <span className="text-[#5e6b82]">•</span>
                  <span className="text-xs text-[#94a1b5] flex items-center gap-1">
                    <Clock className="w-3 h-3 text-blue-400" />
                    {featuredGuide.readTime}
                  </span>
                </div>

                <Link href={`/guides/${featuredGuide.slug}`} className="block group-hover:text-blue-400 transition-colors">
                  <h3 className="text-xl sm:text-3xl font-black text-white leading-tight">
                    {featuredGuide.title}
                  </h3>
                </Link>

                <p className="text-xs sm:text-sm text-[#94a1b5] leading-relaxed line-clamp-3">
                  {featuredGuide.summary}
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-2">
                  {featuredGuide.tags.slice(0, 6).map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#0c0e12] border border-[#1e2430] text-[#94a1b5]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="pt-2">
                  <Link
                    href={`/guides/${featuredGuide.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-colors shadow-lg shadow-blue-500/20"
                  >
                    <span>Read Complete Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 relative aspect-[16/9] min-h-[220px] rounded-xl overflow-hidden border border-[#2a3344] bg-[#0c0e12]">
                <img
                  src={featuredGuide.coverImage}
                  alt={featuredGuide.title}
                  loading="eager"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>

          {secondaryGuides.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              {secondaryGuides.map((guide) => (
                <article
                  key={guide.slug}
                  className="surface-card rounded-xl border border-[#2a3344] hover:border-blue-500/40 p-4 flex flex-col justify-between gap-3 transition-colors group"
                >
                  <div className="space-y-2.5">
                    <div className="relative aspect-[16/9] rounded-lg overflow-hidden bg-[#0c0e12] border border-[#1e2430]">
                      <img
                        src={guide.coverImage}
                        alt={guide.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="flex items-center gap-2 text-[10px] font-mono text-[#94a1b5]">
                      <span className="text-blue-400 font-bold uppercase">{guide.category}</span>
                      <span>•</span>
                      <span>{guide.readTime}</span>
                    </div>
                    <Link href={`/guides/${guide.slug}`} className="block">
                      <h4 className="font-bold text-sm text-white group-hover:text-blue-400 transition-colors line-clamp-2 leading-snug">
                        {guide.title}
                      </h4>
                    </Link>
                    <p className="text-xs text-[#94a1b5] line-clamp-2 leading-relaxed">
                      {guide.summary}
                    </p>
                  </div>
                  <Link
                    href={`/guides/${guide.slug}`}
                    className="text-xs font-semibold text-blue-400 hover:text-blue-300 inline-flex items-center gap-1 pt-2 border-t border-[#1e2430]"
                  >
                    <span>Read Editorial Guide</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </article>
              ))}
            </div>
          )}

          {/* Editorial Mission & Methodology Overview */}
          <div className="p-5 sm:p-6 rounded-xl bg-[#0e121a] border border-[#1e2430] grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm text-[#94a1b5] leading-relaxed">
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-white">
                How MangaPulse Verifies Official Simulpub Schedules
              </h3>
              <p>
                Every weekly, bi-weekly, and monthly countdown tracked on MangaPulse is cross-checked directly against Japanese and Korean magazine publication calendars—including Shueisha&apos;s Weekly Shonen Jump and Shonen Jump+, Kodansha&apos;s Weekly Shonen Magazine, and Naver WEBTOON. Instead of relying on rumor timelines or unauthorized scanlation drops, our editors align timers to official 15:00 UTC (00:00 JST) worldwide simulpub windows.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-white">
                Human-Curated Reading Orders &amp; Legal Discovery
              </h3>
              <p>
                MangaPulse is an independent editorial hub and reading tracker built with a strict zero-piracy policy: we never host, rip, or mirror copyrighted comic pages. Our staff publishes in-depth arc breakdowns, anime-to-manga transition chapters, and licensing explainers so readers can catch up legally across MANGA Plus, Viz Media, K Manga, and authorized digital bookstores while directly supporting creators.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Section 2: Popular & Trending Series (Dense Grid) */}
      <section id="trending" className="max-w-7xl mx-auto px-4 lg:px-8 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#1e2430]">
          <div className="flex items-center gap-2">
            <Flame className="w-4 h-4 text-amber-400" />
            <h2 className="text-base font-bold text-white uppercase tracking-wider text-xs">
              Trending & Most Tracked Series
            </h2>
          </div>
          <span className="text-[11px] font-mono text-[#5e6b82]">
            Updated Daily via AniList
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
          {popularManga.map((manga) => (
            <MangaCard key={manga.id} manga={manga} />
          ))}
        </div>
      </section>

      {/* Section 3: Complete Weekly Release Schedule Calendar */}
      <WeeklyScheduleSection schedule={buildWeeklySchedule()} />

      {/* Section 4: All-Time Top 10 Ranked Table */}
      <section id="top-rated" className="max-w-7xl mx-auto px-4 lg:px-8 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#1e2430]">
          <div className="flex items-center gap-2">
            <Trophy className="w-4 h-4 text-amber-400" />
            <h2 className="text-base font-bold text-white uppercase tracking-wider text-xs">
              Highest Rated Manga of All Time
            </h2>
          </div>
          <span className="text-[11px] font-mono text-[#5e6b82]">
            Global Aggregate Ratings
          </span>
        </div>

        <div className="surface-card rounded-xl border border-[#2a3344] overflow-hidden">
          <div className="overflow-x-auto no-scrollbar">
            <table className="w-full text-left text-xs min-w-[340px] sm:min-w-[480px]">
              <thead className="bg-[#0c0e12] border-b border-[#1e2430] text-[#94a1b5] font-mono uppercase text-[10px]">
                <tr>
                  <th className="py-3 px-2 sm:px-4 w-8 sm:w-12 text-center whitespace-nowrap">#</th>
                  <th className="py-3 px-2 sm:px-4">Title &amp; Author</th>
                  <th className="py-3 px-2 sm:px-4 w-16 sm:w-24 whitespace-nowrap">Score</th>
                  <th className="py-3 px-4 w-20 hidden md:table-cell whitespace-nowrap">Year</th>
                  <th className="py-3 px-4 w-24 hidden lg:table-cell whitespace-nowrap">Length</th>
                  <th className="py-3 px-2 sm:px-4 w-24 sm:w-28 text-right whitespace-nowrap pr-3 sm:pr-4">Official Links</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1e2430]">
                {ALL_TIME_TOP.map((entry) => (
                  <tr key={entry.rank} className="hover:bg-[#1a1f2a] transition-colors">
                    <td className="py-3 px-2 sm:px-4 font-mono font-bold text-center text-[#94a1b5]">
                      {entry.rank}
                    </td>
                    <td className="py-3 px-2 sm:px-4 min-w-[120px]">
                      <Link
                        href={`/manga/${entry.slug}`}
                        className="font-bold text-white hover:text-blue-400 transition-colors line-clamp-1"
                      >
                        {entry.title}
                      </Link>
                      <div className="text-[11px] text-[#5e6b82] md:hidden truncate">
                        {entry.author} • {entry.year} • {entry.ch} Ch
                      </div>
                      <div className="text-[11px] text-[#5e6b82] hidden md:block">
                        {entry.author}
                      </div>
                    </td>
                    <td className="py-3 px-2 sm:px-4 font-mono font-bold text-amber-500 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        {entry.score}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-mono text-[#94a1b5] hidden md:table-cell whitespace-nowrap">
                      {entry.year}
                    </td>
                    <td className="py-3 px-4 font-mono text-[#94a1b5] hidden lg:table-cell whitespace-nowrap">
                      {entry.ch} Chapters
                    </td>
                    <td className="py-3 px-2 sm:px-4 text-right whitespace-nowrap pr-3 sm:pr-4">
                      <Link
                        href={`/manga/${entry.slug}`}
                        aria-label={`Official reading directory and links for ${entry.title}`}
                        className="text-xs font-semibold text-blue-400 hover:underline py-1.5 inline-flex items-center whitespace-nowrap min-h-[32px]"
                      >
                        Directory →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 5: Official Publishers & Licensing Hub Directory */}
      <section id="publishers" className="max-w-7xl mx-auto px-4 lg:px-8 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#1e2430]">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-emerald-400" />
            <h2 className="text-base font-bold text-white uppercase tracking-wider text-xs">
              Official Manga Publishers & Licensing Guide
            </h2>
          </div>
          <span className="text-[11px] font-mono text-[#5e6b82]">
            Where to Legally Read Official English Releases
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PUBLISHERS_DIRECTORY.map((pub) => (
            <div key={pub.name} className="surface-card rounded-xl p-5 border border-[#2a3344] space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-bold text-sm text-white">{pub.name}</h3>
                  <span className="text-[10px] font-mono text-[#94a1b5] px-1.5 py-0.5 rounded bg-[#0c0e12] border border-[#1e2430]">
                    {pub.headquarters}
                  </span>
                </div>

                <div className="text-xs text-[#94a1b5] leading-relaxed">
                  <span className="text-white font-medium">Free Access Policy: </span>
                  {pub.freePolicy}
                </div>

                <div className="text-xs text-[#94a1b5]">
                  <span className="text-white font-medium">Simulpub Cadence: </span>
                  {pub.simulpubDay}
                </div>

                <div className="text-[11px] text-[#5e6b82] leading-tight">
                  <span className="text-[#94a1b5] font-medium">Key Series: </span>
                  {pub.catalog}
                </div>
              </div>

              <div className="pt-2 border-t border-[#1e2430]">
                <a
                  href={pub.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors"
                >
                  <span>Visit Official Platform</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Community Supporter Program ── */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-b from-[#13171f] via-[#10141b] to-[#0c0e12] border border-[#2a3344] relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-[#1e2430] mb-6 relative z-10">
            <div>
              <div className="flex items-center gap-2">
                <Crown className="w-5 h-5 text-amber-400" />
                <h2 className="text-lg font-bold text-white tracking-tight">
                  MangaPulse Community Supporter Program
                </h2>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  INDEPENDENT INDEX
                </span>
              </div>
              <p className="text-xs text-[#94a1b5] mt-1">
                Help keep MangaPulse 100% free, fast, and dedicated to official legal simulpub indexing without intrusive ad spam.
              </p>
            </div>

            <Link
              href="/donate"
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold hover:scale-105 transition-transform flex items-center gap-1.5 whitespace-nowrap shadow-lg shadow-blue-500/20"
            >
              <Sparkles className="w-3.5 h-3.5 fill-white" />
              <span>Explore Supporter Perks</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative z-10">
            <div className="p-4 rounded-xl bg-[#0c0e12]/60 border border-[#1e2430] space-y-2">
              <div className="flex items-center gap-2 text-white font-bold text-xs">
                <Zap className="w-4 h-4 text-blue-400" />
                <span>Zero Invasive Pop-ups</span>
              </div>
              <p className="text-[11px] text-[#94a1b5] leading-relaxed">
                Community contributions help cover high-speed server infrastructure, keeping the reader experience clean, fast, and lightweight.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#0c0e12]/60 border border-[#1e2430] space-y-2">
              <div className="flex items-center gap-2 text-white font-bold text-xs">
                <Globe2 className="w-4 h-4 text-emerald-400" />
                <span>Direct Publisher Links</span>
              </div>
              <p className="text-[11px] text-[#94a1b5] leading-relaxed">
                Every release schedule is manually verified against Shueisha, Kodansha, Viz, and official global distributors.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#0c0e12]/60 border border-[#1e2430] space-y-2">
              <div className="flex items-center gap-2 text-white font-bold text-xs">
                <Crown className="w-4 h-4 text-amber-400" />
                <span>Custom Supporter Perks</span>
              </div>
              <p className="text-[11px] text-[#94a1b5] leading-relaxed">
                Unlock exclusive profile customization, supporter badges, and priority countdown notifications on Discord and Web.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
