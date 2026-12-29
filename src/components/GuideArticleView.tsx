import React from "react";
import Link from "next/link";
import { Clock, Calendar, Tag, ExternalLink, ShieldCheck } from "lucide-react";
import { isOffTopicAniListCover, type GuideArticle } from "@/data/guidesData";

const MARK_CLASS =
  "guide-fact-mark px-1.5 py-0.5 rounded border font-semibold";

const AUTO_FACT_REGEX =
  /\b(?:(?:January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{1,2}(?:,\s*\d{4})?|\d+\s+episodes?|[Cc]hapters?\s+\d+(?:\s*(?:[-–—]|to)\s*\d+)?|[Vv]olumes?\s+\d+(?:\s*(?:[-–—]|to)\s*\d+)?|[Ss]eason\s+\d+|MANGA Plus|Viz Media|K Manga|Kodansha|Yen Press|Seven Seas|WEBTOON|Tappytoon|Crunchyroll|Netflix|Tapas)\b/g;

function highlightPlainFacts(chunk: string, keyPrefix: number | string, limit = 4): (string | React.ReactNode)[] {
  const out: (string | React.ReactNode)[] = [];
  AUTO_FACT_REGEX.lastIndex = 0;
  let last = 0;
  let count = 0;
  let m: RegExpExecArray | null;
  while (count < limit && (m = AUTO_FACT_REGEX.exec(chunk)) !== null) {
    if (m.index > last) out.push(chunk.slice(last, m.index));
    out.push(
      <mark key={`fact-${keyPrefix}-${m.index}`} className={MARK_CLASS}>
        {m[0]}
      </mark>
    );
    last = AUTO_FACT_REGEX.lastIndex;
    count++;
  }
  if (last < chunk.length) out.push(chunk.slice(last));
  return out.length > 0 ? out : [chunk];
}

/**
 * Safely renders inline Markdown links [text](url), **bold**, and ==highlighted== spans inside guide copy.
 * When prose has no explicit ==highlights==, high-signal facts (dates, chapters, volumes, platforms) are auto-highlighted.
 */
export function renderFormattedGuideText(text: string, autoHighlightFacts = true) {
  if (!text) return "";
  const parts: (string | React.ReactNode)[] = [];
  const regex = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|==([^\s=][^=\n]*?[^\s=]|[^\s=])==/g;
  const hasExplicitMarks = /==([^\s=][^=\n]*?[^\s=]|[^\s=])==/.test(text);
  const shouldAutoHighlight = autoHighlightFacts && !hasExplicitMarks;
  let remainingAutoBudget = 4;
  let lastIndex = 0;
  let match;

  const pushPlain = (chunk: string, keyPrefix: number | string) => {
    if (!chunk) return;
    if (!shouldAutoHighlight || remainingAutoBudget <= 0) {
      parts.push(chunk);
      return;
    }
    const nodes = highlightPlainFacts(chunk, keyPrefix, remainingAutoBudget);
    const addedMarks = nodes.filter((n) => typeof n !== "string").length;
    remainingAutoBudget -= addedMarks;
    parts.push(...nodes);
  };

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      pushPlain(text.substring(lastIndex, match.index), lastIndex);
    }
    if (match[1] && match[2]) {
      const label = match[1];
      const url = match[2];
      const isExternal = url.startsWith("http://") || url.startsWith("https://");
      const isSponsored = isExternal && /amazon\.|amzn\.to|tag=mangapulse-20/i.test(url);
      parts.push(
        <a
          key={match.index}
          href={url}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? (isSponsored ? "noopener noreferrer sponsored" : "noopener noreferrer") : undefined}
          className="text-blue-400 hover:text-blue-300 underline font-medium decoration-blue-500/40 hover:decoration-blue-400 transition-colors inline-flex items-center gap-0.5"
        >
          {label}
          {isExternal && <ExternalLink className="w-3 h-3 inline ml-0.5 opacity-70" />}
        </a>
      );
    } else if (match[3]) {
      parts.push(
        <strong key={match.index} className="text-white font-semibold">
          {match[3]}
        </strong>
      );
    } else if (match[4]) {
      parts.push(
        <mark key={match.index} className={MARK_CLASS}>
          {match[4]}
        </mark>
      );
    }
    lastIndex = regex.lastIndex;
  }
  if (lastIndex < text.length) {
    pushPlain(text.substring(lastIndex), `tail-${lastIndex}`);
  }
  return parts.length > 0 ? parts : text;
}

