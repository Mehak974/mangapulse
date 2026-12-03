import { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Search Trending Manga",
  description: "Search currently trending manga and upcoming simulpub drops.",
  path: "/search/manga/trending",
  noIndex: true,
});

export default function SearchTrendingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
