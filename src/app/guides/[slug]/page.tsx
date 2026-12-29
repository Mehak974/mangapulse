import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { buildMetadata, SITE_URL } from "@/lib/seo";
import { EDITORIAL_GUIDES, GuideArticle } from "@/data/guidesData";
import { getAllPublishedGuides } from "@/lib/guideSubmissionsDb";
import AdSenseScript from "@/components/AdSenseScript";
import GuideArticleView from "@/components/GuideArticleView";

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
          const cleanAnswer = match[2].replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/==([^=\n]+?)==/g, "$1").trim();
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
          const answer = sub.body.join(" ").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/==([^=\n]+?)==/g, "$1").trim();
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

      <GuideArticleView guide={guide} />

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
