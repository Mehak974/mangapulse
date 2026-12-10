import { MetadataRoute } from "next";
import { fetchPopular, fetchTrending, getFallbackMangaList, slugify } from "@/lib/anilist";
import { MangaItem } from "@/types/manga";
import { SITE_URL } from "@/lib/seo";
import { getAllDelistedSlugs } from "@/lib/mangaOverrides";
import { EDITORIAL_GUIDES } from "@/data/guidesData";
import { VERIFIED_SCHEDULES } from "@/lib/mangaScheduleDb";
import { CURATED_SERIES_LIST, findCuratedSeries } from "@/data/curatedSeriesEditorial";

export const revalidate = 3600; // Cache generated sitemap for 1 hour to keep Googlebot TTFB fast

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_URL;
  const now = new Date();

  const urlMap = new Map<string, MetadataRoute.Sitemap[number]>();

  const addRoute = (route: MetadataRoute.Sitemap[number]) => {
    if (!urlMap.has(route.url)) {
      urlMap.set(route.url, route);
    }
  };

  // 1. Static Core Pages
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "hourly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/trending`,
      lastModified: now,
      changeFrequency: "hourly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/browse`,
      lastModified: now,
      changeFrequency: "hourly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/donate`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/forum`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/dmca`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/guides`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.8,
    },
    ...EDITORIAL_GUIDES.map((g) => ({
      url: `${baseUrl}/guides/${g.slug}`,
      lastModified: new Date(g.publishedAt),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];

  staticRoutes.forEach(addRoute);

  // 2. Include top popular + trending directory series + verified fallback catalog (skip speculative countdown bloat)
  const mangaPool: MangaItem[] = [];
  try {
    const [popularRes, trendingRes] = await Promise.allSettled([
      fetchPopular(1, 50),
      fetchTrending(1, 50),
    ]);
    if (popularRes.status === "fulfilled" && Array.isArray(popularRes.value)) {
      mangaPool.push(...popularRes.value);
    }
    if (trendingRes.status === "fulfilled" && Array.isArray(trendingRes.value)) {
      mangaPool.push(...trendingRes.value);
    }
  } catch {
    // Network or rate limit fallback
  }

  const fallbackList = getFallbackMangaList();
  mangaPool.push(...fallbackList);

  const seenIds = new Set<number>();
  const uniqueManga: MangaItem[] = [];
  for (const m of mangaPool) {
    if (m && m.id && !seenIds.has(m.id)) {
      seenIds.add(m.id);
      uniqueManga.push(m);
    }
  }

  const delistedList = await getAllDelistedSlugs();
  const delistedSet = new Set(delistedList.map((s) => s.toLowerCase()));
  const verifiedIdSet = new Set(VERIFIED_SCHEDULES.map((vs) => vs.id).filter(Boolean));
  const emittedMangaIds = new Set<number>();

  // 3. Emit /manga/[slug] ONLY for curated bespoke editorial reviews (400–650 words, indexable);
  // unreviewed series carry noIndex to keep Search Console & AdSense free of thin pages.
  for (const manga of uniqueManga) {
    const titleSlug = slugify(manga.displayTitle);
    const canonicalSlug = manga.slug || titleSlug;

    if (!canonicalSlug || delistedSet.has(titleSlug) || delistedSet.has(canonicalSlug.toLowerCase())) {
      continue;
    }

    if (findCuratedSeries(canonicalSlug, manga.id)) {
      if (manga.id) emittedMangaIds.add(manga.id);
      addRoute({
        url: `${baseUrl}/manga/${canonicalSlug}`,
        lastModified: now,
        changeFrequency: "daily",
        priority: 0.9,
      });
    }

    if (verifiedIdSet.has(manga.id)) {
      addRoute({
        url: `${baseUrl}/release-date/${canonicalSlug}`,
        lastModified: now,
        changeFrequency: "hourly",
        priority: 0.85,
      });
    }
  }

  // 3.5 Ensure all verified publication countdowns are indexed cleanly (and curated ones also have /manga/)
  for (const vs of VERIFIED_SCHEDULES) {
    const baseSlug =
      vs.slugMatch?.[0] ||
      (vs.titleMatch?.[0] ? slugify(vs.titleMatch[0]) : "");
    if (!baseSlug) continue;

    const canonicalSlug = vs.id ? `${baseSlug}-${vs.id}` : baseSlug;
    if (delistedSet.has(baseSlug.toLowerCase()) || delistedSet.has(canonicalSlug.toLowerCase())) {
      continue;
    }

    if (findCuratedSeries(baseSlug, vs.id) && (!vs.id || !emittedMangaIds.has(vs.id))) {
      if (vs.id) emittedMangaIds.add(vs.id);
      addRoute({
        url: `${baseUrl}/manga/${canonicalSlug}`,
        lastModified: now,
        changeFrequency: "daily",
        priority: 0.95,
      });
    }
    addRoute({
      url: `${baseUrl}/release-date/${canonicalSlug}`,
      lastModified: now,
      changeFrequency: "hourly",
      priority: 0.95,
    });
  }

  // 3.6 Backfill any remaining curated series not covered by API popular/trending or VERIFIED_SCHEDULES
  for (const curated of CURATED_SERIES_LIST) {
    const primaryId = curated.anilistIds[0];
    if (primaryId && emittedMangaIds.has(primaryId)) continue;
    const canonicalSlug = primaryId ? `${curated.slug}-${primaryId}` : curated.slug;
    if (delistedSet.has(curated.slug.toLowerCase()) || delistedSet.has(canonicalSlug.toLowerCase())) {
      continue;
    }
    if (primaryId) emittedMangaIds.add(primaryId);
    addRoute({
      url: `${baseUrl}/manga/${canonicalSlug}`,
      lastModified: now,
      changeFrequency: "daily",
      priority: curated.tier === 1 ? 0.95 : 0.9,
    });
  }

  return Array.from(urlMap.values());
}
