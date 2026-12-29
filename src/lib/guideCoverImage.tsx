import React from "react";
import { ImageResponse } from "next/og";
import { getGuideForCover } from "@/lib/guideSubmissionsDb";
import { SITE_URL } from "@/lib/seo";

type CoverPalette = {
  bg: string;
  accent: string;
  pillBg: string;
  pillBorder: string;
};

const PALETTES: Record<string, CoverPalette> = {
  "Industry Guide": {
    bg: "linear-gradient(135deg, #091022 0%, #0f172a 55%, #1c120b 100%)",
    accent: "#fb923c",
    pillBg: "rgba(56, 189, 248, 0.18)",
    pillBorder: "rgba(56, 189, 248, 0.72)",
  },
  "Reading Guide": {
    bg: "linear-gradient(135deg, #0a0d22 0%, #121536 55%, #081421 100%)",
    accent: "#38bdf8",
    pillBg: "rgba(168, 85, 247, 0.20)",
    pillBorder: "rgba(168, 85, 247, 0.72)",
  },
  "Series Analysis": {
    bg: "linear-gradient(135deg, #1a090d 0%, #190c18 55%, #0b0f1c 100%)",
    accent: "#fb7185",
    pillBg: "rgba(251, 113, 133, 0.18)",
    pillBorder: "rgba(251, 113, 133, 0.72)",
  },
  "Platform Comparison": {
    bg: "linear-gradient(135deg, #071412 0%, #0d1d24 55%, #0a0f1c 100%)",
    accent: "#34d399",
    pillBg: "rgba(16, 185, 129, 0.18)",
    pillBorder: "rgba(16, 185, 129, 0.72)",
  },
};

function splitHeadline(title: string): [string, string] {
  const clean = title.trim();
  const words = clean.split(/\s+/);
  if (words.length <= 2) return [clean.toUpperCase(), ""];
  const half = Math.ceil(words.length / 2);
  return [
    words.slice(0, half).join(" ").toUpperCase(),
    words.slice(half).join(" ").toUpperCase(),
  ];
}

function normalizeBullet(raw: string): string {
  const stripped = raw
    .replace(/^quick (answer|facts|take):\s*/i, "")
    .replace(/\s*\([^)]*\)/g, "")
    .trim();
  return stripped.length > 42 ? stripped.slice(0, 39).trimEnd() + "..." : stripped;
}

async function fetchAsDataUri(rawSrc: string): Promise<string | null> {
  try {
    const resolved = rawSrc.startsWith("http") ? rawSrc : `${SITE_URL}${rawSrc}`;
    const res = await fetch(resolved, {
      signal: AbortSignal.timeout(3500),
      headers: { "User-Agent": "MangaPulseCoverBot/1.0" },
    });
    if (!res.ok) return null;
    const ct = res.headers.get("content-type") || "image/jpeg";
    if (!ct.startsWith("image/")) return null;
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.byteLength === 0 || buf.byteLength > 2_500_000) return null;
    return `data:${ct};base64,${buf.toString("base64")}`;
  } catch {
    return null;
  }
}

