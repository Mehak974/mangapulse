import { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Support MangaPulse — Membership & Ko-fi Plans",
  description:
    "Support independent, ad-light legal manga indexing and real-time chapter countdowns via Ko-fi or Patreon memberships.",
  path: "/donate",
  noIndex: true,
});

export default function DonateLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
