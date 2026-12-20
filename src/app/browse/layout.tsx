import { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Browse All Manga, Manhwa & Webtoon Schedules",
  description:
    "Filter and browse verified manga and Korean webtoon release schedules by genre, country, serialization status, and official licensed publishers.",
  path: "/browse",
  noIndex: true,
});

export default function BrowseLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
