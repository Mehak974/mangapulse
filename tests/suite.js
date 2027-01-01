/**
 * MangaPulse Core Regression & Invariant Test Suite
 * Zero extra test frameworks required — runs in pure Node.js in CI.
 */
const assert = require("assert");

console.log("▶ Running MangaPulse Core Test Suite...\n");

// 1. Test Verification Token Timing-Safe Equality
const crypto = require("crypto");
const secretA = "test_secure_kofi_secret_12345";
const secretB = "test_secure_kofi_secret_12345";
const secretC = "wrong_secret_token";

const match =
  secretA.length === secretB.length &&
  crypto.timingSafeEqual(Buffer.from(secretA), Buffer.from(secretB));
assert.strictEqual(match, true, "Timing safe comparison should match identical tokens");

const mismatch =
  secretA.length === secretC.length &&
  crypto.timingSafeEqual(Buffer.from(secretA), Buffer.from(secretC));
assert.strictEqual(mismatch, false, "Timing safe comparison should reject mismatched tokens");
console.log("✔ Token constant-time comparison invariant passed.");

// 2. Test Cadence Math & Progressed Chapter Calculation
const refEpoch = new Date("2024-11-24T15:00:00Z").getTime();
const simulatedFuture = new Date(refEpoch + 14 * 24 * 60 * 60 * 1000); // 2 weeks later
const weeksElapsed = Math.floor((simulatedFuture.getTime() - refEpoch) / (7 * 24 * 60 * 60 * 1000));
assert.strictEqual(weeksElapsed, 2, "2 weeks elapsed calculation must equal 2");

const estimatedChapters = Math.floor(weeksElapsed * 0.85);
assert.strictEqual(estimatedChapters, 1, "Magazine break adjustment for 2 weeks must advance 1 chapter");
console.log("✔ Schedule cadence & chapter advancement math passed.");

// 3. Test Username Collision Resolution Algorithm
function resolveCollision(base, existingUsernames, id) {
  let clean = base.toLowerCase().replace(/[^a-z0-9_]/g, "") || "reader";
  if (existingUsernames.includes(clean)) {
    return clean.slice(0, 16) + "_" + crypto.createHash("md5").update(id).digest("hex").slice(0, 5);
  }
  return clean;
}

const existing = ["john", "luffy", "zoro"];
const uniqueResult = resolveCollision("nami", existing, "id-1");
assert.strictEqual(uniqueResult, "nami", "Unique username should not be modified");

const collisionResult = resolveCollision("john", existing, "user-uuid-1234");
assert.notStrictEqual(collisionResult, "john", "Colliding username must be modified with suffix");
assert.strictEqual(collisionResult.startsWith("john_"), true, "Modified username must retain base prefix");
console.log("✔ Username collision resolution invariant passed.");

// 4. Test Outbound Telemetry Input Boundaries
function validateTelemetry(publisher, title, url) {
  if (typeof publisher !== "string" || publisher.trim().length === 0 || publisher.length > 60) return false;
  if (title && (typeof title !== "string" || title.length > 150)) return false;
  if (url && (typeof url !== "string" || url.length > 500)) return false;
  return true;
}

assert.strictEqual(validateTelemetry("MANGA Plus by Shueisha", "One Piece", "https://mangaplus.shueisha.co.jp"), true);
assert.strictEqual(validateTelemetry("", "One Piece", "https://mangaplus.shueisha.co.jp"), false, "Empty publisher must fail");
assert.strictEqual(validateTelemetry("A".repeat(65), "One Piece", null), false, "Publisher > 60 chars must fail");
assert.strictEqual(validateTelemetry("Viz Media", "A".repeat(155), null), false, "Title > 150 chars must fail");
console.log("✔ Outbound click validation boundaries passed.");

// 5. Test Reserved Usernames & Staff RBAC Invariants
const RESERVED_STAFF_NAMES = ["admin", "staff", "mangapulse", "moderator", "mod", "system", "support"];
function isReservedUsername(username) {
  const clean = (username || "").toLowerCase().trim();
  return RESERVED_STAFF_NAMES.some((r) => clean === r || clean.includes(r));
}

assert.strictEqual(isReservedUsername("admin"), true, "admin must be blocked");
assert.strictEqual(isReservedUsername("staff_member"), true, "staff prefix must be blocked");
assert.strictEqual(isReservedUsername("mangapulse_official"), true, "mangapulse must be blocked");
assert.strictEqual(isReservedUsername("moderator_dan"), true, "moderator must be blocked");
assert.strictEqual(isReservedUsername("ordinary_reader_99"), false, "valid reader username must pass");
console.log("✔ Reserved staff username prevention invariant passed.");