export async function renderGuideCoverImage(slug: string, rawFormat: string): Promise<ImageResponse> {
  const format = rawFormat.toLowerCase();
  const guide = await getGuideForCover(slug);
  const title =
    guide?.title ||
    slug
      .replace(/-/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());
  const category = guide?.category || "Industry Guide";
  const palette = PALETTES[category] || PALETTES["Industry Guide"];
  const [line1, line2] = splitHeadline(title);

  const rawBullets = (guide?.sections || [])
    .map((s) => s.heading)
    .filter((h) => h && !/faq|frequently asked|sources|about/i.test(h))
    .map(normalizeBullet)
    .slice(0, 3);
  const bullets =
    rawBullets.length > 0
      ? rawBullets
      : ["Verified Publisher Sources", "Where to Read Officially", "Updated Tracker on MangaPulse"];

  const rawCovers = (guide?.sections || [])
    .map((s) => s.image?.src)
    .filter((s): s is string => typeof s === "string" && s.length > 0 && !s.startsWith("/api/guide-cover/"))
    .slice(0, format === "hero" ? 3 : 4);

  const coverDataUris = (await Promise.all(rawCovers.map(fetchAsDataUri))).filter(
    (x): x is string => Boolean(x)
  );

  const isReel = format === "reel";
  const isSquare = format === "square";
  const width = isReel || isSquare ? 1080 : 1200;
  const height = isReel ? 1920 : isSquare ? 1080 : 675;

  return new ImageResponse(
    (
      <div
        style={{
          width: `${width}px`,
          height: `${height}px`,
          display: "flex",
          flexDirection: isReel || isSquare ? "column" : "row",
          justifyContent: "space-between",
          background: palette.bg,
          padding: isReel ? "96px 64px" : isSquare ? "58px 60px" : "52px 54px",
          color: "#ffffff",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: isReel || isSquare ? "100%" : coverDataUris.length > 0 ? "680px" : "100%",
            height: isReel ? "980px" : isSquare ? "520px" : "100%",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                alignSelf: "flex-start",
                padding: isReel ? "12px 26px" : "9px 22px",
                borderRadius: "999px",
                backgroundColor: palette.pillBg,
                border: `2px solid ${palette.pillBorder}`,
                fontSize: isReel ? 28 : 21,
                fontWeight: 800,
                letterSpacing: "1.4px",
                textTransform: "uppercase",
                marginBottom: isReel ? "36px" : "24px",
              }}
            >
              {category}
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontSize: isReel ? 74 : isSquare ? 64 : 50,
                fontWeight: 900,
                lineHeight: 1.12,
                letterSpacing: "-1px",
              }}
            >
              <span style={{ color: "#ffffff" }}>{line1}</span>
              {line2 ? <span style={{ color: palette.accent }}>{line2}</span> : null}
            </div>

            <div
              style={{
                display: "flex",
                width: "128px",
                height: "6px",
                borderRadius: "3px",
                backgroundColor: palette.accent,
                marginTop: isReel ? "32px" : "22px",
                marginBottom: isReel ? "36px" : "24px",
              }}
            />

            <div style={{ display: "flex", flexDirection: "column" }}>
              {bullets.map((b, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    marginBottom: isReel ? "22px" : "14px",
                    fontSize: isReel ? 34 : isSquare ? 30 : 26,
                    fontWeight: 700,
                    color: "#f8fafc",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      width: "12px",
                      height: "12px",
                      borderRadius: "999px",
                      backgroundColor: palette.accent,
                      marginRight: "16px",
                    }}
                  />
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </div>

          {!isReel && !isSquare ? (
            <div
              style={{
                display: "flex",
                alignSelf: "flex-start",
                alignItems: "center",
                justifyContent: "center",
                padding: "12px 28px",
                borderRadius: "14px",
                backgroundColor: palette.pillBg,
                border: `2px solid ${palette.pillBorder}`,
                fontSize: 24,
                fontWeight: 900,
                letterSpacing: "1.6px",
              }}
            >
              MANGAPULSE.CO
            </div>
          ) : null}
        </div>

        {coverDataUris.length > 0 ? (
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: isReel || isSquare ? "space-between" : "flex-end",
              width: isReel || isSquare ? "100%" : "410px",
              height: isReel ? "640px" : isSquare ? "330px" : "100%",
            }}
          >
            {coverDataUris.map((uri, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  width: isReel ? "295px" : isSquare ? "220px" : "178px",
                  height: isReel ? "430px" : isSquare ? "318px" : "262px",
                  borderRadius: "16px",
                  overflow: "hidden",
                  border: "2px solid rgba(255,255,255,0.28)",
                  boxShadow: "0 14px 32px rgba(0,0,0,0.5)",
                  marginLeft: isReel || isSquare ? "0px" : i === 0 ? "0px" : "-36px",
                  marginTop: !isReel && !isSquare ? (i === 1 ? "95px" : i === 2 ? "-85px" : "0px") : "0px",
                }}
              >
                <img
                  src={uri}
                  alt=""
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              </div>
            ))}
          </div>
        ) : null}

        {isReel || isSquare ? (
          <div
            style={{
              display: "flex",
              width: "100%",
              padding: isReel ? "24px 32px" : "18px 28px",
              borderRadius: "18px",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: palette.pillBg,
              border: `2px solid ${palette.pillBorder}`,
              fontSize: isReel ? 34 : 28,
              fontWeight: 900,
              letterSpacing: "1.5px",
            }}
          >
            FULL GUIDE &amp; TRACKER · MANGAPULSE.CO
          </div>
        ) : null}
      </div>
    ),
    {
      width,
      height,
      headers: {
        "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
      },
    }
  );
}