interface GuideArticleViewProps {
  guide: GuideArticle;
  /** Marks internal draft preview mode inside /admin without altering the live layout. */
  preview?: boolean;
}

/**
 * Shared renderer for editorial guides on both /guides/[slug] and /admin Pending Guides preview.
 */
export default function GuideArticleView({ guide, preview = false }: GuideArticleViewProps) {
  return (
    <div className="space-y-10 text-[#94a1b5]">
      {/* Breadcrumb & Navigation */}
      <div className="flex items-center gap-2 text-xs font-mono text-[#5e6b82]">
        <Link href="/" className="hover:text-white transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link href="/guides" className="text-blue-400 hover:text-blue-300 transition-colors">
          Guides
        </Link>
        <span>/</span>
        <span className="text-[#94a1b5] truncate max-w-xs">{guide.category}</span>
      </div>

      {/* Header Block */}
      <header className="space-y-4 pb-6 border-b border-[#1e2430]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20 uppercase tracking-wider">
            {guide.category}
          </span>
          {preview && (
            <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30 uppercase tracking-wider">
              Draft Preview
            </span>
          )}
          <span className="text-xs font-mono text-[#5e6b82] flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {guide.readTime}
          </span>
          <span className="text-[#5e6b82]">•</span>
          <span className="text-xs font-mono text-[#5e6b82] flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {guide.publishedAt}
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white leading-tight tracking-tight">
          {guide.title}
        </h1>

        <p className="text-sm sm:text-base text-[#94a1b5] leading-relaxed">
          {guide.summary}
        </p>

        <div className="flex items-center gap-3 pt-2 text-xs font-mono text-[#5e6b82]">
          <div className="w-8 h-8 rounded-full bg-[#13171f] border border-[#2a3344] flex items-center justify-center text-white font-bold text-xs">
            MT
          </div>
          <div>
            <div className="text-white font-semibold">{guide.author}</div>
            <div className="text-[11px] text-[#5e6b82]">
              Fan-Run Editorial &amp; Release Desk ·{" "}
              <Link href="/about" className="text-blue-400 hover:underline">
                Editor Bio
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Featured Banner Image */}
      <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-[#2a3344] bg-[#0c0e12] shadow-2xl">
        <img
          src={guide.coverImage}
          alt={guide.title}
          loading="eager"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Article Body Content */}
      <div className="space-y-10 leading-relaxed text-sm sm:text-base text-[#c4cfde]">
        {guide.sections.map((section, idx) => {
          const sectionImage =
            section.image && !isOffTopicAniListCover(section.image, guide.title, section)
              ? section.image
              : undefined;
          return (
          <section key={idx} className="space-y-4">
            {section.heading && (
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight pt-2">
                {section.heading}
              </h2>
            )}

            {/* Inline Section Image Graphic or Portrait Cover Layout */}
            {sectionImage?.layout === "cover" ? (
              <div className="flex flex-col sm:flex-row gap-5 items-start pt-1">
                {sectionImage.href ? (
                  <Link
                    href={sectionImage.href}
                    className="w-32 sm:w-40 aspect-[3/4.3] shrink-0 rounded-xl overflow-hidden border border-[#2a3344] hover:border-blue-500/60 bg-[#0c0e12] shadow-lg transition-colors block group"
                  >
                    <img
                      src={sectionImage.src}
                      alt={sectionImage.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </Link>
                ) : (
                  <div className="w-32 sm:w-40 aspect-[3/4.3] shrink-0 rounded-xl overflow-hidden border border-[#2a3344] bg-[#0c0e12] shadow-lg">
                    <img
                      src={sectionImage.src}
                      alt={sectionImage.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="space-y-3 flex-1 min-w-0">
                  {section.body?.map((p, pIdx) => (
                    <p key={pIdx} className="leading-relaxed text-[#94a1b5]">
                      {renderFormattedGuideText(p)}
                    </p>
                  ))}
                  {sectionImage.href && (
                    <div className="pt-1">
                      <Link
                        href={sectionImage.href}
                        className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-blue-400 hover:text-blue-300 hover:underline"
                      >
                        <span>Read full review &amp; official links</span>
                        <ExternalLink className="w-3 h-3" />
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <>
                {sectionImage && (
                  <figure className="my-6 rounded-2xl overflow-hidden border border-[#2a3344] bg-[#0c0e12] shadow-xl">
                    <img
                      src={sectionImage.src}
                      alt={sectionImage.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-auto object-cover max-h-[550px]"
                    />
                    {sectionImage.caption && (
                      <figcaption className="p-3 text-center text-xs font-mono text-[#5e6b82] border-t border-[#1e2430] bg-[#13171f]/60">
                        {sectionImage.caption}
                      </figcaption>
                    )}
                  </figure>
                )}

                {section.body?.map((p, pIdx) => (
                  <p key={pIdx} className="leading-relaxed text-[#94a1b5]">
                    {renderFormattedGuideText(p)}
                  </p>
                ))}
              </>
            )}

            {/* Custom Callout Box */}
            {section.callout && (
              <div className="p-4 sm:p-5 rounded-xl bg-blue-950/20 border border-blue-500/30 text-xs sm:text-sm space-y-1 my-4">
                <div className="font-bold text-white flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-blue-400" />
                  <span>{section.callout.title}</span>
                </div>
                <p className="text-[#94a1b5] leading-relaxed">
                  {renderFormattedGuideText(section.callout.text)}
                </p>
              </div>
            )}

            {/* Comparison Table */}
            {section.table && (
              <div className="overflow-x-auto my-6 rounded-xl border border-[#2a3344] bg-[#0c0e12]">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-[#13171f] border-b border-[#2a3344] text-white font-mono uppercase text-[11px]">
                      {section.table.headers.map((h, hIdx) => (
                        <th key={hIdx} className="p-3 font-semibold whitespace-nowrap">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1e2430]">
                    {section.table.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-[#1a1f2a]/40 transition-colors">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="p-3 text-[#94a1b5] align-top leading-relaxed">
                            {cIdx === 0 ? (
                              <strong className="text-white block">{renderFormattedGuideText(cell, false)}</strong>
                            ) : (
                              renderFormattedGuideText(cell, false)
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
          );
        })}
      </div>

      {/* Article Tags */}
      <div className="pt-6 border-t border-[#1e2430] flex flex-wrap items-center gap-2">
        <span className="text-xs font-mono text-[#5e6b82] flex items-center gap-1">
          <Tag className="w-3.5 h-3.5" /> Topics:
        </span>
        {guide.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs font-mono px-2.5 py-1 rounded-md bg-[#13171f] border border-[#2a3344] text-[#94a1b5]"
          >
            #{tag}
          </span>
        ))}
      </div>

      {/* FTC / Amazon Associates Disclosure Note */}
      <div className="p-4 rounded-xl bg-[#13171f]/80 border border-[#2a3344] text-[11px] text-[#5e6b82] leading-relaxed">
        <p className="italic">
          *Affiliate &amp; Editorial Disclosure: MangaPulse is an independent reader-supported publication. When purchasing physical manga volumes, omnibus hardcovers, box sets, or Kindle editions through our Amazon referral links, we may earn an affiliate commission at no extra cost to you. All digital chapter recommendations link strictly to authorized official publishers and creators.
        </p>
      </div>
    </div>
  );
}
