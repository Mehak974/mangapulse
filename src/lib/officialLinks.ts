import { MangaItem, OfficialLink } from "@/types/manga";
import { getSeriesAffiliateOverride } from "@/data/affiliateOverrides";
import { getVerifiedSchedule } from "@/lib/mangaScheduleDb";
import { findCuratedSeries } from "@/data/curatedSeriesEditorial";

/**
 * Generates verified 100% legal official action links for any manga, manhwa, or manhua series.
 * Zero piracy links — strictly official publishers, simulpub services, and licensed stores.
 */
export function getOfficialLinksForManga(manga: Partial<MangaItem>): OfficialLink[] {
  const links: OfficialLink[] = [];
  const title = manga.title?.english || manga.title?.romaji || manga.displayTitle || "";
  const encodedTitle = encodeURIComponent(title);
  const isKorean = manga.countryOfOrigin === "KR";
  const isChinese = manga.countryOfOrigin === "CN";
  const amazonTag = process.env.NEXT_PUBLIC_AMAZON_AFFILIATE_TAG || "mangapulse-20";
  const customAffiliate = getSeriesAffiliateOverride(manga.slug, manga.id, title);

  const verified = getVerifiedSchedule(manga.id, title, manga.status, manga.chapters, manga.slug);
  const curated = findCuratedSeries(manga.slug, manga.id);
  const hint = `${verified.publisher || ""} ${verified.magazine || ""} ${curated?.publication || ""} ${curated?.simulpubGuide || ""}`.toLowerCase();

  if (isChinese) {
    // ── CHINESE MANHUA / DIGITAL COMICS ──
    links.push({
      name: "Webnovel Official",
      url: `https://www.webnovel.com/search?keywords=${encodedTitle}&utm_source=mangapulse&utm_medium=referral&utm_campaign=tracker`,
      badge: "Official Manhua Portal",
      type: "free",
      icon: "webnovel",
    });

    links.push({
      name: "Tapas Community & Comics",
      url: `https://tapas.io/search?q=${encodedTitle}&utm_source=mangapulse&utm_medium=referral&utm_campaign=tracker`,
      badge: "Licensed Digital Comics",
      type: "subscription",
      icon: "tapas",
    });

    const amazonUrl = customAffiliate?.amazonUrl
      ? customAffiliate.amazonUrl
      : `https://www.amazon.com/s?k=${encodedTitle}+manhua&i=stripbooks&tag=${amazonTag}`;

    links.push({
      name: "Amazon Books & Kindle",
      url: amazonUrl,
      badge: customAffiliate?.badge || "Paperback & Kindle",
      type: "purchase",
      icon: "amazon",
      isAffiliate: true,
    });
  } else if (isKorean) {
    // ── KOREAN MANHWA / WEBTOON PUBLISHERS ──
    const hasSpecificKr = /webtoon|naver|tapas|tappytoon|lezhin|manta/.test(hint);

    if (!hasSpecificKr || /webtoon|naver/.test(hint)) {
      links.push({
        name: "WEBTOON Official",
        url: `https://www.webtoons.com/en/search?keyword=${encodedTitle}&utm_source=mangapulse&utm_medium=referral&utm_campaign=tracker`,
        badge: "Official English Webtoon",
        type: "free",
        icon: "webtoon",
      });
    }

    if (!hasSpecificKr || /tapas/.test(hint)) {
      links.push({
        name: "Tapas Community & Comics",
        url: `https://tapas.io/search?q=${encodedTitle}&utm_source=mangapulse&utm_medium=referral&utm_campaign=tracker`,
        badge: "Licensed Digital Simulpub",
        type: "subscription",
        icon: "tapas",
      });
    }

    if (!hasSpecificKr || /tappytoon/.test(hint)) {
      links.push({
        name: "Tappytoon",
        url: `https://www.tappytoon.com/en/search?q=${encodedTitle}&utm_source=mangapulse&utm_medium=referral&utm_campaign=tracker`,
        badge: "Official Translation",
        type: "free",
        icon: "tappytoon",
      });
    }

    if (!hasSpecificKr || /lezhin/.test(hint)) {
      links.push({
        name: "Lezhin Comics",
        url: `https://www.lezhin.com/en/search?q=${encodedTitle}&utm_source=mangapulse&utm_medium=referral&utm_campaign=tracker`,
        badge: "Official Webtoon License",
        type: "free",
        icon: "lezhin",
      });
    }

    if (!hasSpecificKr || /manta/.test(hint)) {
      links.push({
        name: "Manta Comics",
        url: `https://manta.net/en/search?keyword=${encodedTitle}&utm_source=mangapulse&utm_medium=referral&utm_campaign=tracker`,
        badge: "Official Subscription Simulpub",
        type: "subscription",
        icon: "manta",
      });
    }

    const amazonUrl = customAffiliate?.amazonUrl
      ? customAffiliate.amazonUrl
      : `https://www.amazon.com/s?k=${encodedTitle}+manhwa&i=stripbooks&tag=${amazonTag}`;

    links.push({
      name: "Amazon Books & Kindle",
      url: amazonUrl,
      badge: customAffiliate?.badge || "Paperback & Kindle",
      type: "purchase",
      icon: "amazon",
      isAffiliate: true,
    });
  } else {
    // ── JAPANESE MANGA PUBLISHERS ──
    const hasSpecificJp =
      /shueisha|manga plus|shonen jump|jump\+|viz|kodansha|k manga|bookwalker|kadokawa|yen press|seven seas|square enix|manga up/.test(
        hint
      );

    if (!hasSpecificJp || /shueisha|manga plus|shonen jump|jump\+/.test(hint)) {
      links.push({
        name: "MANGA Plus by Shueisha",
        url: `https://mangaplus.shueisha.co.jp/search_result?keyword=${encodedTitle}&utm_source=mangapulse&utm_medium=referral&utm_campaign=tracker`,
        badge: "Free Official Latest Chapters",
        type: "free",
        icon: "shueisha",
      });
    }

    if (!hasSpecificJp || /viz|shonen jump|shonen sunday|shojo beat|viz signature/.test(hint)) {
      links.push({
        name: "Viz Media (Shonen Jump)",
        url: `https://www.viz.com/search?search=${encodedTitle}&utm_source=mangapulse&utm_medium=referral&utm_campaign=tracker`,
        badge: "Official Digital Library",
        type: "subscription",
        icon: "viz",
      });
    }

    if (!hasSpecificJp || /kodansha|k manga|bessatsu|weekly shonen magazine/.test(hint)) {
      links.push({
        name: "Kodansha K Manga",
        url: `https://kmanga.kodansha.com/search?keyword=${encodedTitle}&utm_source=mangapulse&utm_medium=referral&utm_campaign=tracker`,
        badge: "Official Kodansha Simulpub",
        type: "free",
        icon: "kodansha",
      });
    }

    if (!hasSpecificJp || /bookwalker|kadokawa|yen press|seven seas|square enix/.test(hint)) {
      links.push({
        name: "BookWalker Global",
        url: `https://global.bookwalker.jp/search/?word=${encodedTitle}&utm_source=mangapulse&utm_medium=referral`,
        badge: "Official Digital eBook",
        type: "purchase",
        icon: "bookwalker",
      });
    }

    const amazonUrl = customAffiliate?.amazonUrl
      ? customAffiliate.amazonUrl
      : `https://www.amazon.com/s?k=${encodedTitle}+manga&i=stripbooks&tag=${amazonTag}`;

    links.push({
      name: "Amazon Books & Kindle",
      url: amazonUrl,
      badge: customAffiliate?.badge || "Paperback & Kindle",
      type: "purchase",
      icon: "amazon",
      isAffiliate: true,
    });
  }

  return links;
}
