import type { Metadata } from "next";
import { MangaItem } from "@/types/manga";

export const SITE_NAME = "MangaPulse";
export const SITE_TAGLINE = "Manga Release Dates, Reviews and Guides";

function resolveSiteUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.mangapulse.co";
  if (envUrl.includes("localhost") || envUrl.includes("127.0.0.1")) {
    return envUrl;
  }
  return envUrl.replace(/^https?:\/\/mangapulse\.co/, "https://www.mangapulse.co");
}

export const SITE_URL = resolveSiteUrl();

interface MetadataOptions {
  title: string;
  description?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
  keywords?: string[];
}

export function buildMetadata({
  title,
  description = "Track manga reading progress, watch live chapter release countdowns, and discover where to read and buy official volumes legally.",
  path = "/",
  image = "/og-pulse.png",
  noIndex = false,
  keywords,
}: MetadataOptions): Metadata {
  const canonicalUrl = `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
  const fullTitle = path === "/" ? `${SITE_NAME} — ${SITE_TAGLINE}` : `${title} | ${SITE_NAME}`;

  return {
    title: fullTitle,
    description,
    keywords: keywords && keywords.length > 0 ? keywords : undefined,
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      images: [
        {
          url: image.startsWith("http") ? image : `${SITE_URL}${image}`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image.startsWith("http") ? image : `${SITE_URL}${image}`],
    },
    icons: {
      icon: [
        { url: "/icon.svg", type: "image/svg+xml" },
        { url: "/favicon.ico", sizes: "32x32" },
        { url: "/icon.png", type: "image/png", sizes: "192x192" },
      ],
      shortcut: "/favicon.ico",
      apple: "/apple-touch-icon.png",
    },
    manifest: "/manifest.json",
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true, googleBot: { index: true, follow: true } },
  };
}

export interface BookSchemaExtra {
  creators?: string;
  reviewerName?: string;
  reviewHeadline?: string;
  reviewBody?: string;
  keywords?: string[];
}

/**
 * Generates Google-compliant JSON-LD Book structured data.
 */
export function generateBookSchema(manga: MangaItem, extra?: BookSchemaExtra) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Book",
      name: manga.displayTitle,
      alternateName: manga.title.romaji || manga.title.native || undefined,
      description: manga.description || `Official release tracker and publisher directory for ${manga.displayTitle}.`,
      image: manga.coverImage.extraLarge || manga.coverImage.large,
      inLanguage:
        manga.countryOfOrigin === "JP"
          ? "ja"
          : manga.countryOfOrigin === "KR"
          ? "ko"
          : manga.countryOfOrigin === "CN" || manga.countryOfOrigin === "TW"
          ? "zh"
          : "en",
      numberOfPages: manga.chapters ? `${manga.chapters} chapters` : undefined,
      genre: manga.genres,
      author: extra?.creators ? { "@type": "Person", name: extra.creators } : undefined,
      keywords: extra?.keywords?.length ? extra.keywords.join(", ") : undefined,
      review: extra?.reviewBody
        ? {
            "@type": "Review",
            name: extra.reviewHeadline || `${manga.displayTitle} Manga Review`,
            author: { "@type": "Person", name: extra.reviewerName || "Mahir Tariq" },
            reviewBody: extra.reviewBody,
          }
        : undefined,
      aggregateRating: manga.averageScore
        ? {
            "@type": "AggregateRating",
            ratingValue: (manga.averageScore / 20).toFixed(1), // 5-star scale
            bestRating: "5",
            worstRating: "1",
            ratingCount: manga.popularity || 100,
          }
        : undefined,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Trending Directory",
          item: `${SITE_URL}/trending`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: manga.displayTitle,
          item: `${SITE_URL}/manga/${manga.slug}`,
        },
      ],
    },
  ];
}

export interface CountdownSchemaOptions {
  targetTimestamp?: number | null;
  nextChapter?: number | string;
  publisher?: string;
  cadenceText?: string;
  isFinished?: boolean;
  isHiatus?: boolean;
  totalChapters?: number | null;
}

export function formatCountdownSnippetTimes(timestampSec?: number | null) {
  if (!timestampSec || !Number.isFinite(timestampSec)) return null;
  const dateObj = new Date(timestampSec * 1000);
  return {
    shortDate: dateObj.toLocaleDateString("en-US", {
      timeZone: "UTC",
      weekday: "short",
      month: "short",
      day: "numeric",
    }),
    fullDate: dateObj.toLocaleDateString("en-US", {
      timeZone: "UTC",
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    }),
    utcTime:
      dateObj.toLocaleTimeString("en-US", {
        timeZone: "UTC",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }) + " UTC",
    estTime:
      dateObj.toLocaleTimeString("en-US", {
        timeZone: "America/New_York",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      }) + " ET",
  };
}

export interface SeriesFaqItem {
  question: string;
  answer: string;
}

/**
 * Builds factual, series-specific Q&A items for both visible AEO blocks and FAQPage JSON-LD
 * on curated /manga/[slug] pages so search engines and AI systems extract matching answers.
 */
export function buildSeriesFaqItems(params: {
  title: string;
  chapters?: number | null;
  volumes?: number | null;
  statusHistory?: string | null;
  startHere?: string | null;
  simulpubGuide?: string | null;
  isFinished?: boolean;
  isHiatus?: boolean;
  publisher?: string | null;
}): SeriesFaqItem[] {
  const { title, chapters, volumes, statusHistory, startHere, simulpubGuide, isFinished, isHiatus, publisher } = params;
  const countParts: string[] = [];
  if (chapters) countParts.push(`${chapters} chapters`);
  if (volumes) countParts.push(`${volumes} volumes`);
  const countText = countParts.length > 0 ? countParts.join(" across ") : null;

  const faqs: SeriesFaqItem[] = [];

  if (statusHistory || countText) {
    const statusLabel = isFinished
      ? "is officially completed"
      : isHiatus
        ? "is currently on publication hiatus"
        : "is ongoing";
    const baseAnswer = countText
      ? `${title} ${statusLabel} with ${countText}.`
      : `${title} ${statusLabel}.`;
    const answer = statusHistory
      ? (countText && !statusHistory.includes(String(chapters)) ? `${baseAnswer} ${statusHistory}` : statusHistory)
      : baseAnswer;
    faqs.push({
      question: `How many chapters does ${title} have?`,
      answer: answer.trim(),
    });
  }

  if (startHere) {
    faqs.push({
      question: `Where should you start reading ${title} after the anime?`,
      answer: startHere.trim(),
    });
  }

  if (simulpubGuide || publisher) {
    faqs.push({
      question: `Where can you read ${title} legally?`,
      answer: (simulpubGuide || `Official English releases for ${title} are available via ${publisher}.`).trim(),
    });
  }

  return faqs;
}

export function generateSeriesFaqJsonLd(faqs: SeriesFaqItem[]) {
  if (!faqs || faqs.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };
}

/**
 * Generates Schema.org FAQPage structured data for AEO / Answer Engine Optimization.
 * Specifically parsed by Google AI Overviews, Perplexity, and SearchGPT for verbatim answers.
 */
export function generateFaqSchema(manga: MangaItem, options?: CountdownSchemaOptions) {
  const isFinished = options?.isFinished || manga.status === "FINISHED";
  const isHiatus = options?.isHiatus || manga.status === "HIATUS";
  const ch = options?.nextChapter || "Upcoming";
  const pub = options?.publisher || "official licensed publishers";
  const total = options?.totalChapters || manga.chapters;

  const formatted = formatCountdownSnippetTimes(options?.targetTimestamp);
  const releaseDateText = formatted ? formatted.fullDate : "its upcoming scheduled drop date";
  const releaseClockText = formatted ? `${formatted.utcTime} (${formatted.estTime})` : "15:00 UTC (10:00 AM ET)";

  const faqs = isFinished
    ? [
        {
          question: `Is ${manga.displayTitle} officially completed?`,
          answer: `Yes, official serialization for ${manga.displayTitle} has concluded with all ${total ? `${total} ` : ""}chapters released. Complete volumes and authorized chapters are accessible via official licensed publishers.`,
        },
        {
          question: `Where can I read all chapters of ${manga.displayTitle} legally?`,
          answer: `You can read ${manga.displayTitle} legally across authorized publishing partners including ${pub} and licensed digital or print retailers with zero scans or piracy.`,
        },
        {
          question: `Will there be any sequel or side stories for ${manga.displayTitle}?`,
          answer: `The primary story serialization has completed in full. Any officially licensed spin-offs, side epilogues, or special editions are tracked and cataloged on the MangaPulse directory.`,
        },
      ]
    : isHiatus
    ? [
        {
          question: `Is ${manga.displayTitle} on hiatus or delayed?`,
          answer: `Yes, official serialization for ${manga.displayTitle} is currently on a publication hiatus. Published chapters up to Chapter ${manga.chapters || "latest"} remain available on licensed platforms.`,
        },
        {
          question: `When will ${manga.displayTitle} resume publication?`,
          answer: `The publisher has not yet announced a definitive resumption date. MangaPulse tracks official publisher announcements and updates the schedule once confirmed.`,
        },
        {
          question: `Where can I read official chapters of ${manga.displayTitle}?`,
          answer: `Official canon chapters are distributed through authorized platforms including ${pub}.`,
        },
      ]
    : [
        {
          question: `When does ${manga.displayTitle} Chapter ${ch} release?`,
          answer: formatted
            ? `${manga.displayTitle} Chapter ${ch} is scheduled for release on ${releaseDateText} at ${releaseClockText} via ${pub}.`
            : `No exact publisher release date is confirmed yet for the next chapter of ${manga.displayTitle}. Check authorized platforms including ${pub} for updates.`,
        },
        {
          question: `Where can I read ${manga.displayTitle} Chapter ${ch} legally?`,
          answer: `Authorized publisher apps and digital portals including ${pub} distribute official chapters directly from the rights holders.`,
        },
        {
          question: `What is the release schedule cadence for ${manga.displayTitle}?`,
          answer: `${manga.displayTitle} follows a ${options?.cadenceText || "scheduled"} release cadence on ${pub}. Announced creative breaks or holiday delays update on MangaPulse when confirmed by the publisher.`,
        },
        {
          question: `Why should readers choose official simulpubs over fan scanlations?`,
          answer: `Official simulpubs on licensed platforms guarantee high-resolution artwork, professional translations, clean reading interfaces, and direct support for original creators.`,
        },
      ];

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };
}

/**
 * Generates Google-compliant JSON-LD Event, Breadcrumb & FAQ structured data for upcoming chapters.
 * Optimized for SearchGPT, Perplexity AI, Google AI Overviews, and Rich Results.
 */
export function generateCountdownSchema(
  manga: MangaItem,
  options?: CountdownSchemaOptions
) {
  const isFinished = options?.isFinished || manga.status === "FINISHED";
  const isHiatus = options?.isHiatus || manga.status === "HIATUS";
  const chapterNumber = options?.nextChapter || manga.nextAiringChapter?.episodeOrChapter || "Next";

  const schemas: any[] = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: manga.displayTitle,
          item: `${SITE_URL}/manga/${manga.slug}`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: isFinished ? "Completed Reading Directory" : `Chapter ${chapterNumber} Countdown`,
          item: `${SITE_URL}/release-date/${manga.slug}`,
        },
      ],
    },
    generateFaqSchema(manga, options),
  ];

  if (!isFinished && !isHiatus) {
    const timestamp = options?.targetTimestamp || manga.nextAiringChapter?.airingAt;
    if (timestamp) {
      const startDate = new Date(timestamp * 1000).toISOString();
      const endDate = new Date((timestamp + 3600) * 1000).toISOString();

      schemas.unshift({
        "@context": "https://schema.org",
        "@type": "Event",
        name: `${manga.displayTitle} Chapter ${chapterNumber} Official Release`,
        startDate: startDate,
        endDate: endDate,
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
        location: {
          "@type": "VirtualLocation",
          url: `${SITE_URL}/release-date/${manga.slug}`,
        },
        description: `Official countdown timer and simultaneous release schedule for ${manga.displayTitle} Chapter ${chapterNumber}.`,
        image: manga.coverImage.extraLarge || manga.coverImage.large,
        organizer: {
          "@type": "Organization",
          name: options?.publisher || SITE_NAME,
          url: SITE_URL,
        },
      });
    }
  }

  return schemas;
}

