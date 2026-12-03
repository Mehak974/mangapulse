/**
 * IndexNow Protocol Integration for Instant Search Engine Indexing (Bing, Yandex, Naver, Seznam)
 * Protocol spec: https://www.indexnow.org/documentation
 */

export const INDEXNOW_KEY = process.env.INDEXNOW_KEY || "40069cbafd524aad8b8122fa03974357";
export const INDEXNOW_HOST = process.env.INDEXNOW_HOST || "www.mangapulse.co";

export interface IndexNowResult {
  success: boolean;
  status: number;
  message: string;
  submittedCount: number;
}

/**
 * Submits a list of URLs to the IndexNow API for instant indexing.
 * @param urls Array of absolute URLs (up to 10,000 per request)
 */
export async function submitToIndexNow(urls: string[]): Promise<IndexNowResult> {
  if (!urls || urls.length === 0) {
    return {
      success: true,
      status: 200,
      message: "No URLs provided to submit",
      submittedCount: 0,
    };
  }

  // Deduplicate and filter valid HTTP/HTTPS URLs
  const cleanUrls = Array.from(new Set(urls))
    .filter((u) => u && (u.startsWith("http://") || u.startsWith("https://")))
    .slice(0, 10000);

  const payload = {
    host: INDEXNOW_HOST,
    key: INDEXNOW_KEY,
    keyLocation: `https://${INDEXNOW_HOST}/${INDEXNOW_KEY}.txt`,
    urlList: cleanUrls,
  };

  try {
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "User-Agent": "MangaPulse-IndexNow/1.0",
      },
      body: JSON.stringify(payload),
    });

    // IndexNow returns 200 (OK) or 202 (Accepted)
    const isOk = res.ok || res.status === 200 || res.status === 202;

    return {
      success: isOk,
      status: res.status,
      message: res.statusText || (isOk ? "URLs submitted successfully to IndexNow" : "IndexNow error"),
      submittedCount: cleanUrls.length,
    };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error("IndexNow submission network exception:", msg);
    return {
      success: false,
      status: 500,
      message: msg,
      submittedCount: 0,
    };
  }
}

/**
 * No-op on live user requests to prevent HTTP 429 rate limits on api.indexnow.org.
 * Newly discovered and updated canonical URLs are batch-submitted daily by /api/cron/release-bot.
 */
export function indexDiscoveredPages(_urls: (string | null | undefined)[]): void {
  // Intentionally disabled per-request firing; handled in daily batch cron.
}
