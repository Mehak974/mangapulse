import { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Search Manga & Webtoon Directory",
  description: "Search official manga and manhwa release schedules and publisher links.",
  path: "/search/manga",
  noIndex: true,
});

export default function SearchMangaLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
