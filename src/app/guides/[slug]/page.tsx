import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Calendar, User, Tag, Share2, BookOpen, ExternalLink, ShieldCheck } from "lucide-react";
import { buildMetadata, SITE_URL } from "@/lib/seo";
import { EDITORIAL_GUIDES, GuideArticle } from "@/data/guidesData";
import { getAllPublishedGuides } from "@/lib/guideSubmissionsDb";
import AdSenseScript from "@/components/AdSenseScript";

export const revalidate = 600;

export async function generateStaticParams() {
  return EDITORIAL_GUIDES.map((g) => ({
    slug: g.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const allGuides = await getAllPublishedGuides();
  const guide = allGuides.find((g) => g.slug === slug);
  if (!guide) return notFound();

  return buildMetadata({
    title: guide.title,
    description: guide.summary,
    path: `/guides/${guide.slug}`,
    image: guide.coverImage,
  });
}

// Helper to parse markdown links [text](url) and **bold** formatting safely in body and tables
function renderFormattedText(text: string) {
  if (!text) return "";
  const parts: (string | React.ReactNode)[] = [];
  const regex = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.substring(lastIndex, match.index));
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
      parts.push(<strong key={match.index} className="text-white font-semibold">{match[3]}</strong>);
    }
    lastIndex = regex.lastIndex;
  }
  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex));
  }
  return parts.length > 0 ? parts : text;
}

function toIsoDate(dateStr?: string, fallback: string = "2026-11-28T08:00:00+00:00"): string {
  if (!dateStr) return fallback;
  try {
    const parsed = Date.parse(dateStr);
    if (!isNaN(parsed)) {
      return new Date(parsed).toISOString();
    }
  } catch {
    // fallback
  }
  return fallback;
}

function extractFaqs(guide: GuideArticle): { question: string; answer: string }[] {
  const faqs: { question: string; answer: string }[] = [];
  for (const section of guide.sections) {
    const isFaqHeading = /faq|frequently asked/i.test(section.heading);
    if (section.body) {
      for (const item of section.body) {
        const match = item.match(/^\*\*(.+?\?)\*\*\s*(.+)$/);
        if (match && (isFaqHeading || match[1].length > 10)) {
          const cleanAnswer = match[2].replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").trim();
          faqs.push({
            question: match[1].trim(),
            answer: cleanAnswer,
          });
        }
      }
    }
    if (section.subheadings && isFaqHeading) {
      for (const sub of section.subheadings) {
        if (sub.title.endsWith("?")) {
          const answer = sub.body.join(" ").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").trim();
          faqs.push({
            question: sub.title.trim(),
            answer,
          });
        }
      }
    }
  }
  return faqs;
}