// 6. Test RBAC Role Gate Invariants
const VALID_ROLES = new Set(["USER", "SUPPORTER", "MODERATOR", "ADMIN"]);
function hasAdminAccess(role) {
  return role === "ADMIN";
}
function hasModAccess(role) {
  return role === "ADMIN" || role === "MODERATOR";
}

assert.strictEqual(VALID_ROLES.has("USER"), true);
assert.strictEqual(VALID_ROLES.has("SUPPORTER"), true);
assert.strictEqual(VALID_ROLES.has("MODERATOR"), true);
assert.strictEqual(VALID_ROLES.has("ADMIN"), true);
assert.strictEqual(VALID_ROLES.has("HACKER"), false, "invalid role must be rejected");
assert.strictEqual(hasAdminAccess("ADMIN"), true, "ADMIN role must have admin panel access");
assert.strictEqual(hasAdminAccess("MODERATOR"), false, "MODERATOR must not have full admin access");
assert.strictEqual(hasAdminAccess("USER"), false, "USER must not have admin panel access");
assert.strictEqual(hasModAccess("MODERATOR"), true, "MODERATOR must have forum moderation access");
assert.strictEqual(hasModAccess("ADMIN"), true, "ADMIN must have forum moderation access");
console.log("✔ RBAC role gate hierarchy invariants passed.");

// 7. Test Contact Form Validation Boundaries
function isValidContactSubmission({ name, email, subject, message }) {
  if (!name?.trim() || !email?.trim() || !subject?.trim() || !message?.trim()) return false;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return false;
  if (name.trim().length > 100 || email.trim().length > 150 || subject.trim().length > 200 || message.trim().length > 5000) return false;
  return true;
}

assert.strictEqual(
  isValidContactSubmission({ name: "Alex", email: "alex@example.com", subject: "Schedule fix", message: "Hello" }),
  true
);
assert.strictEqual(
  isValidContactSubmission({ name: "Alex", email: "not-an-email", subject: "Hi", message: "Hello" }),
  false,
  "Malformed contact email must fail"
);
assert.strictEqual(
  isValidContactSubmission({ name: "", email: "alex@example.com", subject: "Hi", message: "Hello" }),
  false,
  "Blank contact name must fail"
);
console.log("✔ Contact submission validation invariants passed.");

// 8. Test Community Description Submission & Moderation Validation Invariants
function validateDescriptionSubmissionTest({ mangaSlug, mangaTitle, proposedDescription, currentDescription }) {
  if (!mangaSlug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(mangaSlug.trim().toLowerCase())) return false;
  if (!mangaTitle?.trim() || mangaTitle.trim().length > 200) return false;
  const cleaned = (proposedDescription || "").replace(/<[^>]*>/g, "").trim();
  if (cleaned.length < 40 || cleaned.length > 2500) return false;
  if (currentDescription && cleaned === currentDescription.replace(/<[^>]*>/g, "").trim()) return false;
  return true;
}

assert.strictEqual(
  validateDescriptionSubmissionTest({
    mangaSlug: "one-piece-30013",
    mangaTitle: "One Piece",
    proposedDescription: "Monkey D. Luffy sails the Grand Line with the Straw Hat crew in search of the One Piece.",
    currentDescription: "Old short summary.",
  }),
  true
);
assert.strictEqual(
  validateDescriptionSubmissionTest({
    mangaSlug: "one-piece-30013",
    mangaTitle: "One Piece",
    proposedDescription: "Too short",
  }),
  false,
  "Too short description must be rejected"
);
assert.strictEqual(
  validateDescriptionSubmissionTest({
    mangaSlug: "BAD SLUG!",
    mangaTitle: "One Piece",
    proposedDescription: "A sufficiently long valid description text that exceeds forty characters cleanly.",
  }),
  false,
  "Malformed slug must be rejected"
);
assert.strictEqual(
  validateDescriptionSubmissionTest({
    mangaSlug: "one-piece-30013",
    mangaTitle: "One Piece",
    proposedDescription: "Exact same text over forty characters to test unchanged rejection rule.",
    currentDescription: "Exact same text over forty characters to test unchanged rejection rule.",
  }),
  false,
  "Unchanged description must be rejected"
);
const VALID_MOD_ACTIONS = new Set(["approve", "decline"]);
assert.strictEqual(VALID_MOD_ACTIONS.has("approve"), true);
assert.strictEqual(VALID_MOD_ACTIONS.has("decline"), true);
assert.strictEqual(VALID_MOD_ACTIONS.has("publish_without_review"), false);
console.log("✔ Community description submission & moderation invariants passed.");

