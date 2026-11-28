"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { GuideArticle } from "@/data/guidesData";
import { Clock, Search, X, Sparkles, ArrowRight, BookOpen } from "lucide-react";

interface GuidesExplorerProps {
  guides: GuideArticle[];
}

const TABS = [
  { id: "all", label: "All Guides" },
  { id: "reading", label: "Reading Orders & Arcs" },
  { id: "platforms", label: "Legal Platforms & Simulpubs" },
  { id: "industry", label: "Industry & Market Analysis" },
] as const;

export default function GuidesExplorer({ guides }: GuidesExplorerProps) {
  const [selectedTab, setSelectedTab] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredGuides = useMemo(() => {
    return guides.filter((guide) => {
      // Category filter
      if (selectedTab === "reading") {
        if (!guide.category.toLowerCase().includes("reading")) return false;
      } else if (selectedTab === "platforms") {
        const cat = guide.category.toLowerCase();
        if (!cat.includes("platform") && !guide.title.toLowerCase().includes("simulpub") && !guide.slug.includes("manhwa")) {
          return false;
        }
      } else if (selectedTab === "industry") {
        const cat = guide.category.toLowerCase();
        if (!cat.includes("analysis") && !cat.includes("industry")) return false;
      }

      // Search filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const inTitle = guide.title.toLowerCase().includes(q);
        const inSummary = guide.summary.toLowerCase().includes(q);
        const inTags = guide.tags.some((t) => t.toLowerCase().includes(q));
        if (!inTitle && !inSummary && !inTags) return false;
      }

      return true;
    });
  }, [guides, selectedTab, searchQuery]);

  return (
    <div className="space-y-8">
      {/* Search and Filter Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#1e2430]">
        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {TABS.map((tab) => {
            const isActive = selectedTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setSelectedTab(tab.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                    : "bg-[#0c0e12] text-[#94a1b5] border border-[#1e2430] hover:text-white hover:border-[#2a3344]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#5e6b82] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search guides, arcs, tags..."
            className="w-full bg-[#0c0e12] border border-[#1e2430] focus:border-blue-500 rounded-xl pl-9 pr-8 py-1.5 text-xs text-white placeholder-[#5e6b82] outline-none transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#5e6b82] hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Counter Bar */}
      <div className="flex items-center justify-between text-xs font-mono text-[#5e6b82]">
        <div className="flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>
            Showing <strong className="text-white">{filteredGuides.length}</strong> of {guides.length} Published Articles
          </span>
        </div>
        {(selectedTab !== "all" || searchQuery) && (
          <button
            onClick={() => {
              setSelectedTab("all");
              setSearchQuery("");
            }}
            className="text-blue-400 hover:text-blue-300 underline font-sans"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Guides Grid */}
      {filteredGuides.length === 0 ? (
        <div className="surface-card rounded-2xl border border-[#2a3344] p-12 text-center space-y-4">
          <BookOpen className="w-10 h-10 text-[#5e6b82] mx-auto" />
          <h3 className="text-base font-bold text-white">No editorial guides match your criteria</h3>
          <p className="text-xs text-[#94a1b5] max-w-sm mx-auto">
            Try searching for a different title, manga arc, publisher name, or reset your category filters.
          </p>
          <button
            onClick={() => {
              setSelectedTab("all");
              setSearchQuery("");
            }}
            className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs hover:bg-blue-500 transition-colors"
          >
            Show All Guides
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGuides.map((guide) => (
            <article
              key={guide.slug}
              className="surface-card rounded-2xl border border-[#2a3344] hover:border-blue-500/40 p-5 flex flex-col justify-between transition-all duration-300 group shadow-lg"
            >
              <div className="space-y-3">
                <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-[#0c0e12] border border-[#1e2430]">
                  <img
                    src={guide.coverImage}
                    alt={guide.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      // Fallback: If image fails to load, gracefully hide it or replace with placeholder
                      const target = e.currentTarget as HTMLImageElement;
                      target.style.display = "none";
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-black/80 backdrop-blur-md border border-white/10 text-[10px] font-mono font-bold text-white uppercase">
                    {guide.category}
                  </div>
                </div>

                <div className="flex items-center gap-2 text-[11px] text-[#5e6b82] font-mono">
                  <span>{guide.publishedAt}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {guide.readTime}
                  </span>
                </div>

                <Link href={`/guides/${guide.slug}`} className="block">
                  <h3 className="font-bold text-sm text-white group-hover:text-blue-400 transition-colors line-clamp-2 leading-snug">
                    {guide.title}
                  </h3>
                </Link>

                <p className="text-xs text-[#94a1b5] line-clamp-3 leading-relaxed">
                  {guide.summary}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-[#1e2430] flex items-center justify-between">
                <span className="text-[11px] font-mono text-[#5e6b82]">
                  By {guide.author}
                </span>
                <Link
                  href={`/guides/${guide.slug}`}
                  className="text-xs font-bold text-blue-400 group-hover:text-blue-300 flex items-center gap-1 transition-colors"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
