"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BookOpen, BarChart2, MessageSquare, Star, Clock, Compass, Sparkles, Layers, Pencil, Check, X, ListOrdered, History } from "lucide-react";
import CountdownTimer from "@/components/CountdownTimer";
import OfficialActions from "@/components/OfficialActions";
import MangaNote from "@/components/MangaNote";
import ChapterTracker from "@/components/ChapterTracker";
import MangaStats from "@/components/MangaStats";
import MangaReviews from "@/components/MangaReviews";
import MangaCard from "@/components/MangaCard";
import { MangaItem } from "@/types/manga";
import type { SeriesFaqItem } from "@/lib/seo";
import { generateEditorialSeriesDescription } from "@/lib/seriesDescriptionGenerator";
import { getGuideForManga } from "@/lib/guideMapping";

interface MangaDetailTabsProps {
  manga: MangaItem;
  coverUrl: string;
  recommendations: MangaItem[];
  hasCommunityDescription?: boolean;
  seriesFaqs?: SeriesFaqItem[];
}

export default function MangaDetailTabs({
  manga,
  coverUrl,
  recommendations,
  hasCommunityDescription = false,
  seriesFaqs = [],
}: MangaDetailTabsProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "stats" | "reviews">("overview");
  const editorial = generateEditorialSeriesDescription(manga, {
    communityDescription: hasCommunityDescription ? manga.description : null,
  });
  const matchedGuide = getGuideForManga(manga.slug, manga.id);

  // Community description suggestion state
  const [isEditingDesc, setIsEditingDesc] = useState(false);
  const [proposedDesc, setProposedDesc] = useState(editorial.synopsis);
  const [submitterName, setSubmitterName] = useState("");
  const [editReason, setEditReason] = useState("");
  const [submittingDesc, setSubmittingDesc] = useState(false);
  const [descFeedback, setDescFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleOpenDescEditor = () => {
    setProposedDesc(editorial.synopsis);
    setDescFeedback(null);
    setIsEditingDesc(true);
  };

  const handleSubmitDescriptionEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingDesc(true);
    setDescFeedback(null);
    try {
      const res = await fetch("/api/description-submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mangaSlug: manga.slug,
          mangaId: manga.id,
          mangaTitle: manga.displayTitle,
          proposedDescription: proposedDesc,
          currentDescription: editorial.synopsis,
          submittedByName: submitterName,
          editReason,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to submit description edit.");
      setIsEditingDesc(false);
      setEditReason("");
      setDescFeedback({
        type: "success",
        text: "Thanks! Your suggested description has been sent to admins for review.",
      });
    } catch (err: any) {
      setDescFeedback({
        type: "error",
        text: err.message || "Could not submit your description edit.",
      });
    } finally {
      setSubmittingDesc(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Tab Navigation Bar */}
      <div className="flex items-center gap-2 border-b border-[#1e2430] pb-2">
        <button
          type="button"
          onClick={() => setActiveTab("overview")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-colors ${
            activeTab === "overview"
              ? "bg-[#1a1f2a] text-blue-400 border border-[#2a3344] shadow-sm"
              : "text-[#94a1b5] hover:text-white hover:bg-[#13171f]"
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Overview</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("stats")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-colors ${
            activeTab === "stats"
              ? "bg-[#1a1f2a] text-blue-400 border border-[#2a3344] shadow-sm"
              : "text-[#94a1b5] hover:text-white hover:bg-[#13171f]"
          }`}
        >
          <BarChart2 className="w-4 h-4" />
          <span>Stats</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("reviews")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-colors ${
            activeTab === "reviews"
              ? "bg-[#1a1f2a] text-blue-400 border border-[#2a3344] shadow-sm"
              : "text-[#94a1b5] hover:text-white hover:bg-[#13171f]"
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          <span>Reviews</span>
        </button>
      </div>

      {/* Tab Content 1: Overview */}
      {activeTab === "overview" && (
        <div className="space-y-6 animate-in fade-in duration-150">
          {/* Countdown Box / Series Status */}
          {manga.status !== "FINISHED" && manga.nextAiringChapter ? (
            <div className="space-y-2">
              <CountdownTimer
                targetTimestamp={manga.nextAiringChapter.airingAt}
                chapterNumber={manga.nextAiringChapter.episodeOrChapter}
              />
              <div className="flex justify-end">
                <Link
                  href={`/release-date/${manga.slug}`}
                  className="text-xs font-mono text-blue-400 hover:underline flex items-center gap-1"
                >
                  <span>Dedicated Worldwide Release Schedule & Timezone Converter →</span>
                </Link>
              </div>
            </div>
          ) : manga.status === "FINISHED" ? (
            <div className="surface-card rounded-xl p-4 border border-[#2a3344] bg-[#0c0e12] flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center font-bold flex-shrink-0">
                ✓
              </div>
              <div>
                <div className="font-bold text-xs text-white uppercase font-mono">
                  Series Completed • All Chapters Released
                </div>
                <div className="text-xs text-[#94a1b5] mt-0.5">
                  This series has concluded its official serialization. All {manga.chapters ? `${manga.chapters} ` : ""}chapters are available on verified licensed platforms below.
                </div>
              </div>
            </div>
          ) : manga.status === "HIATUS" ? (
            <div className="surface-card rounded-xl p-4 border border-[#2a3344] bg-[#0c0e12] flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center justify-center font-bold flex-shrink-0">
                ⏸
              </div>
              <div>
                <div className="font-bold text-xs text-white uppercase font-mono">
                  Official Publication Hiatus
                </div>
                <div className="text-xs text-[#94a1b5] mt-0.5">
                  This series is currently on an official publication hiatus. Verified chapters up to Chapter {manga.chapters || "latest"} are available on official platforms below.
                </div>
              </div>
            </div>
          ) : null}

          {/* Editorial Reading Guide Cross-Link */}
          {matchedGuide && (
            <Link
              href={`/guides/${matchedGuide.slug}`}
              className="p-4 rounded-xl bg-gradient-to-r from-blue-950/40 via-[#13171f] to-[#10141d] border border-blue-500/30 hover:border-blue-400 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 group shadow-md"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-blue-400 bg-blue-500/10 px-1.5 py-0.5 rounded border border-blue-500/20">
                      Editorial Guide
                    </span>
                    <span className="text-[11px] text-[#5e6b82] font-mono">
                      {matchedGuide.readTime}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-white group-hover:text-blue-300 transition-colors mt-0.5 line-clamp-1">
                    {matchedGuide.title}
                  </h3>
                </div>
              </div>
              <div className="inline-flex items-center gap-1 text-xs font-bold text-blue-400 group-hover:text-blue-300 transition-colors shrink-0">
                <span>Read Full Guide</span>
                <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
              </div>
            </Link>
          )}

          {/* Official Actions */}
          <OfficialActions links={manga.officialLinks} mangaTitle={manga.displayTitle} />

          {/* Editorial Series Overview or Verified Story Premise */}
          <div className="surface-card rounded-xl p-5 border border-[#2a3344] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#1e2430]">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-blue-400" />
                <h2 className="font-bold text-white text-sm">
                  {editorial.isBespoke ? "Staff Editorial Review & Overview" : "Story Synopsis & Series Overview"}
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleOpenDescEditor}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-medium text-[#94a1b5] hover:text-white bg-[#0c0e12] hover:bg-[#1a1f2a] border border-[#2a3344] transition-colors cursor-pointer"
                >
                  <Pencil className="w-3 h-3" />
                  <span>Edit Description</span>
                </button>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                  hasCommunityDescription
                    ? "text-cyan-300 bg-cyan-500/10 border-cyan-500/20"
                    : editorial.isBespoke
                    ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/20"
                    : "text-blue-400 bg-blue-500/10 border-blue-500/20"
                }`}>
                  {hasCommunityDescription
                    ? "Community Edited"
                    : editorial.isBespoke
                    ? "Editorial Review"
                    : "Verified Synopsis"}
                </span>
              </div>
            </div>

            {/* Author / Credits Meta Strip for Curated Editorial Reviews */}
            {editorial.isBespoke && editorial.authorName && (
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#5e6b82]">
                <span>
                  Reviewed by <strong className="text-[#cbd5e1]">{editorial.authorName}</strong>
                  {editorial.creators ? ` • By ${editorial.creators}` : ""}
                </span>
                {editorial.publication && (
                  <span className="text-[#94a1b5]">{editorial.publication}</span>
                )}
              </div>
            )}

            {/* Clean Story Premise */}
            {descFeedback && (
              <div
                className={`p-3 rounded-lg border text-xs flex items-center justify-between gap-2 ${
                  descFeedback.type === "success"
                    ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                    : "bg-red-500/10 border-red-500/30 text-red-300"
                }`}
              >
                <span>{descFeedback.text}</span>
                <button
                  type="button"
                  onClick={() => setDescFeedback(null)}
                  className="text-current opacity-70 hover:opacity-100 cursor-pointer"
                  aria-label="Dismiss message"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {isEditingDesc ? (
              <form
                onSubmit={handleSubmitDescriptionEdit}
                className="p-4 rounded-xl bg-[#0c0e12] border border-blue-500/30 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">
                    Suggest a Better Description for {manga.displayTitle}
                  </span>
                  <span className="text-[11px] font-mono text-[#5e6b82]">
                    {proposedDesc.trim().length} / 2500 chars
                  </span>
                </div>

                <textarea
                  value={proposedDesc}
                  onChange={(e) => setProposedDesc(e.target.value)}
                  rows={5}
                  minLength={40}
                  maxLength={2500}
                  required
                  placeholder="Write an accurate, spoiler-free story description (40–2,500 characters)..."
                  className="w-full p-3 rounded-lg bg-[#13171f] border border-[#2a3344] text-xs sm:text-sm text-white placeholder-[#5e6b82] focus:outline-none focus:border-blue-500"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={submitterName}
                    onChange={(e) => setSubmitterName(e.target.value)}
                    maxLength={60}
                    placeholder="Your Name (optional, e.g. Alex)"
                    className="px-3 py-2 rounded-lg bg-[#13171f] border border-[#2a3344] text-xs text-white placeholder-[#5e6b82] focus:outline-none focus:border-blue-500"
                  />
                  <input
                    type="text"
                    value={editReason}
                    onChange={(e) => setEditReason(e.target.value)}
                    maxLength={300}
                    placeholder="Why this change? (optional, e.g. fixed summary)"
                    className="px-3 py-2 rounded-lg bg-[#13171f] border border-[#2a3344] text-xs text-white placeholder-[#5e6b82] focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <span className="text-[11px] text-[#5e6b82]">
                    Reviewed by an admin before appearing live.
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsEditingDesc(false)}
                      disabled={submittingDesc}
                      className="px-3 py-1.5 rounded-lg bg-[#13171f] hover:bg-[#1a1f2a] text-[#94a1b5] border border-[#2a3344] text-xs font-semibold cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={submittingDesc || proposedDesc.trim().length < 40}
                      className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>{submittingDesc ? "Submitting..." : "Submit for Review"}</span>
                    </button>
                  </div>
                </div>
              </form>
            ) : editorial.synopsis ? (
              <div className={`space-y-1.5 ${editorial.isBespoke ? "pt-3 border-t border-[#1e2430]" : ""}`}>
                <h3 className="font-bold text-xs uppercase font-mono tracking-wider text-[#94a1b5]">
                  Spoiler-Free Premise
                </h3>
                <p className="text-xs sm:text-sm text-[#cbd5e1] leading-relaxed whitespace-pre-line">
                  {editorial.synopsis}
                </p>
              </div>
            ) : !editorial.isBespoke ? (
              <div className="p-3 rounded-lg bg-[#0c0e12] border border-[#1e2430] text-xs text-[#94a1b5]">
                This title uses factual directory metadata only and does not copy third-party blurbs. Know this series well? Click{" "}
                <button
                  type="button"
                  onClick={handleOpenDescEditor}
                  className="text-blue-400 hover:underline font-medium cursor-pointer"
                >
                  Edit Description
                </button>{" "}
                to submit an original summary for admin review.
              </div>
            ) : null}

            {/* Curated Editorial Critique & Author Personal Take */}
            {editorial.isBespoke && editorial.editorialAnalysis && (
              <div className="space-y-2.5 pt-3 border-t border-[#1e2430] text-xs sm:text-sm leading-relaxed">
                <h3 className="font-bold text-xs uppercase font-mono tracking-wider text-emerald-400">
                  Editorial Review &amp; Reader Take
                </h3>
                <p className="text-[#94a1b5] leading-relaxed whitespace-pre-line">
                  {editorial.editorialAnalysis}
                </p>
                {editorial.personalNote && (
                  <p className="p-3 rounded-lg bg-[#0c0e12] border border-emerald-500/20 text-xs text-[#cbd5e1] leading-relaxed whitespace-pre-line">
                    {editorial.personalNote}
                  </p>
                )}
              </div>
            )}

            {/* Story Arc / Volume Map */}
            {editorial.arcs && editorial.arcs.length > 0 && (
              <div className="space-y-2.5 pt-3 border-t border-[#1e2430]">
                <h3 className="font-bold text-xs uppercase font-mono tracking-wider text-[#94a1b5] flex items-center gap-1.5">
                  <ListOrdered className="w-3.5 h-3.5 text-blue-400" />
                  <span>Story Arc &amp; Chapter Map</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {editorial.arcs.map((arc, idx) => (
                    <div key={idx} className="p-2.5 rounded-lg bg-[#0c0e12] border border-[#1e2430] space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-white">{arc.name}</span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20 shrink-0">
                          {arc.chapters}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#94a1b5] leading-snug">{arc.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Start Here & Status/Hiatus History Callouts */}
            {editorial.isBespoke ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-3 border-t border-[#1e2430] text-xs">
                {editorial.startHere && (
                  <div className="p-3 rounded-lg bg-[#0c0e12] border border-[#1e2430]">
                    <div className="font-bold text-white mb-1 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      <span>Where to Start &amp; Anime Cutoff</span>
                    </div>
                    <div className="text-[#94a1b5] leading-relaxed text-[11px]">
                      {editorial.startHere}
                    </div>
                  </div>
                )}
                {editorial.statusHistory && (
                  <div className="p-3 rounded-lg bg-[#0c0e12] border border-[#1e2430]">
                    <div className="font-bold text-white mb-1 flex items-center gap-1.5">
                      <History className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Serialization Status &amp; Hiatus History</span>
                    </div>
                    <div className="text-[#94a1b5] leading-relaxed text-[11px]">
                      {editorial.statusHistory}
                    </div>
                  </div>
                )}
              </div>
            ) : null}

            {/* Official Simulpub & If You Like Links */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-3 border-t border-[#1e2430] text-xs">
              <div className="p-3 rounded-lg bg-[#0c0e12] border border-[#1e2430]">
                <div className="font-bold text-white mb-1 flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-blue-400" />
                  <span>Official Simulpub &amp; Licensing</span>
                </div>
                <div className="text-[#94a1b5] leading-relaxed text-[11px]">
                  {editorial.simulpubGuide}
                </div>
              </div>
              {editorial.ifYouLike && editorial.ifYouLike.length > 0 && (
                <div className="p-3 rounded-lg bg-[#0c0e12] border border-[#1e2430]">
                  <div className="font-bold text-white mb-1.5 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                    <span>If You Like This &amp; Related Guides</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {editorial.ifYouLike.map((rec, idx) => (
                      <Link
                        key={idx}
                        href={rec.slug}
                        className="px-2 py-1 rounded bg-[#13171f] hover:bg-[#1a1f2a] border border-[#2a3344] hover:border-blue-500/40 text-[11px] text-blue-400 hover:text-blue-300 transition-colors"
                      >
                        {rec.title} &rarr;
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Key Series Specifications Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-3 border-t border-[#1e2430]">
              {editorial.highlights.map((h, i) => (
                <div key={i} className="p-2.5 rounded bg-[#0c0e12] border border-[#1e2430] text-[11px]">
                  <div className="text-[#5e6b82] font-mono text-[10px] uppercase">{h.label}</div>
                  <div className="text-white font-semibold mt-0.5 truncate">{h.value}</div>
                </div>
              ))}
            </div>

            {/* Visible AEO Reader FAQ (1-to-1 match with FAQPage JSON-LD) */}
            {seriesFaqs.length > 0 && (
              <div className="space-y-2.5 pt-3 border-t border-[#1e2430]">
                <h3 className="font-bold text-xs uppercase font-mono tracking-wider text-blue-400">
                  Quick Answers &amp; Series FAQ
                </h3>
                <div className="space-y-2">
                  {seriesFaqs.map((faq, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-lg bg-[#0c0e12] border border-[#1e2430] space-y-1 text-xs"
                    >
                      <h4 className="font-bold text-white">{faq.question}</h4>
                      <p className="text-[#94a1b5] leading-relaxed">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Personal Note Feature */}
          <MangaNote mangaId={manga.id} mangaTitle={manga.displayTitle} />

          {/* Interactive Chapter Tracker with Mark All Below */}
          <ChapterTracker
            mangaId={manga.id}
            mangaTitle={manga.displayTitle}
            totalChapters={manga.chapters}
            latestChapter={manga.nextAiringChapter?.episodeOrChapter}
          />

          {/* Cadence & Simulpub Policies breakdown (Dynamic per publisher/country) */}
          {(() => {
            const isKorean = manga.countryOfOrigin === "KR";
            const isChinese = manga.countryOfOrigin === "CN";
            const legalAccess = editorial.highlights.find((h) => h.label === "Legal Access")?.value || "";
            const isShueisha =
              !isKorean &&
              !isChinese &&
              ((manga.officialLinks || []).some(
                (l) => l.name.toLowerCase().includes("manga plus") || l.name.toLowerCase().includes("shueisha")
              ) ||
                legalAccess.includes("MANGA Plus"));
            const isKodansha =
              !isKorean &&
              !isChinese &&
              ((manga.officialLinks || []).some((l) => l.name.toLowerCase().includes("kodansha")) ||
                legalAccess.toLowerCase().includes("kodansha"));

            return (
              <div className="surface-card rounded-xl p-5 border border-[#2a3344] space-y-3">
                <h3 className="font-bold text-white text-sm">
                  {isKorean
                    ? "Official Webtoon Digital Release & Cadence"
                    : isChinese
                    ? "Official Manhua Digital Release & Retailers"
                    : isShueisha
                    ? "Official Shueisha Simulpub & Cadence"
                    : "Official Publishing & Release Cadence"}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-[#0c0e12] border border-[#1e2430] rounded-lg">
                    <div className="font-bold text-white mb-0.5">
                      {isKorean || isChinese ? "Digital Episode Drop Timing" : "Simultaneous Release Time"}
                    </div>
                    <div className="text-[#94a1b5]">
                      {isKorean
                        ? "New episodes are published digitally in accordance with South Korean studio schedules (e.g., Naver Webtoon / KakaoPage) with simultaneous or fast-track authorized English releases."
                        : isChinese
                        ? "Chapters originate on licensed Chinese digital comic portals and release internationally via official English platforms like Webnovel and Tapas."
                        : isShueisha
                        ? "Chapters are translated and released simultaneously worldwide with the Japanese magazine drop at 00:00 JST / 15:00 UTC."
                        : "Official digital chapters and tankōbon volumes are released in coordination with Japanese serializations via licensed publishing storefronts."}
                    </div>
                  </div>
                  <div className="p-3 bg-[#0c0e12] border border-[#1e2430] rounded-lg">
                    <div className="font-bold text-white mb-0.5">
                      {isKorean || isChinese ? "Where to Read Legally" : "Where to Read & Purchase"}
                    </div>
                    <div className="text-[#94a1b5]">
                      {isKorean
                        ? "Official English digital releases are licensed on authorized platforms including LINE Webtoon, Tapas, and Tappytoon. Authorized mobile apps often support daily free reading passes."
                        : isChinese
                        ? "Authorized English manhua releases are hosted on digital portals such as Webnovel and Tapas alongside collected editions on Amazon Kindle."
                        : isShueisha
                        ? "MANGA Plus by Shueisha and Viz Media provide the latest chapters legally on web and mobile."
                        : isKodansha
                        ? "Available through authorized Kodansha portals including K Manga, BookWalker, and digital volume storefronts like Amazon Kindle."
                        : "Available through authorized licensed publishers and digital volume storefronts such as Amazon Kindle."}
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Readers Also Track (6 recommendations) inside Overview */}
          {recommendations.length > 0 && (
            <div className="space-y-4 pt-4 border-t border-[#1e2430]">
              <div className="flex items-center justify-between pb-2 border-b border-[#1e2430]">
                <div>
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                    Readers Also Track ({Math.min(6, recommendations.length)} Recommendations)
                  </h3>
                  <p className="text-[11px] text-[#94a1b5] mt-0.5">
                    Licensed series with overlapping demographic and themes
                  </p>
                </div>
                <span className="text-[11px] font-mono text-[#94a1b5]">
                  Verified Recommendation Index
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
                {recommendations.slice(0, 6).map((rec) => (
                  <MangaCard key={rec.id} manga={rec} showCountdown={false} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab Content 2: Stats */}
      {activeTab === "stats" && (
        <div className="animate-in fade-in duration-150">
          <MangaStats manga={manga} />
        </div>
      )}

      {/* Tab Content 3: Reviews */}
      {activeTab === "reviews" && (
        <div className="animate-in fade-in duration-150">
          <MangaReviews
            mangaId={manga.id}
            mangaTitle={manga.displayTitle}
            mangaSlug={manga.slug}
            mangaCover={coverUrl}
            averageScore={manga.averageScore}
          />
        </div>
      )}
    </div>
  );
}