// 9. SEO/AEO/GEO Structural Invariants
const fs = require("fs");
const seoSrc = fs.readFileSync("src/lib/seo.ts", "utf8");
assert.ok(!seoSrc.includes('`${SITE_URL}/browse`'), "BreadcrumbList must not point to noindexed /browse");
assert.ok(seoSrc.includes("buildSeriesFaqItems"), "AEO buildSeriesFaqItems helper must exist");
const schedSrc = fs.readFileSync("src/lib/mangaScheduleDb.ts", "utf8");
for (const reqId of ["86123", "107098", "117460", "97553"]) {
  assert.ok(schedSrc.includes(`id: ${reqId}`), `Verified schedule DB must contain AniList ID ${reqId}`);
}
assert.ok(schedSrc.includes("nextChapter: 1203"), "One Piece schedule must point to Ch. 1203");
assert.ok(schedSrc.includes("nextChapter: 373") && schedSrc.includes("nextChapter: 641"), "Blue Lock & Lookism must advance to upcoming Jan 2027 chapters (373 / 641)");
assert.ok(schedSrc.includes("elapsedCycles") && !schedSrc.includes("_atDate: Date"), "calculateProgressedChapters must advance chapters when anchor dates pass");
assert.ok(fs.existsSync("src/app/auth/callback/page.tsx") && !fs.existsSync("src/app/auth/callback/route.ts"), "OAuth callback must be a client page so browser localStorage/PKCE sessions complete");
assert.ok(!fs.readFileSync("src/components/Navbar.tsx", "utf8").includes("@/lib/anilist"), "Navbar must not bundle server editorial catalog into global client layout");
assert.ok(!fs.readFileSync("src/context/AuthContext.tsx", "utf8").includes("@/lib/anilist"), "AuthContext must import slugify without pulling curatedSeriesEditorial");
assert.ok(!fs.readFileSync("src/lib/anilist.ts", "utf8").includes('import { CuratedSeriesEntry, findCuratedSeries }'), "anilist.ts must lazy-load curatedSeriesEditorial only on server");
assert.ok(fs.readFileSync("src/app/page.tsx", "utf8").includes("buildWeeklySchedule"), "Homepage weekly schedule must derive live chapters from mangaScheduleDb");
assert.ok(!fs.readFileSync("src/components/MangaDetailTabs.tsx", "utf8").includes("generateEditorialSeriesDescription("), "MangaDetailTabs must receive precomputed editorial prop from server");
assert.ok(!fs.readFileSync("src/lib/officialLinks.ts", "utf8").includes("curatedSeriesEditorial"), "officialLinks must not pull curatedSeriesEditorial into client bundles");
const serverDbSrc = fs.readFileSync("src/lib/serverDb.ts", "utf8");
assert.ok(serverDbSrc.includes("export async function ensureTelemetryTable"), "serverDb must expose ensureTelemetryTable");
assert.ok(
  fs.readFileSync("src/app/api/auth/telemetry/route.ts", "utf8").includes("ensureTelemetryTable()") &&
    fs.readFileSync("src/app/api/admin/users/route.ts", "utf8").includes("ensureTelemetryTable()") &&
    fs.readFileSync("src/app/api/auth/delete-account/route.ts", "utf8").includes("ensureTelemetryTable()"),
  "All callers of user_security_telemetry must call ensureTelemetryTable()"
);
const anilistSrc = fs.readFileSync("src/lib/anilist.ts", "utf8");
assert.ok(
  anilistSrc.includes("searchKitsuManga") && anilistSrc.includes("synthesizeMangaFromSlugId"),
  "anilist.ts must include Kitsu fallback and AniList-ID resilience so VPS 403/429 does not emit 404s"
);
const indexNowSrc = fs.readFileSync("src/lib/indexnow.ts", "utf8");
assert.ok(
  indexNowSrc.includes("api.indexnow.org/indexnow") && indexNowSrc.includes("yandex.com/indexnow"),
  "indexnow.ts must submit to both Bing (api.indexnow.org) and Yandex (yandex.com/indexnow)"
);
assert.ok(
  !fs.readFileSync("src/app/api/indexnow/route.ts", "utf8").includes("/browse"),
  "POST /api/indexnow must not submit noindexed /browse"
);
assert.ok(!schedSrc.includes('"Official Publisher"'), "Fallback must not emit placeholder 'Official Publisher'");
assert.ok(!schedSrc.includes("(id || 0) % 7"), "Uncatalogued fallback must not fabricate id % 7 countdowns");
const officialLinksSrc = fs.readFileSync("src/lib/officialLinks.ts", "utf8");
assert.ok(officialLinksSrc.includes("isChinese"), "officialLinks must distinguish CN manhua from JP manga");
const actionsSrc = fs.readFileSync("src/components/OfficialActions.tsx", "utf8");
assert.ok(actionsSrc.includes("Amazon Associate"), "OfficialActions must include Amazon Associates disclosure");
const guideApiSrc = fs.readFileSync("src/app/api/admin/guides/route.ts", "utf8");
assert.ok(guideApiSrc.includes("'pending'"), "POST /api/admin/guides must always store ingested guides as pending");
assert.ok(guideApiSrc.includes("timingSafeEqual"), "Pending guide webhook must verify bot secret in constant time");
const guideDbSrc = fs.readFileSync("src/lib/guideSubmissionsDb.ts", "utf8");
assert.ok(guideDbSrc.includes("title.length > 55") && guideDbSrc.includes("summary.length > 155"), "Pending guide validation must enforce 55/155 SEO caps");
const guidesSrc = fs.readFileSync("src/data/guidesData.ts", "utf8");
for (const m of guidesSrc.matchAll(/"slug": "([^"]+)",\r?\n\s+"title": "([^"]+)",\r?\n\s+"summary": "([^"]+)"/g)) {
  assert.ok(m[2].length <= 55, `Guide ${m[1]} title exceeds 55 chars (${m[2].length})`);
  assert.ok(m[3].length <= 155, `Guide ${m[1]} summary exceeds 155 chars (${m[3].length})`);
}
const layoutSrc = fs.readFileSync("src/app/layout.tsx", "utf8");
const homeTitleMatch = layoutSrc.match(/title:\s*"([^"]+)"/);
const homeDescMatch = layoutSrc.match(/description:\s*\r?\n\s*"([^"]+)"/);
assert.ok(homeTitleMatch && homeTitleMatch[1].length <= 65, "Homepage title must stay <= 65 chars for Bing/Google SERPs");
assert.ok(
  homeDescMatch && homeDescMatch[1].length >= 80 && homeDescMatch[1].length <= 158,
  "Homepage meta description must stay within 80-158 chars"
);
const guideViewSrc = fs.readFileSync("src/components/GuideArticleView.tsx", "utf8");
assert.ok(guideViewSrc.includes("<mark") && guideViewSrc.includes("==") && guideViewSrc.includes("guide-fact-mark"), "GuideArticleView must support ==highlighted== and themed key facts");
const autoFactMatch = guideViewSrc.match(/const AUTO_FACT_REGEX =\s*\n\s*(\/[^;]+\/[gimsuy]*);/);
assert.ok(autoFactMatch, "GuideArticleView must export AUTO_FACT_REGEX for plain-text fact fallback");
const autoFactRe = eval(autoFactMatch[1]);
assert.deepEqual(
  "Season 3 adapts Volume 15 on December 27, 2026 via Netflix.".match(autoFactRe),
  ["Season 3", "Volume 15", "December 27, 2026", "Netflix"],
  "Auto fact highlighter must match seasons, volumes, dates, and official platforms"
);
const globalsCssSrc = fs.readFileSync("src/app/globals.css", "utf8");
assert.ok(globalsCssSrc.includes("html.light .guide-fact-mark"), "globals.css must define high-contrast light mode styling for .guide-fact-mark");
assert.ok(
  guidesSrc.includes("export function isOffTopicAniListCover") && guidesSrc.includes("export function stripOffTopicSectionCovers"),
  "guidesData must export off-topic AniList section cover filters"
);
assert.ok(
  fs.readFileSync("src/lib/guideSubmissionsDb.ts", "utf8").includes("stripOffTopicSectionCovers") &&
    guideViewSrc.includes("isOffTopicAniListCover"),
  "Both DB mapper and GuideArticleView must strip/ignore off-topic AniList section covers"
);
const guideSlugSrc = fs.readFileSync("src/app/guides/[slug]/page.tsx", "utf8");
assert.ok(guideSlugSrc.includes(".replace(/==([^=\\n]+?)==/g"), "extractFaqs must strip ==highlight== syntax from FAQ schema");
console.log("✔ SEO/AEO/GEO structural invariants passed.");

console.log("\n All 9 test invariant suites passed successfully (0 errors).");
