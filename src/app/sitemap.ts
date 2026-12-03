import { MetadataRoute } from "next";
import { fetchPopular, fetchTrending, getFallbackMangaList, slugify } from "@/lib/anilist";
import { MangaItem } from "@/types/manga";
import { SITE_URL } from "@/lib/seo";
import { getAllDelistedSlugs } from "@/lib/mangaOverrides";
import { getVisitedPages } from "@/lib/visitedPages";
import { EDITORIAL_GUIDES } from "@/data/guidesData";
import { VERIFIED_SCHEDULES } from "@/lib/mangaScheduleDb";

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

  // 2. Fetch popular and trending titles to index dynamic detail and countdown pages
  const mangaPool: MangaItem[] = [];
  try {
    const [page1Res, page2Res, trendingRes] = await Promise.allSettled([
      fetchPopular(1, 50),
      fetchPopular(2, 50),
      fetchTrending(1, 50),
    ]);
    if (page1Res.status === "fulfilled" && Array.isArray(page1Res.value)) {
      mangaPool.push(...page1Res.value);
    }
    if (page2Res.status === "fulfilled" && Array.isArray(page2Res.value)) {
      mangaPool.push(...page2Res.value);
    }
    if (trendingRes.status === "fulfilled" && Array.isArray(trendingRes.value)) {
      mangaPool.push(...trendingRes.value);
    }
  } catch {
    // Network or rate limit fallback
  }

  // Always append verified fallback titles to guarantee indexing top series
  const fallbackList = getFallbackMangaList();
  mangaPool.push(...fallbackList);

  // Deduplicate by ID
  const seenIds = new Set<number>();
  const uniqueManga: MangaItem[] = [];
  for (const m of mangaPool) {
    if (m && m.id && !seenIds.has(m.id)) {
      seenIds.add(m.id);
      uniqueManga.push(m);
    }
  }

  // 3. Generate a single canonical URL per series (/manga/[slug-id] and /release-date/[slug-id])
  const delistedList = await getAllDelistedSlugs();
  const delistedSet = new Set(delistedList.map((s) => s.toLowerCase()));

  for (const manga of uniqueManga) {
    const titleSlug = slugify(manga.displayTitle);
    const canonicalSlug = manga.slug || titleSlug;

    // Exclude delisted DMCA titles from sitemap
    if (!canonicalSlug || delistedSet.has(titleSlug) || delistedSet.has(canonicalSlug.toLowerCase())) {
      continue;
    }

    addRoute({
      url: `${baseUrl}/manga/${canonicalSlug}`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.85,
    });

    addRoute({
      url: `${baseUrl}/release-date/${canonicalSlug}`,
      lastModified: now,
      changeFrequency: "hourly",
      priority: 0.85,
    });
  }

  // 3.5 Ensure all verified publication schedules are indexed at highest priority (0.95)
  for (const vs of VERIFIED_SCHEDULES) {
    const baseSlug =
      vs.slugMatch?.[0] ||
      (vs.titleMatch?.[0] ? slugify(vs.titleMatch[0]) : "");
    if (!baseSlug) continue;

    const canonicalSlug = vs.id ? `${baseSlug}-${vs.id}` : baseSlug;
    if (delistedSet.has(baseSlug.toLowerCase()) || delistedSet.has(canonicalSlug.toLowerCase())) {
      continue;
    }

    addRoute({
      url: `${baseUrl}/manga/${canonicalSlug}`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.95,
    });
    addRoute({
      url: `${baseUrl}/release-date/${canonicalSlug}`,
      lastModified: now,
      changeFrequency: "hourly",
      priority: 0.95,
    });
  }

  // 4. Incorporate user-visited canonical pages (skipping non-canonical duplicate pure slugs and auth/search walls)
  try {
    const visitedPages = await getVisitedPages();
    for (const vp of visitedPages) {
      const pathLower = vp.path.toLowerCase();
      if (pathLower === "/dashboard" || pathLower === "/library" || pathLower === "/profile" || pathLower === "/settings") {
        continue;
      }
      // Only include canonical ID-suffixed detail/countdown URLs to avoid duplicate slug cannibalization
      if ((pathLower.startsWith("/manga/") || pathLower.startsWith("/release-date/")) && !/-\d+$/.test(pathLower)) {
        continue;
      }
      const isDelisted = Array.from(delistedSet).some((slug) =>
        pathLower.includes(`/manga/${slug}`) || pathLower.includes(`/release-date/${slug}`)
      );
      if (!isDelisted) {
        addRoute({
          url: vp.url,
          lastModified: vp.last_visited_at ? new Date(vp.last_visited_at) : now,
          changeFrequency: vp.changeFrequency || "daily",
          priority: vp.priority || 0.8,
        });
      }
    }
  } catch (err) {
    console.warn("Could not enrich sitemap with visited pages:", err);
  }

  return Array.from(urlMap.values());
}
