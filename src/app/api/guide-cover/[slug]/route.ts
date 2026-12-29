import { NextRequest } from "next/server";
import { renderGuideCoverImage } from "@/lib/guideCoverImage";

export const runtime = "nodejs";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const format = new URL(req.url).searchParams.get("format") || "hero";
  return renderGuideCoverImage(slug, format);
}