export default async function GuideDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const allGuides = await getAllPublishedGuides();
  const guide = allGuides.find((g) => g.slug === slug);
  if (!guide) notFound();

  // Related guides: prefer explicitly configured relatedSlugs, fallback to same category
  const related = guide.relatedSlugs && guide.relatedSlugs.length > 0
    ? allGuides.filter((g) => guide.relatedSlugs?.includes(g.slug))
    : allGuides.filter((g) => g.slug !== guide.slug && g.category === guide.category).slice(0, 3);

  const fullImageUrl = guide.coverImage.startsWith("http")
    ? guide.coverImage
    : `${SITE_URL}${guide.coverImage}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": guide.title,
    "description": guide.summary,
    "image": fullImageUrl,
    "datePublished": toIsoDate(guide.publishedAt, "2026-11-20T08:00:00+00:00"),
    "dateModified": toIsoDate(guide.lastVerified || guide.publishedAt, "2026-11-28T12:00:00+00:00"),
    "author": {
      "@type": "Person",
      "name": guide.author || "Mahir Tariq",
      "url": `${SITE_URL}/about`,
    },
    "publisher": {
      "@type": "Organization",
      "name": "MangaPulse",
      "url": SITE_URL,
      "logo": {
        "@type": "ImageObject",
        "url": `${SITE_URL}/icon.png`,
      },
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `${SITE_URL}/guides/${guide.slug}`,
    },
  };

  const faqs = extractFaqs(guide);
  const faqSchema = faqs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
      },
    })),
  } : null;

  const isUpcomingEvent = Boolean(guide.event && Date.parse(guide.event.endDate) > Date.now());
  const eventSchema = guide.event && isUpcomingEvent ? {
    "@context": "https://schema.org",
    "@type": "Event",
    "name": guide.event.name,
    "description": guide.event.description,
    "startDate": guide.event.startDate,
    "endDate": guide.event.endDate,
    "eventAttendanceMode": "https://schema.org/MixedEventAttendanceMode",
    "eventStatus": "https://schema.org/EventScheduled",
    "isAccessibleForFree": guide.event.isAccessibleForFree ?? true,
    "location": [
      {
        "@type": "Place",
        "name": guide.event.locationName,
        "address": {
          "@type": "PostalAddress",
          "addressLocality": guide.event.addressLocality,
          "addressRegion": guide.event.addressRegion,
          "addressCountry": guide.event.addressCountry,
        },
      },
      {
        "@type": "VirtualLocation",
        "url": `${SITE_URL}/guides/${guide.slug}`,
      },
    ],
    "image": [fullImageUrl],
    ...(guide.event.organizer ? {
      "organizer": {
        "@type": "Organization",
        "name": guide.event.organizer.name,
        ...(guide.event.organizer.url ? { "url": guide.event.organizer.url } : {}),
      },
    } : {}),
    ...(guide.event.performers && guide.event.performers.length > 0 ? {
      "performer": guide.event.performers.map((name) => ({
        "@type": "Person",
        "name": name,
      })),
    } : {}),
    ...(guide.event.offerUrl ? {
      "offers": {
        "@type": "Offer",
        "url": guide.event.offerUrl,
        "price": "0",
        "priceCurrency": "JPY",
        "availability": "https://schema.org/InStock",
        ...(guide.event.offerValidFrom ? { "validFrom": guide.event.offerValidFrom } : {}),
      },
    } : {}),
  } : null;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": SITE_URL,
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Guides",
        "item": `${SITE_URL}/guides`,
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": guide.title,
        "item": `${SITE_URL}/guides/${guide.slug}`,
      },
    ],
  };

  return (
    <article className="max-w-4xl mx-auto px-4 lg:px-8 py-10 space-y-10 text-[#94a1b5]">
      <AdSenseScript />
      {/* Article Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      {eventSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(eventSchema) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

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
        {guide.sections.map((section, idx) => (
          <section key={idx} className="space-y-4">
            {section.heading && (
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight pt-2">
                {section.heading}
              </h2>
            )}

            {/* Inline Section Image Graphic or Portrait Cover Layout */}
            {section.image?.layout === "cover" ? (
              <div className="flex flex-col sm:flex-row gap-5 items-start pt-1">
                {section.image.href ? (
                  <Link
                    href={section.image.href}
                    className="w-32 sm:w-40 aspect-[3/4.3] shrink-0 rounded-xl overflow-hidden border border-[#2a3344] hover:border-blue-500/60 bg-[#0c0e12] shadow-lg transition-colors block group"
                  >
                    <img
                      src={section.image.src}
                      alt={section.image.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </Link>
                ) : (
                  <div className="w-32 sm:w-40 aspect-[3/4.3] shrink-0 rounded-xl overflow-hidden border border-[#2a3344] bg-[#0c0e12] shadow-lg">
                    <img
                      src={section.image.src}
                      alt={section.image.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="space-y-3 flex-1 min-w-0">
                  {section.body?.map((p, pIdx) => (
                    <p key={pIdx} className="leading-relaxed text-[#94a1b5]">
                      {renderFormattedText(p)}
                    </p>
                  ))}
                  {section.image.href && (
                    <div className="pt-1">
                      <Link
                        href={section.image.href}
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
                {section.image && (
                  <figure className="my-6 rounded-2xl overflow-hidden border border-[#2a3344] bg-[#0c0e12] shadow-xl">
                    <img
                      src={section.image.src}
                      alt={section.image.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-auto object-cover max-h-[550px]"
                    />
                    {section.image.caption && (
                      <figcaption className="p-3 text-center text-xs font-mono text-[#5e6b82] border-t border-[#1e2430] bg-[#13171f]/60">
                        {section.image.caption}
                      </figcaption>
                    )}
                  </figure>
                )}

                {section.body?.map((p, pIdx) => (
                  <p key={pIdx} className="leading-relaxed text-[#94a1b5]">
                    {renderFormattedText(p)}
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
                  {renderFormattedText(section.callout.text)}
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
                              <strong className="text-white block">{renderFormattedText(cell)}</strong>
                            ) : (
                              renderFormattedText(cell)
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
        ))}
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

      {/* Related Guides Section */}
      <section className="space-y-4 pt-6 border-t border-[#1e2430]">
        <h3 className="font-bold text-lg text-white">More Editorial Guides</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {related.map((item) => (
            <Link
              key={item.slug}
              href={`/guides/${item.slug}`}
              className="p-4 rounded-xl bg-[#13171f] border border-[#2a3344] hover:border-blue-500/40 transition-colors space-y-2 block group"
            >
              <div className="text-[10px] font-mono text-blue-400 uppercase font-semibold">
                {item.category}
              </div>
              <h4 className="font-bold text-xs text-white group-hover:text-blue-400 transition-colors line-clamp-2 leading-snug">
                {item.title}
              </h4>
              <p className="text-[11px] text-[#5e6b82] font-mono">
                {item.readTime}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Back navigation */}
      <div className="pt-4">
        <Link
          href="/guides"
          className="inline-flex items-center gap-2 text-xs font-mono text-blue-400 hover:text-blue-300"
        >
          <ArrowLeft className="w-4 h-4" /> Back to All Editorial Guides
        </Link>
      </div>
    </article>
  );
}
