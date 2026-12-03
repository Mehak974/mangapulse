import { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Trending Manga & Weekly Simulpub Catalog",
  description:
    "Explore the most popular and trending manga, manhwa, and webtoons releasing weekly worldwide with live chapter countdowns and official publisher links.",
  path: "/trending",
});

export default function TrendingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
