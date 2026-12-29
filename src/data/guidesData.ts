export interface GuideArticle {
  slug: string;
  title: string;
  summary: string;
  category: "Industry Guide" | "Reading Guide" | "Platform Comparison" | "Series Analysis" | "Industry Analysis";
  author: string;
  publishedAt: string;
  lastVerified?: string;
  readTime: string;
  coverImage: string;
  tags: string[];
  relatedSlugs?: string[];
  event?: {
    name: string;
    description: string;
    startDate: string;
    endDate: string;
    locationName: string;
    addressLocality: string;
    addressRegion: string;
    addressCountry: string;
    isAccessibleForFree?: boolean;
    organizer?: {
      name: string;
      url?: string;
    };
    performers?: string[];
    offerUrl?: string;
    offerValidFrom?: string;
  };
  sections: {
    heading: string;
    subheadings?: {
      title: string;
      body: string[];
    }[];
    body?: string[];
    callout?: {
      title: string;
      text: string;
    };
    table?: {
      headers: string[];
      rows: string[][];
    };
    image?: {
      src: string;
      alt: string;
      caption?: string;
      layout?: "banner" | "cover";
      href?: string;
    };
  }[];
}

export const EDITORIAL_GUIDES: GuideArticle[] = [
  {
    "slug": "jump-festa-2027-schedule-stream-times",
    "title": "Jump Festa 2027 Recap: Stage Lineup & Trailers",
    "summary": "Jump Festa 2027 ran Dec 19–20 at Makuhari Messe. Full Super Stage schedule archive, Jump Channel replays, and how to catch up on featured Jump series.",
    "category": "Industry Guide",
    "author": "Mahir Tariq",
    "publishedAt": "December 7, 2026",
    "lastVerified": "December 26, 2026",
    "readTime": "9 min read",
    "coverImage": "/images/guides/jump-festa-2027-hero.png",
    "tags": [
      "Jump Festa 2027",
      "Kagurabachi",
      "One Piece",
      "Chainsaw Man",
      "Jujutsu Kaisen",
      "Dandadan",
      "Shonen Jump"
    ],
    "relatedSlugs": [
      "winter-2027-anime-release-dates-read-manga",
      "crunchyroll-manga-december-2026-expansion-print-releases",
      "one-piece-final-saga-reading-guide"
    ],
    "event": {
      "name": "Jump Festa 2027",
      "description": "Shueisha's 28th annual Jump Festa fan event featuring 34 stage programs across Jump Super Stage, Jump Studio, and Jump Station Online, streamed live on Jump Channel.",
      "startDate": "2026-12-19T09:00:00+09:00",
      "endDate": "2026-12-20T17:35:00+09:00",
      "locationName": "Makuhari Messe",
      "addressLocality": "Chiba",
      "addressRegion": "Chiba Prefecture",
      "addressCountry": "JP",
      "isAccessibleForFree": true,
      "organizer": {
        "name": "Shueisha",
        "url": "https://www.shueisha.co.jp"
      },
      "performers": [
        "Taihi Kimura",
        "Tomokazu Seki",
        "Kikunosuke Toya",
        "Mayumi Tanaka",
        "Kazuya Nakai"
      ],
      "offerUrl": "https://www.youtube.com/@jumpchannel",
      "offerValidFrom": "2026-12-01T00:00:00+09:00"
    },
    "sections": [
      {
        "heading": "Quick Answer: Jump Festa 2027 Event Recap & Panels",
        "body": [
          "Jump Festa 2027—Shueisha's 28th annual Shonen Jump fan showcase—took place **December 19–20, 2026** at Makuhari Messe in Chiba, Japan, streaming the main stages free via Jump Channel on YouTube.",
          "Below is the full stage archive, where to watch official trailers and replays, and chapter catch-up guides for every headlining series."
        ],
        "table": {
          "headers": [
            "Event Detail",
            "Confirmed Info"
          ],
          "rows": [
            [
              "Dates",
              "Saturday, December 19, and Sunday, December 20, 2026"
            ],
            [
              "Venue",
              "Makuhari Messe, Chiba, Japan (Halls 1–9 and 11)"
            ],
            [
              "Hours",
              "9:00 AM to 5:00 PM JST (last entry 4:30 PM)"
            ],
            [
              "Watch Online",
              "Free on the official [Jump Channel on YouTube](https://www.youtube.com/@jumpchannel)"
            ],
            [
              "Super Stage",
              "15 titles (8 on Saturday, 7 on Sunday)"
            ],
            [
              "Opening Stage",
              "[Kagurabachi](/release-date/kagurabachi-169355), Sat Dec 19, 11:40–12:10 JST"
            ],
            [
              "Chainsaw Man Stage",
              "[Chainsaw Man](/release-date/chainsaw-man-105778), Sun Dec 20, 12:25–12:55 JST, with Kikunosuke Toya (Denji)"
            ],
            [
              "Closing Stage",
              "[ONE PIECE](/release-date/one-piece-30013), Sun Dec 20, 16:45–17:35 JST (extended 50-minute slot)"
            ]
          ]
        }
      },
      {
        "heading": "What Is Jump Festa 2027?",
        "image": {
          "src": "/images/guides/jump-festa-2027-stages.png",
          "alt": "Diagram showing 34 Jump Festa 2027 programs split across Jump Super Stage (15), Jump Studio (10), and Jump Station Online (9)",
          "caption": "Jump Festa 2027 spans 34 programs across three stages and five Shueisha manga magazines."
        },
        "body": [
          "Jump Festa is a two-day fan event run by Shueisha. The 2027 edition is the 28th and covers five Shueisha publications: **Weekly Shonen Jump**, **Shonen Jump+**, **V Jump**, **Jump SQ.**, and **Saikyo Jump**.",
          "It brings **34 programs** across three stages: **Jump Super Stage** (15 headline panels with voice actors and staff), **Jump Studio** (10 focused anime programs), and **Jump Station Online** (9 programs made for online viewing).",
          "**Attending in person:** Admission is free through an advance lottery, and watching a Super Stage live requires a separate stage ticket. Lottery results are scheduled for around December 11. The venue uses Makuhari Messe Halls 1–9 and 11, a short walk from Kaihin-Makuhari Station on the JR Keiyo Line."
        ]
      },
      {
        "heading": "Full Jump Super Stage Schedule (With Local Time Zones)",
        "image": {
          "src": "/images/guides/jump-festa-2027-timeline.png",
          "alt": "Two-day timeline showing Saturday December 19 and Sunday December 20 Jump Super Stage panel slots in JST",
          "caption": "All 15 Jump Super Stage slots in Japan Standard Time, anchored by Kagurabachi opening Day 1 and One Piece closing Day 2."
        },
        "body": [
          "All times below are Japan Standard Time (JST) from the official schedule, converted for common regions. **US times fall on the previous evening for most stages**, so check the day column carefully before setting alarms.",
          "**Saturday, December 19 (JST)** opens Day 1 with *Kagurabachi* and wraps up with *Naruto*. **Sunday, December 20 (JST)** opens with *Haikyu!!* and closes with an extended 50-minute *ONE PIECE* presentation."
        ],
        "table": {
          "headers": [
            "Day & Stage",
            "JST",
            "UTC / UK",
            "US Eastern",
            "US Pacific",
            "India (IST)"
          ],
          "rows": [
            [
              "Sat: Kagurabachi",
              "11:40–12:10",
              "02:40",
              "Fri 9:40 PM",
              "Fri 6:40 PM",
              "8:10 AM"
            ],
            [
              "Sat: Oblivion Battery",
              "12:25–12:55",
              "03:25",
              "Fri 10:25 PM",
              "Fri 7:25 PM",
              "8:55 AM"
            ],
            [
              "Sat: The Prince of Tennis II",
              "13:10–13:40",
              "04:10",
              "Fri 11:10 PM",
              "Fri 8:10 PM",
              "9:40 AM"
            ],
            [
              "Sat: World Trigger",
              "13:55–14:25",
              "04:55",
              "Fri 11:55 PM",
              "Fri 8:55 PM",
              "10:25 AM"
            ],
            [
              "Sat: Sakamoto Days",
              "14:40–15:10",
              "05:40",
              "Sat 12:40 AM",
              "Fri 9:40 PM",
              "11:10 AM"
            ],
            [
              "Sat: Jujutsu Kaisen",
              "15:25–15:55",
              "06:25",
              "Sat 1:25 AM",
              "Fri 10:25 PM",
              "11:55 AM"
            ],
            [
              "Sat: My Hero Academia",
              "16:10–16:40",
              "07:10",
              "Sat 2:10 AM",
              "Fri 11:10 PM",
              "12:40 PM"
            ],
            [
              "Sat: Naruto",
              "16:55–17:25",
              "07:55",
              "Sat 2:55 AM",
              "Fri 11:55 PM",
              "1:25 PM"
            ],
            [
              "Sun: Haikyu!!",
              "11:40–12:10",
              "02:40",
              "Sat 9:40 PM",
              "Sat 6:40 PM",
              "8:10 AM"
            ],
            [
              "Sun: Chainsaw Man",
              "12:25–12:55",
              "03:25",
              "Sat 10:25 PM",
              "Sat 7:25 PM",
              "8:55 AM"
            ],
            [
              "Sun: Dandadan",
              "13:10–13:40",
              "04:10",
              "Sat 11:10 PM",
              "Sat 8:10 PM",
              "9:40 AM"
            ],
            [
              "Sun: Spy x Family",
              "13:55–14:25",
              "04:55",
              "Sat 11:55 PM",
              "Sat 8:55 PM",
              "10:25 AM"
            ],
            [
              "Sun: Demon Slayer",
              "14:40–15:10",
              "05:40",
              "Sun 12:40 AM",
              "Sat 9:40 PM",
              "11:10 AM"
            ],
            [
              "Sun: Akane-banashi",
              "15:25–15:55",
              "06:25",
              "Sun 1:25 AM",
              "Sat 10:25 PM",
              "11:55 AM"
            ],
            [
              "Sun: ONE PIECE (50 min)",
              "16:45–17:35",
              "07:45",
              "Sun 2:45 AM",
              "Sat 11:45 PM",
              "1:15 PM"
            ]
          ]
        },
        "callout": {
          "title": "Other Time Zones",
          "text": "UK time equals UTC in December. From UTC, add 9 hours for Japan, 8 hours for the Philippines and Singapore, 5 hours for Pakistan, 7 hours for Thailand and Vietnam, and 11 hours for Sydney."
        }
      },
      {
        "heading": "Jump Studio and Jump Station Online Lineup",
        "body": [
          "**Jump Studio** features 10 focused anime programs across Saturday and Sunday. All 10 confirmed slots:",
          "**Saturday, Dec 19 (JST):** Phantom Busters (11:40), Girl meets Rock! (12:50), Kaiju No. 8 (14:00), Nue's Exorcist (15:10), Kindergarten WARS (16:20).",
          "**Sunday, Dec 20 (JST):** REBORN! (11:40), MASHLE: MAGIC AND MUSCLES (12:50), WITCH WATCH (14:00), BLEACH (15:10), Dark Gathering (16:20).",
          "**Jump Station Online** features 9 digital programs made for online viewing (including *Black Clover* reported among the lineup); check the official Jump Festa site closer to event weekend for exact stream windows."
        ]
      },
      {
        "heading": "How to Watch the Livestream Free",
        "body": [
          "All three stages stream live and free, with no ticket needed, on Shueisha's official **[Jump Channel on YouTube](https://www.youtube.com/@jumpchannel)**. Jump Festa's official website is also expected to embed the broadcast.",
          "**Tips before tuning in:** Subscribe to Jump Channel and turn on live notifications ahead of Dec 19, set alarms in your local time zone using the table above, and expect Japanese audio without reliable live English subtitles—official English press announcements and trailers usually follow within hours. Keep an eye on the official site for the limited-time Jump Festa Channel stream links on the day."
        ]
      },
      {
        "heading": "What to Expect, Title by Title",
        "body": [
          "Status key: **Confirmed** = officially announced · **Expected** = hinted or projected by press/staff · **Rumor** = fan/community speculation.",
          "**Kagurabachi (Sat Dec 19, 11:40 JST):** **Confirmed:** *Kagurabachi* opens the entire Super Stage weekend in its Super Stage debut. Confirmed guests include Taihi Kimura (Chihiro), Tomokazu Seki (Kunishige), Katsuyuki Konishi (Togo), Yuichi Nakamura (Soshiro), Miku Ito (Hinao), and Miyari Nemoto (Char), alongside the officially scheduled **April 2027** anime adaptation from CygamesPictures / Cypic. **Expected:** A new showcase trailer and broadcast roll-out details. Track the manga on our [Kagurabachi countdown](/release-date/kagurabachi-169355).",
          "**Chainsaw Man (Sun Dec 20, 12:25 JST):** **Confirmed:** Kikunosuke Toya (Denji) headlines the guest lineup, and the official account confirmed new **Assassins Arc** anime information will be revealed on Dec 20. **Expected:** A full trailer and broadcast format/release window (follow-up to the *Reze Arc* film). **Rumor:** With the manga concluded, fans are also watching for hints about creator Tatsuki Fujimoto's next project. Catch up with our [Chainsaw Man reading guide](/guides/chainsaw-man-reading-order-and-release-guide).",
          "**ONE PIECE (Sun Dec 20, 16:45 JST):** **Confirmed:** The closing 50-minute Super Stage features all 10 Straw Hat voice actors, including Mayumi Tanaka (Luffy) and Kazuya Nakai (Zoro), with *One Piece Film: God Valley* already slated for **Summer 2027** during One Piece Day '26. **Expected:** First major footage, key visuals, or release timing for *God Valley*, plus 2027 manga/Elbaph anime updates. Catch up with our [One Piece Final Saga reading guide](/guides/one-piece-final-saga-reading-guide).",
          "**Jujutsu Kaisen (Sat Dec 19, 15:25 JST):** **Confirmed:** Cast members including Junya Enoki and Mikako Komatsu appear on Day 1, and Season 4 (*The Culling Game Part 2*) is officially announced. **Expected:** Premiere window and key visual details for Part 2. Catch up with our [Jujutsu Kaisen guide](/guides/jujutsu-kaisen-manga-continuation-and-culling-game-guide).",
          "**Dandadan (Sun Dec 20, 13:10 JST):** **Confirmed:** Season 3 was confirmed for 2027 at last year's Jump Festa. **Expected:** A fresh teaser trailer or seasonal premiere window. Catch up with our [Dandadan guide](/guides/dandadan-manga-guide-and-simulpub-timing).",
          "**Spy x Family (Sun Dec 20, 13:55 JST):** **Confirmed:** Season 4 and a second film are announced for 2027 with no firm dates yet. **Expected:** Release window updates or a new visual. Catch up with our [Spy x Family guide](/guides/spy-x-family-complete-arc-roadmap-and-canon-timeline).",
          "**Other Super Stage panels to watch:** [Sakamoto Days](/release-date/sakamoto-days-125828), [Akane-banashi](/release-date/akane-banashi-144866) (ahead of Season 2 in Jan 2027), *Demon Slayer* (hopes for news on the next *Infinity Castle* film), *Haikyu!!*, *Naruto*, *My Hero Academia*, *World Trigger*, *Oblivion Battery*, and *The Prince of Tennis II*."
        ]
      },
      {
        "heading": "What Was Announced at Last Year's Jump Festa",
        "body": [
          "Looking back at last year's event (December 20–21, 2025) shows the scale of news Jump Festa typically drops: *Chainsaw Man* confirmed the *International Assassins Arc* anime with a teaser, *Sakamoto Days* announced Season 2, *Dandadan* confirmed Season 3 for 2027, *One Piece* dated the Elbaph anime arc for April 5, 2026, and *Blue Box* announced Season 2 for fall 2026.",
          "Jump Festa rarely surprises with full episodes on the spot—expect **official greenlights, key visuals, teasers, and 2027 release windows**."
        ]
      },
      {
        "heading": "Catch Up Before the Event",
        "body": [
          "Jump ahead of spoilers before the livestream hits on Dec 19–20:",
          "• **[Chainsaw Man Reading Guide](/guides/chainsaw-man-reading-order-and-release-guide)** — full arc timeline and anime continuation.",
          "• **[One Piece Final Saga Guide](/guides/one-piece-final-saga-reading-guide)** — Egghead to Elbaph roadmap + live [One Piece countdown](/release-date/one-piece-30013).",
          "• **[Dandadan Manga Guide](/guides/dandadan-manga-guide-and-simulpub-timing)** — where to start after the anime + [live countdown](/release-date/dandadan-132029).",
          "• **[Jujutsu Kaisen Guide](/guides/jujutsu-kaisen-manga-continuation-and-culling-game-guide)** — Culling Game breakdown before Season 4 news.",
          "• **[Spy x Family Guide](/guides/spy-x-family-complete-arc-roadmap-and-canon-timeline)** — start at Chapter 88 before Season 4.",
          "• **[Legal Manga Simulpub Guide](/guides/official-manga-simulpub-guide-2026)** & **[Winter 2027 Anime Release Dates](/guides/winter-2027-anime-release-dates-read-manga)**."
        ]
      },
      {
        "heading": "Frequently Asked Questions",
        "body": [
          "**When is Jump Festa 2027?** December 19–20, 2026, at Makuhari Messe in Chiba, Japan.",
          "**Can I watch Jump Festa 2027 online for free?** Yes. The stages stream live and free on the official Jump Channel on YouTube.",
          "**What time does the One Piece stage start?** Sunday, December 20, 16:45 JST. That's 7:45 AM UK time, 2:45 AM US Eastern on Sunday, 11:45 PM US Pacific on Saturday night, and 1:15 PM IST.",
          "**What time is the Kagurabachi stage?** Saturday, December 19, 11:40 JST, which is Friday 9:40 PM US Eastern, Friday 6:40 PM US Pacific, 2:40 AM UK, and 8:10 AM IST.",
          "**Is there a Chainsaw Man announcement at Jump Festa 2027?** Yes, a Super Stage panel is set for Sunday Dec 20 at 12:25 JST, and the official account confirmed new Assassins Arc information will be revealed.",
          "**Do I need a ticket to watch the Jump Festa livestream?** No. Advance lottery tickets are only required for in-person entry at Makuhari Messe.",
          "**Will the livestream have English subtitles?** Not reliably on the live broadcast. English news posts and translated trailers usually follow within hours.",
          "**Will this guide be updated during the event?** Yes. We will update confirmed trailers, release dates, and stage reveals here as each Jump Super Stage concludes."
        ]
      }
    ]
  },
  {
    "slug": "winter-2027-anime-release-dates-read-manga",
    "title": "Winter 2027 Anime Dates & Manga Guide",
    "summary": "Winter 2027 anime premiere dates and exact chapters to start reading legally for Akane-banashi S2, Mashle S3, Shangri-La Frontier S3, and more.",
    "category": "Reading Guide",
    "author": "Mahir Tariq",
    "publishedAt": "December 7, 2026",
    "lastVerified": "December 7, 2026",
    "readTime": "10 min read",
    "coverImage": "/images/guides/winter-2027-anime-hero.png",
    "tags": [
      "Winter 2027 Anime",
      "Akane-banashi",
      "MASHLE",
      "Shangri-La Frontier",
      "Hirayasumi",
      "Sekiro No Defeat",
      "Crunchyroll"
    ],
    "relatedSlugs": [
      "jump-festa-2027-schedule-stream-times",
      "crunchyroll-manga-december-2026-expansion-print-releases",
      "official-manga-simulpub-guide-2026"
    ],
    "sections": [
      {
        "heading": "Quick Answer: Winter 2027 Premieres & Manga Starting Points",
        "body": [
          "Winter 2027 brings a strong mix of returning shonen hits and viral new adaptations. When one hooks you, the manga is usually where the story continues—and several of these series are already available in English.",
          "This guide tracks every confirmed premiere date, which five shows you can see early in theaters on **December 14**, and the exact chapter or volume to start reading legally."
        ],
        "table": {
          "headers": [
            "Show",
            "Premiere",
            "Manga Starting Point",
            "Official English Manga"
          ],
          "rows": [
            [
              "The Guy She Was Interested In Wasn't a Guy at All",
              "Jan 8 (Crunchyroll)",
              "Volume 1",
              "Yen Press (Vols 1–4)"
            ],
            [
              "Akane-banashi Season 2",
              "Jan 9 (Japan TV)",
              "Chapter 30–31 (Vol 4)",
              "Viz & MANGA Plus"
            ],
            [
              "MASHLE Season 3",
              "Jan 9 (Crunchyroll)",
              "Chapter 75 (Vol 9)",
              "Viz (Complete — 18 vols)"
            ],
            [
              "Shangri-La Frontier Season 3",
              "Jan 10 (Crunchyroll)",
              "Chapter 127 (Vol 14)",
              "Kodansha USA & K Manga"
            ],
            [
              "The World's Finest Assassin Season 2",
              "January 2027 (TBA)",
              "Light novel & manga",
              "Yen Press"
            ],
            [
              "Hirayasumi",
              "January 2027 (Netflix)",
              "Volume 1 (Complete manga)",
              "Viz Media"
            ],
            [
              "Sekiro: No Defeat",
              "January 2027 (Crunchyroll)",
              "Based on video game",
              "N/A"
            ]
          ]
        }
      },
      {
        "heading": "Dec 14: Crunchyroll Anime Nights Theater Sneak Peek",
        "image": {
          "src": "/images/guides/winter-2027-theaters.png",
          "alt": "Movie theater screen displaying five Winter 2027 anime preview panels for Crunchyroll Anime Nights on December 14",
          "caption": "Five Winter 2027 titles screen early in US and Canadian theaters on Monday, December 14 at 7 PM local time."
        },
        "body": [
          "On **Monday, December 14 at 7:00 PM local time**, select theaters across the US and Canada will screen early Episode 1 previews of five January 2027 premieres in Japanese with English subtitles, for one night only:",
          "• *Shangri-La Frontier* Season 3",
          "• *MASHLE: MAGIC AND MUSCLES* Season 3 (Tri-Magicathlon Divine Visionary Final Exam Arc)",
          "• *The World's Finest Assassin* Season 2",
          "• *Sekiro: No Defeat*",
          "• *The Guy She Was Interested In Wasn't a Guy at All*",
          "Tickets are listed via [Crunchyroll's official Anime Nights announcement](https://www.crunchyroll.com/news/announcements/2026/11/30/crunchyroll-anime-nights-december-sneak-peek-tickets-on-sale). Note that *Akane-banashi* Season 2 and *Hirayasumi* are **not** included in the Dec 14 theater screenings."
        ]
      },
      {
        "heading": "Confirmed Broadcast Times by Region",
        "body": [
          "Below are the confirmed Japanese broadcast times converted into UK, US, and India time zones. Streaming platforms occasionally add a 30–60 minute delay, so double-check your app on launch day."
        ],
        "table": {
          "headers": [
            "Show",
            "Date (JST)",
            "UTC / UK",
            "US Eastern",
            "US Pacific",
            "India (IST)"
          ],
          "rows": [
            [
              "The Guy She Was Interested In...",
              "Fri Jan 8, 11:00 PM",
              "2:00 PM",
              "9:00 AM",
              "6:00 AM",
              "7:30 PM"
            ],
            [
              "Akane-banashi Season 2",
              "Sat Jan 9, 11:30 PM",
              "2:30 PM",
              "9:30 AM",
              "6:30 AM",
              "8:00 PM"
            ],
            [
              "MASHLE Season 3",
              "Sat Jan 9, 24:00 (Midnight)",
              "3:00 PM",
              "10:00 AM",
              "7:00 AM",
              "8:30 PM"
            ],
            [
              "Shangri-La Frontier Season 3",
              "Sun Jan 10, 5:00 PM",
              "8:00 AM",
              "3:00 AM",
              "12:00 AM",
              "1:30 PM"
            ]
          ]
        }
      },
      {
        "heading": "Show by Show: Where to Read the Manga First",
        "image": {
          "src": "/images/guides/winter-2027-shelf.png",
          "alt": "Reading shelf graphic displaying starting chapters and volumes for all seven Winter 2027 anime titles",
          "caption": "Starting points and official English publishers across the seven major Winter 2027 releases."
        },
        "body": [
          "**1. The Guy She Was Interested In Wasn't a Guy at All (Jan 8):** Produced by CloverWorks (directed by Masashi Ishihama) on Japan's NTV with Crunchyroll streaming internationally, featuring Nirvana's \"Breed\" as the opening theme. Sumiko Arai's rock-music romance manga started on X in 2022 and Pixiv in 2023; Japanese Volume 5 releases Jan 13, 2027, while **Yen Press** has Volumes 1–4 out in English. **Start at Volume 1**—the anime adapts early volumes while the manga remains ongoing.",
          "**2. Akane-banashi Season 2 (Jan 9):** Animated by ZEXCS covering the **Zenza (Apprentice) Arc** after high school graduation. Streams weekly in Japan on Netflix and ABEMA starting Jan 10 (overseas streaming schedule pending). Season 1 (Apr–Jun 2026) adapted roughly the first 30 chapters. Read legally on **Viz (Shonen Jump)** and **MANGA Plus** starting at **Chapter 30 or 31 (Volume 4)**. Track new chapters on our [Akane-banashi countdown](/release-date/akane-banashi-144866) and watch its [Jump Festa Super Stage slot](/guides/jump-festa-2027-schedule-stream-times).",
          "**3. MASHLE: MAGIC AND MUSCLES Season 3 (Jan 9):** Animated by A-1 Pictures on Crunchyroll covering the *Tri-Magicathlon Divine Visionary Final Exam Arc*. Hajime Komoto's manga is **complete at 162 chapters (18 volumes)** on **Viz**—start at **Chapter 75 (Volume 9)** if jumping straight to Season 3, or binge right to the ending.",
          "**4. Shangri-La Frontier Season 3 (Jan 10):** Airs two consecutive cours (~25 episodes) on MBS/TBS and Crunchyroll, adapting the *Galaxia Heroes: Chaos (GGC)* arc. Read officially via **Kodansha USA** (27 English volumes listed) and **K Manga** starting at **Chapter 127 (Volume 14)** right where Season 2 left off.",
          "**5. The World's Finest Assassin Season 2 (January 2027):** Returning from Silver Link on Crunchyroll without a locked exact day or volume breakdown yet. Both the original light novel and manga adaptation are published in English by **Yen Press**.",
          "**6. Hirayasumi (January 2027):** Production +h adapts Keigo Shinzo's slice-of-life manga on NHK General with Netflix streaming alongside the Japanese run (some calendars note Jan 9). Crucially, the manga **ended on November 16, 2026**, making it an easy, complete read via **Viz Media** starting at **Volume 1**.",
          "**7. Sekiro: No Defeat (January 2027):** An eight-episode hand-drawn anime adaptation of FromSoftware's video game streaming weekly on Crunchyroll. There is **no manga source** to read beforehand."
        ]
      },
      {
        "heading": "Official Legal Reading Platforms",
        "body": [
          "All recommended digital and physical editions come straight from licensed publishers. For full pricing breakdowns across Shonen Jump, Viz Manga, and K Manga, see our [2026 Legal Manga Simulpub Guide](/guides/official-manga-simulpub-guide-2026)."
        ],
        "table": {
          "headers": [
            "Platform",
            "Best For",
            "Official Link"
          ],
          "rows": [
            [
              "Yen Press",
              "The Guy She Was Interested In..., World's Finest Assassin",
              "[yenpress.com](https://yenpress.com)"
            ],
            [
              "Viz (Shonen Jump)",
              "Akane-banashi, Mashle, Hirayasumi",
              "[viz.com](https://www.viz.com)"
            ],
            [
              "MANGA Plus",
              "Akane-banashi (free latest chapters)",
              "[mangaplus.shueisha.co.jp](https://mangaplus.shueisha.co.jp)"
            ],
            [
              "Kodansha USA & K Manga",
              "Shangri-La Frontier (Ch. 127+)",
              "[kodansha.us](https://kodansha.us) · [kmanga.kodansha.com](https://kmanga.kodansha.com)"
            ],
            [
              "Library Apps",
              "Borrowing digital volumes free with a library card",
              "[Libby](https://libbyapp.com) · [Hoopla](https://www.hoopladigital.com)"
            ],
            [
              "Anime Streaming",
              "Winter 2027 seasonal broadcasts",
              "[Crunchyroll](https://www.crunchyroll.com) · [Netflix](https://www.netflix.com)"
            ]
          ]
        }
      },
      {
        "heading": "Frequently Asked Questions",
        "body": [
          "**What is Crunchyroll Anime Nights?** A theatrical preview event screening first episodes of upcoming anime. On December 14, 2026, select US and Canadian theaters preview Shangri-La Frontier S3, Mashle S3, World's Finest Assassin S2, Sekiro: No Defeat, and The Guy She Was Interested In Wasn't a Guy at All.",
          "**Are Akane-banashi Season 2 and Hirayasumi in the Dec 14 screenings?** No, neither title is part of the December 14 theatrical lineup.",
          "**Which Winter 2027 manga can I finish before the anime airs?** MASHLE (18 volumes) and Hirayasumi (ended Nov 16, 2026) are both complete stories.",
          "**Where does Shangri-La Frontier Season 3 start in the manga?** At Chapter 127 in Volume 14, opening the Galaxia Heroes: Chaos (GGC) arc.",
          "**Is there a manga for Sekiro: No Defeat?** No. It is adapted directly from FromSoftware's video game.",
          "**When does The World's Finest Assassin Season 2 start?** Slated for January 2027 on Crunchyroll, with an exact day still to be announced."
        ]
      }
    ]
  },
  {
    "slug": "crunchyroll-manga-december-2026-expansion-print-releases",
    "title": "Crunchyroll Manga Dec 2026 & One Piece Box 5",
    "summary": "Crunchyroll Manga added 60+ titles on Dec 7 across 11 countries, plus Dec print drops for One Piece Box Set 5, Frieren Vol. 15, and Blue Lock.",
    "category": "Industry Guide",
    "author": "Mahir Tariq",
    "publishedAt": "December 7, 2026",
    "lastVerified": "December 7, 2026",
    "readTime": "8 min read",
    "coverImage": "/images/guides/crunchyroll-manga-dec2026-hero.png",
    "tags": [
      "Crunchyroll Manga",
      "One Piece Box Set 5",
      "Frieren Vol 15",
      "Blue Lock Vol 37",
      "Manga Releases",
      "Pakistan Manga",
      "India Manga"
    ],
    "relatedSlugs": [
      "official-manga-simulpub-guide-2026",
      "one-piece-final-saga-reading-guide",
      "blue-lock-neo-egoist-league-and-bidding-guide"
    ],
    "sections": [
      {
        "heading": "Quick Summary: Dec 7 Digital Expansion & Holiday Print Drops",
        "body": [
          "December brings two major stories for manga readers: a massive Crunchyroll Manga expansion that went live today (**December 7**), and three headline physical releases landing on **December 8** and **December 15**.",
          "*Affiliate notice: Some buying links in Part 2 are Amazon affiliate links marked as sponsored; MangaPulse may earn a commission at no extra cost to you.*"
        ],
        "table": {
          "headers": [
            "Release / Event",
            "Date",
            "Key Detail"
          ],
          "rows": [
            [
              "Crunchyroll Manga Expansion",
              "Dec 7, 2026",
              "60+ titles added across 11 countries (UK, India, Pakistan, Australia & more)"
            ],
            [
              "One Piece Box Set 5: Wano to Egghead",
              "Dec 8, 2026",
              "Vols 91–111 (21 books), $250 list + poster & One Piece Card Game playsheet"
            ],
            [
              "Frieren: Beyond Journey's End, Vol. 15",
              "Dec 8, 2026",
              "Viz Media print & digital (matches latest Japan volume during hiatus)"
            ],
            [
              "Blue Lock, Vol. 37 (Print)",
              "Dec 15, 2026",
              "Kodansha USA print release (digital edition out since May 2026)"
            ]
          ]
        }
      },
      {
        "heading": "Part 1: Crunchyroll Manga's December 7 Expansion",
        "image": {
          "src": "/images/guides/crunchyroll-manga-dec2026-map.png",
          "alt": "Map highlighting the 11 expansion markets where Crunchyroll Manga added 60+ titles on December 7, 2026",
          "caption": "Eleven international markets receive 60+ Kodansha, Square Enix, and VIZ Media titles on Dec 7, alongside 20+ US/Canada additions."
        },
        "body": [
          "On **December 7, 2026**, Crunchyroll Manga added more than **60 titles** from Kodansha USA, Square Enix, and VIZ Media across **11 international markets**: the UK, Ireland, Australia, New Zealand, India, Bangladesh, Bhutan, the Maldives, Nepal, Pakistan, and Sri Lanka—growing its international catalog beyond **300 titles**.",
          "**Headline international additions:** *Attack on Titan*, *Black Clover*, *Bleach*, *Daemons of the Shadow Realm*, *Fire Force*, *Haikyu!!*, *Jujutsu Kaisen*, *Kaiju No. 8*, *My Hero Academia*, *Naruto*, *One Piece*, *Smoking Behind the Supermarket with You*, and *Spy x Family*.",
          "**US & Canada additions:** Simultaneously, **20+ titles** from Shueisha and VIZ Media joined the North American catalog—bringing it past **450 series**—highlighted by *Goodnight Punpun*, *Alice in Borderland*, *Dorohedoro*, *Ranma 1/2*, *Zom 100*, *Magi*, and *Hirayasumi* (whose anime arrives in January—see our [Winter 2027 watchlist](/guides/winter-2027-anime-release-dates-read-manga))."
        ]
      },
      {
        "heading": "How Crunchyroll Manga Compares With Viz & K Manga",
        "body": [
          "Crunchyroll Manga is a **premium add-on**, not a standalone app—it is bundled with Crunchyroll Ultimate Fan or offered as an add-on to Fan/Mega Fan plans in supported countries on iOS, Android, and web. Free accounts can browse but cannot read chapters.",
          "Pricing varies by region (for example, US Ultimate Fan runs $17.99/mo, while India offers Rs 299/mo or Rs 999/yr—check inside your local Crunchyroll app for Pakistan and other regional tiers).",
          "**Important caveat before subscribing:** Launch-day chapter counts and whether each added series arrives complete or partial were not disclosed in the press announcement. If you specifically want **same-day weekly simulpub chapters** for [One Piece](/release-date/one-piece-30013) or [Jujutsu Kaisen](/release-date/jujutsu-kaisen-101517), **MANGA Plus** and **Viz** remain the most predictable choice. See our full [2026 Legal Manga Simulpub Guide](/guides/official-manga-simulpub-guide-2026)."
        ],
        "table": {
          "headers": [
            "Platform",
            "Model",
            "Catalog Scope",
            "Same-Day Weekly Chapters"
          ],
          "rows": [
            [
              "Crunchyroll Manga",
              "Premium add-on / Ultimate Fan",
              "300+ Int'l · 450+ US/CA",
              "Not disclosed in Dec 7 announcement"
            ],
            [
              "MANGA Plus / Viz",
              "Free latest + optional sub",
              "Shueisha & Shogakukan catalogs",
              "Yes, for Shonen Jump titles"
            ],
            [
              "K Manga",
              "Free daily tickets + paid coins",
              "Kodansha catalog (US focus)",
              "Yes"
            ]
          ]
        }
      },
      {
        "heading": "Part 2: December 8 & 15 Holiday Print Releases",
        "image": {
          "src": "/images/guides/december-2026-print-calendar.png",
          "alt": "Calendar highlighting December 8 releases One Piece Box Set 5 and Frieren Vol 15, and December 15 release Blue Lock Vol 37",
          "caption": "December's marquee physical manga drops from VIZ Media (Dec 8) and Kodansha USA (Dec 15)."
        },
        "body": [
          "**1. One Piece Box Set 5: Wano to Egghead (Dec 8, VIZ Media):** Collects **Volumes 91–111** (21 books, 4,296 pages; ISBN `9781974769421`) covering the complete Wano Country and Egghead Island arcs, plus a double-sided color poster and a paper playsheet for the *One Piece Card Game*. List price is **$250** (~$11.90/vol), with pre-order retailer listings ranging roughly **$164–$200**. Box Set 6 has not been announced yet, while Vols 112–113 sell singly. [Check One Piece Box Set 5 on Amazon](https://www.amazon.com/s?k=9781974769421&i=stripbooks&tag=mangapulse-20) *(sponsored)* · Catch up via our [One Piece Final Saga Guide](/guides/one-piece-final-saga-reading-guide).",
          "**2. Frieren: Beyond Journey's End, Vol. 15 (Dec 8, VIZ Media):** Print and digital release (~192 pages, ISBN `9781974769148`, ~$6.99 digital on select storefronts) covering Chapters 138–147 as Frieren's party confronts the Shadow Warriors over a plot to assassinate great mage Serie. Because the main manga went on hiatus after Chapter 147—with Shogakukan confirming a **2027 return** (and a short spinoff running in Dec 2026)—Vol. 15 brings English print readers right up to Japan's latest collected volume. [Check Frieren Vol. 15 on Amazon](https://www.amazon.com/s?k=9781974769148&i=stripbooks&tag=mangapulse-20) *(sponsored)* · Check [Frieren release updates](/release-date/frieren-118586).",
          "**3. Blue Lock, Vol. 37 Print Edition (Dec 15, Kodansha USA):** Print launch (ISBN `9798900740966`, UK £12.99 on Dec 15; AU/NZ print listed March 23, 2027) covering the opening U-20 World Cup clash between Japan and Nigeria alongside Buratsuta's \"Side B\" project. **Digital readers take note:** the English digital edition has been available since May 12, 2026. [Check Blue Lock Vol. 37 on Amazon](https://www.amazon.com/s?k=9798900740966&i=stripbooks&tag=mangapulse-20) *(sponsored)* · Follow along with our [Blue Lock guide](/guides/blue-lock-neo-egoist-league-and-bidding-guide)."
        ]
      },
      {
        "heading": "Holiday Gift Quick Picks",
        "table": {
          "headers": [
            "Reader Type",
            "Best Holiday Pick"
          ],
          "rows": [
            [
              "One Piece collector with Box Sets 1–4",
              "One Piece Box Set 5: Wano to Egghead (Dec 8)"
            ],
            [
              "Frieren anime fan catching up",
              "Frieren: Beyond Journey's End, Vol. 15 (Dec 8)"
            ],
            [
              "Sports manga print collector",
              "Blue Lock, Vol. 37 Print Edition (Dec 15)"
            ],
            [
              "Mobile / tablet binge reader",
              "Crunchyroll Ultimate Fan with Manga add-on"
            ]
          ]
        }
      },
      {
        "heading": "Frequently Asked Questions",
        "body": [
          "**Is Crunchyroll Manga available in Pakistan and India?** Yes. Both Pakistan and India are included in the 11-country December 7 expansion alongside Bangladesh, Nepal, Sri Lanka, Bhutan, Maldives, the UK, Ireland, Australia, and New Zealand.",
          "**Can I read Crunchyroll Manga without a paid Crunchyroll plan?** No. Free accounts can only browse the catalog; reading requires Ultimate Fan or the Manga add-on.",
          "**Does Crunchyroll Manga include same-day weekly chapters?** Not confirmed in the December 7 announcement. For guaranteed day-one weekly simulpubs, use MANGA Plus or Viz.",
          "**When does One Piece Box Set 5 release?** December 8, 2026, at a $250 MSRP (volumes 91–111).",
          "**Is Blue Lock Vol. 37 already out?** Yes digitally (released May 12, 2026). The physical print edition launches December 15, 2026 in North America and the UK.",
          "**Is the Frieren manga finished?** No. The main series is on hiatus following Chapter 147, with its return officially slated for 2027."
        ]
      }
    ]
  },
  {
    "slug": "official-manga-simulpub-guide-2026",
    "title": "Legal Manga Simulpubs 2026: Free Apps Guide",
    "summary": "Read new manga chapters legally the day they drop in Japan. Compare MANGA Plus, Viz, K Manga, Comikey, Mangamo & library apps by price and catalog.",
    "category": "Industry Guide",
    "author": "Mahir Tariq",
    "publishedAt": "November 28, 2026",
    "readTime": "8 min read",
    "coverImage": "/images/guides/30013-hbbRZqC5MjYh.jpg",
    "tags": [
      "Simulpub",
      "MANGA Plus",
      "Viz Media",
      "K Manga",
      "Legal Manga",
      "Libby",
      "Comikey"
    ],
    "sections": [
      {
        "heading": "Legal Manga Simulpubs: Where to Read New Chapters the Day They Release",
        "body": [
          "A simulpub (simultaneous publication) means an official English chapter goes live at about the same moment as the Japanese release. Ten years ago, English readers waited months for a volume. Now most major series are a tap away, and many are free.",
          "This comprehensive guide covers what simulpubs are, which platform carries which series, what each really costs, and the free options people often miss."
        ],
        "table": {
          "headers": [
            "If you want...",
            "Start with",
            "Cost"
          ],
          "rows": [
            [
              "New Shonen Jump chapters, free",
              "[MANGA Plus](https://mangaplus.shueisha.co.jp)",
              "Free (first and latest chapters)"
            ],
            [
              "Shonen Jump's back catalog in one place",
              "[Shonen Jump on Viz](https://www.viz.com/shonen-jump)",
              "~$2.99/mo"
            ],
            [
              "Shueisha and Shogakukan simulpubs in one subscription",
              "[Viz Manga](https://www.viz.com/read)",
              "~$1.99/mo"
            ],
            [
              "Kodansha series",
              "[K Manga](https://kmanga.kodansha.com)",
              "Free daily chapters, paid beyond that"
            ],
            [
              "A mix of licensed series with free starter chapters",
              "[Mangamo](https://www.mangamo.com) or [Comikey](https://www.comikey.com)",
              "Free and paid"
            ],
            [
              "Complete volumes at no cost",
              "[Libby](https://libbyapp.com) or [Hoopla](https://www.hoopladigital.com)",
              "Free with a library card"
            ],
            [
              "To own physical or digital books",
              "[Amazon Books & Kindle](https://www.amazon.com/s?k=manga+box+set&i=stripbooks&tag=mangapulse-20)",
              "Per volume"
            ]
          ]
        },
        "callout": {
          "title": "Verified US Pricing Notice",
          "text": "Prices are US figures, verified November 2026. Platforms change them periodically, so always check the official provider page before subscribing."
        }
      },
      {
        "heading": "Official Platform Matrix & Free Chapter Policies",
        "image": {
          "src": "/images/guides/125828-wnmpFCNg0WkK.jpg",
          "alt": "Official Shonen Jump simulpub manga series artwork",
          "caption": "Flagship series like Sakamoto Days, One Piece, and Chainsaw Man release weekly English simulpubs simultaneously with Japan."
        },
        "body": [
          "**[MANGA Plus (Shueisha)](https://mangaplus.shueisha.co.jp)**: Best for the newest Shonen Jump chapters, free, in many languages. Free reading covers the first and latest chapters of most series (One Piece, Chainsaw Man, Sakamoto Days, Dandadan). MANGA Plus MAX is an optional subscription, mobile app only ($1.99/mo Standard, $4.99/mo Deluxe in the US, with regional pricing in developing markets). Available worldwide except China, Japan and South Korea. [Open MANGA Plus →](https://mangaplus.shueisha.co.jp)",
          "**[Shonen Jump (Viz Media)](https://www.viz.com/shonen-jump)**: Best for reading older Shonen Jump series from chapter 1 (Jujutsu Kaisen, My Hero Academia, Bleach). Subscription of about $2.99/month with a 100 chapters/day reading cap. Newest 3 chapters on ongoing series are always free. [Open Shonen Jump →](https://www.viz.com/shonen-jump)",
          "**[Viz Manga](https://www.viz.com/read)**: Best for a cheaper all-you-can-read option that also includes Shogakukan titles. Subscription of about $1.99/month. [Open Viz Manga →](https://www.viz.com/read)",
          "**[K Manga (Kodansha)](https://kmanga.kodansha.com)**: Best for Kodansha series such as Blue Lock, Vinland Saga, and Attack on Titan. Free chapters on rotating titles with daily point tickets, and coin purchases for newer chapters. [Open K Manga →](https://kmanga.kodansha.com)",
          "**[Comikey](https://www.comikey.com) and [Mangamo](https://www.mangamo.com)**: Best for discovering licensed series outside the big publishers. Both offer free starter chapters and paid access beyond that. [Comikey →](https://www.comikey.com) · [Mangamo →](https://www.mangamo.com)"
        ]
      },
      {
        "heading": "How Simulpubs Work & Worldwide Release Schedules",
        "body": [
          "Japan's big publishers run or partner with global apps. A new chapter is translated and released at roughly the same time as the Japanese magazine or app.",
          "Weekly Shonen Jump chapters release on the Japanese Monday at 00:00 JST, which is Sunday 15:00 UTC. Shonen Jump+ and digital-first series run on their own schedules. Check the series page on MANGA Plus or Viz for exact drop times."
        ],
        "table": {
          "headers": [
            "Region",
            "Sunday Release Time"
          ],
          "rows": [
            [
              "UTC",
              "15:00"
            ],
            [
              "US Eastern",
              "10:00 AM (EST) / 11:00 AM (EDT)"
            ],
            [
              "US Pacific",
              "7:00 AM (PST) / 8:00 AM (PDT)"
            ],
            [
              "UK",
              "3:00 PM (GMT) / 4:00 PM (BST)"
            ],
            [
              "Central Europe",
              "4:00 PM (CET) / 5:00 PM (CEST)"
            ],
            [
              "India",
              "8:30 PM (IST)"
            ],
            [
              "Japan",
              "Monday 12:00 AM (JST)"
            ]
          ]
        },
        "callout": {
          "title": "Daylight Saving Time & Holiday Breaks",
          "text": "Daylight saving shifts the US and Europe by an hour. Japanese national holiday weeks (Golden Week in May, Obon in August, and New Year) cause scheduled magazine breaks where no simulpubs release."
        }
      },
      {
        "heading": "Free and Legal: The Options People Miss",
        "body": [
          "**Library apps**: [Libby](https://libbyapp.com) and [Hoopla](https://www.hoopladigital.com) let you borrow complete graphic novel volumes with a local library card. Selection depends on your local library system and includes thousands of licensed Kodansha and Viz volumes with zero ads and zero cost.",
          "**Free chapters on subscription apps**: MANGA Plus, Viz and K Manga all offer free access to part of their catalogs without requiring any credit card or upfront payment.",
          "**Starter chapters**: Mangamo and Comikey let you sample dozens of series before deciding whether to unlock further chapters."
        ]
      },
      {
        "heading": "Why Legal Reading Matters to Mangaka",
        "body": [
          "Publishers use official readership counts on their apps to decide which series continue, which get anime adaptations, and which are cancelled. A chapter read on an authorized platform counts toward that metric directly.",
          "Reading on pirate sites gives creators nothing and exposes readers to malware and intrusive ad trackers.",
          "**Which one if you're just starting?** Install MANGA Plus and read current Shonen Jump series for free. If you want back catalogs, add Viz (Shonen Jump or Viz Manga), whichever has your series. Check Libby or Hoopla before buying volumes. Add K Manga if you follow Kodansha series."
        ]
      },
      {
        "heading": "Frequently Asked Questions",
        "body": [
          "**Is MANGA Plus really free?** Yes, for the first and latest chapters of most series. The subscription is optional and unlocks the full archive.",
          "**Why are some chapters missing in my country?** Licensing varies by region. A series may be on Viz in the US but only on MANGA Plus elsewhere, or unavailable in specific territories due to regional publishing agreements.",
          "**Does subscribing to multiple services make sense?** Often yes, since catalogs overlap only partially. Most readers pick one or two based on the series they follow.",
          "**Do I need an account to read free chapters?** It depends on the platform. MANGA Plus lets you read free chapters without one, but accounts are needed for subscriptions and cross-device syncing.",
          "**Are simulpub translations good?** They are professionally translated and edited, usually to the exact standard as later print volumes, though minor corrections sometimes appear in the compiled graphic novel release.",
          "Related reading: [Where to read Korean manhwa legally →](/guides/where-to-legally-read-korean-manhwa-guide)"
        ]
      }
    ],
    "relatedSlugs": [
      "digital-manga-licensing-and-scanlation-impact",
      "where-to-legally-read-korean-manhwa-guide",
      "chainsaw-man-reading-order-and-release-guide"
    ],
    "lastVerified": "November 2026"
  },
  {
    "slug": "chainsaw-man-reading-order-and-release-guide",
    "title": "Chainsaw Man Reading Order & Arc Guide",
    "summary": "Complete Chainsaw Man reading guide: Part 1 and Part 2 arcs with chapter ranges, where to start after the anime or Reze movie, and legal apps.",
    "category": "Reading Guide",
    "author": "Mahir Tariq",
    "publishedAt": "November 28, 2026",
    "readTime": "8 min read",
    "coverImage": "/images/guides/105778-ppHaMwown6c9.jpg",
    "tags": [
      "Chainsaw Man",
      "Reading Order",
      "Tatsuki Fujimoto",
      "Denji",
      "Part 2",
      "Anime Guide"
    ],
    "sections": [
      {
        "heading": "Chainsaw Man Reading Order: Every Arc, Chapter Range and Where to Start",
        "body": [
          "Tatsuki Fujimoto's Chainsaw Man is complete. The manga ran in two parts, 232 chapters in total, so you can read it start to finish with no waiting for new releases.",
          "This guide shows how the story is divided, which chapters match the anime and the movie, and where to read it legally.",
          "Part 2 started after a break of about a year and a half following the conclusion of Part 1 in Weekly Shonen Jump."
        ],
        "table": {
          "headers": [
            "Aspect",
            "Part 1: Public Safety Saga",
            "Part 2: Academy Saga"
          ],
          "rows": [
            [
              "Chapters",
              "1–97",
              "98–232"
            ],
            [
              "Japanese volumes",
              "1–11",
              "12–24"
            ],
            [
              "Main protagonist",
              "Denji",
              "Asa Mitaka (alongside Denji)"
            ],
            [
              "Original serialization",
              "Weekly Shonen Jump, Dec 2018 – Dec 2020",
              "Shonen Jump+, from July 13, 2022"
            ],
            [
              "Status",
              "Complete",
              "Complete (final chapter March 2026)"
            ]
          ]
        }
      },
      {
        "heading": "Where to Start: Anime-to-Manga Milestone Map",
        "image": {
          "src": "/images/guides/127230-o8IRwCGVr9KW.jpg",
          "alt": "Chainsaw Man television anime key visual by MAPPA",
          "caption": "MAPPA's television anime adapts Chapters 1 through 38, setting up the theatrical Reze Arc movie covering Chapters 39–52."
        },
        "body": [
          "Season 1 adapts chapters 1–38. The Reze Arc movie covers chapters 39–52, and the anime sequel announced for the Assassins Arc will adapt chapters 53–70."
        ],
        "table": {
          "headers": [
            "You've seen...",
            "Start reading at..."
          ],
          "rows": [
            [
              "Nothing yet",
              "Chapter 1 (best experience)"
            ],
            [
              "Anime Season 1 only",
              "Chapter 39 (the Reze arc)"
            ],
            [
              "Season 1 and the Reze Arc movie",
              "Chapter 53 (International Assassins arc)"
            ],
            [
              "Everything animated so far",
              "Chapter 98, if you want Part 2"
            ]
          ]
        }
      },
      {
        "heading": "Part 1: Public Safety Saga (Chapters 1–97)",
        "body": [
          "Part 1 follows Denji, a teenager in heavy debt, merged with his devil companion Pochita and recruited into a government devil-hunting division under Makima. It is fast, violent and tonally unpredictable."
        ],
        "table": {
          "headers": [
            "Arc",
            "Chapters",
            "Anime Adaptation Status"
          ],
          "rows": [
            [
              "Introduction Arc",
              "1–4",
              "Season 1"
            ],
            [
              "Bat Devil Arc",
              "5–12",
              "Season 1"
            ],
            [
              "Eternity Devil Arc",
              "13–21",
              "Season 1"
            ],
            [
              "Katana Man Arc",
              "22–38",
              "Season 1"
            ],
            [
              "Bomb Girl (Reze) Arc",
              "39–52",
              "Reze Arc Theatrical Movie"
            ],
            [
              "International Assassins Arc",
              "53–70",
              "Announced Anime Sequel"
            ],
            [
              "Gun Devil Arc",
              "71–79",
              "Not yet adapted (Manga exclusive)"
            ],
            [
              "Control Devil Arc",
              "80–97",
              "Not yet adapted (Part 1 Climax)"
            ]
          ]
        }
      },
      {
        "heading": "Part 2: Academy Saga (Chapters 98–232)",
        "image": {
          "src": "/images/guides/bx105778-euxXZEIfDY2u.png",
          "alt": "Chainsaw Man official manga Volume 1 cover art by Tatsuki Fujimoto",
          "caption": "Tatsuki Fujimoto's complete 232-chapter manga transitions from Part 1's Public Safety devil hunters to Part 2's psychological Academy Saga."
        },
        "body": [
          "Part 2 moves to a high-school setting and introduces Asa Mitaka, who is bound to the War Devil (Yoru). Its pace and tone differ from Part 1, emphasizing psychological tension, complex social dynamics, and surreal comedy alongside visceral battles.",
          "With Part 2 concluding at Chapter 232 on Shonen Jump+, readers can binge the complete saga without waiting for release breaks."
        ],
        "table": {
          "headers": [
            "Arc",
            "Chapters",
            "Focus & Antagonists"
          ],
          "rows": [
            [
              "Justice Devil Arc",
              "98–111",
              "Asa Mitaka introduction, War Devil contract, high school devil hunters"
            ],
            [
              "Dating Denji Arc",
              "112–120",
              "Aquarium date, Eternity Devil recurrence, Asa & Denji dynamic"
            ],
            [
              "Falling Devil Arc",
              "121–131",
              "Primal Fear descent, gravity manipulation, culinary devil madness"
            ],
            [
              "Chainsaw Man Church Arc",
              "132–155",
              "Cult worship, Weapon Humans alliance, societal split"
            ],
            [
              "Final Stretch & Climax",
              "156–232",
              "Aging Devil, Devil Detention Facility, Pochita resurrection, Series Finale"
            ]
          ]
        }
      },
      {
        "heading": "Where to Read Chainsaw Man Legally",
        "body": [
          "Availability varies by region and licensing. Check each platform's page for the current catalog and price. For how the platforms compare, see our [simulpub guide](/guides/official-manga-simulpub-guide-2026)."
        ],
        "table": {
          "headers": [
            "Option",
            "Best for",
            "Official Link"
          ],
          "rows": [
            [
              "MANGA Plus",
              "Free chapters, plus MAX for full access",
              "[mangaplus.shueisha.co.jp](https://mangaplus.shueisha.co.jp)"
            ],
            [
              "Viz Media (Shonen Jump)",
              "Official English edition and archive",
              "[viz.com/chainsaw-man](https://www.viz.com/chainsaw-man)"
            ],
            [
              "Shonen Jump+",
              "Japanese original (Japan-based)",
              "[shonenjumpplus.com](https://shonenjumpplus.com)"
            ],
            [
              "Library apps",
              "Borrow volumes free with library card",
              "[Libby](https://libbyapp.com) · [Hoopla](https://www.hoopladigital.com)"
            ],
            [
              "Print & Box Sets",
              "Owning physical volumes or box sets",
              "[Amazon (Chainsaw Man Box Set)](https://www.amazon.com/s?k=Chainsaw+Man+manga+box+set&i=stripbooks&tag=mangapulse-20)"
            ]
          ]
        }
      },
      {
        "heading": "Frequently Asked Questions",
        "body": [
          "**Is Chainsaw Man finished?** Yes. Part 2 ended with chapter 232, and no continuation has been announced.",
          "**Should I read Part 1 before Part 2?** Yes. Part 2 builds directly on Part 1's events and characters.",
          "**Do I need to read the manga if I watched the anime?** The anime has only covered chapters 1–52 so far. The manga is the only way to finish the story.",
          "**Where does Season 1 end?** At the end of the Katana Man arc (chapter 38). The Reze Arc movie picks up directly from there.",
          "**Is there a Part 3?** None has been announced, and the final chapter did not tease one.",
          "Related reading: [Where to read Jujutsu Kaisen after the anime →](/guides/jujutsu-kaisen-manga-continuation-and-culling-game-guide)"
        ]
      }
    ],
    "relatedSlugs": [
      "dandadan-manga-guide-and-simulpub-timing",
      "jujutsu-kaisen-manga-continuation-and-culling-game-guide",
      "official-manga-simulpub-guide-2026"
    ],
    "lastVerified": "November 2026"
  },
  {
    "slug": "one-piece-final-saga-reading-guide",
    "title": "One Piece Final Saga: Egghead & Elbaf Guide",
    "summary": "Navigate One Piece's Final Saga from Egghead Island to Elbaf: Void Century lore, Five Elders reveals, anime transition, and official simulpubs.",
    "category": "Reading Guide",
    "author": "Mahir Tariq",
    "publishedAt": "November 22, 2026",
    "readTime": "11 min read",
    "coverImage": "/images/guides/30013-hbbRZqC5MjYh.jpg",
    "tags": [
      "One Piece",
      "Eiichiro Oda",
      "Final Saga",
      "Egghead Island",
      "Shonen Jump"
    ],
    "sections": [
      {
        "heading": "1. The Dawn of the Final Saga",
        "body": [
          "Following the climactic raid on Onigashima in the Wano Country arc, Eiichiro Oda officially declared the start of One Piece's Final Saga with Chapter 1054 in July 2022. Rather than a single island arc, the Final Saga represents the systematic resolution of every narrative mystery planted over 28 years of continuous publication.",
          "The saga marks a dramatic escalation in pacing: long-standing off-screen players like Shanks, Blackbeard, Cross Guild (Buggy, Crocodile, Mihawk), Monkey D. Dragon's Revolutionary Army, and the shadowy sovereign Imu are actively clashing across the Grand Line, dismantling the delicate balance of the Three Great Powers."
        ]
      },
      {
        "heading": "2. The Egghead Island Arc: Scientific Truths & The Void Century",
        "body": [
          "Beginning in Chapter 1058 and concluding around Chapter 1125, the Egghead Arc fundamentally shifted the geopolitical stakes of One Piece. Visiting Future Island Egghead, the Straw Hats allied with Dr. Vegapunk and his six satellite bodies, discovering that the futuristic technology was actually an archeological remnant of the highly advanced Ancient Kingdom erased 800 years ago during the Void Century.",
          "Vegapunk's worldwide broadcast broadcasted the deepest secrets of the world: that the planet is steadily sinking beneath rising sea levels caused by ancient weapon activation, that Joy Boy was the Grand Line's first pirate, and that the war that ended the Void Century never truly ceased."
        ]
      },
      {
        "heading": "3. Arrival at Elbaf: The Giant Warrior Kingdom",
        "body": [
          "Following the Buster Call on Egghead, the Straw Hats sailed aboard the Great Eirik alongside Dorry and Brogy to Elbaf—the fabled Norse-inspired realm of giant warriors teased as far back as Little Garden (Chapter 115) and Enies Lobby.",
          "Elbaf serves as the pivotal bridge to the fourth and final Road Poneglyph, holding ancient lore regarding Sun God Nika, Prince Loki, and the ancient warrior covenant necessary to challenge the World Government."
        ],
        "callout": {
          "title": "Oda's 3-Weeks-On, 1-Week-Off Schedule",
          "text": "Eiichiro Oda typically drafts chapters on a consistent 3-weeks-active, 1-week-creative-break rhythm. MangaPulse tracks editorial break notices directly from Weekly Shonen Jump magazine issue covers."
        }
      },
      {
        "heading": "4. Official Digital Simulpub Reading Options",
        "body": [
          "Official One Piece chapters release Sundays at 15:00 UTC (11:00 AM EDT / 00:00 JST Monday) exclusively on MANGA Plus by Shueisha and Viz Media.",
          "• MANGA Plus: Read the three latest chapters 100% free with official professional translations without creating an account.",
          "• Viz Shonen Jump App: The premier archive option in the United States and Canada, granting access to all 1,130+ chapters for $2.99/month."
        ]
      }
    ],
    "relatedSlugs": [
      "hunter-x-hunter-succession-contest-arc-guide",
      "chainsaw-man-reading-order-and-release-guide",
      "official-manga-simulpub-guide-2026"
    ],
    "lastVerified": "November 2026"
  },
  {
    "slug": "where-to-legally-read-korean-manhwa-guide",
    "title": "Where to Read Manhwa & Webtoons Legally",
    "summary": "Best legal apps for Korean manhwa in English, free vs paid tiers compared, plus what the Tapas March 2027 transition means for your library.",
    "category": "Reading Guide",
    "author": "Mahir Tariq",
    "publishedAt": "November 28, 2026",
    "readTime": "8 min read",
    "coverImage": "/images/guides/105398-4UrEhdqZukrg.jpg",
    "tags": [
      "Manhwa",
      "Webtoons",
      "WEBTOON",
      "Tappytoon",
      "Manta",
      "Solo Leveling",
      "Tapas Shutdown"
    ],
    "sections": [
      {
        "heading": "Where to Read Manhwa and Webtoons Legally in 2026",
        "body": [
          "Korean webtoons are made for phones: full color, vertical scroll, and new episodes on a weekly schedule. Several have become global hits, with anime adaptations such as Solo Leveling, Tower of God and Lookism, and live-action series like Sweet Home, All of Us Are Dead and Moving.",
          "Licensing is fragmented, so a series is usually on one or two platforms rather than all of them. This guide shows where to look, how the free and paid systems work, and what is changing this year."
        ],
        "callout": {
          "title": "CRITICAL ALERT: Tapas is Closing",
          "text": "Tapas will end service on March 31, 2027 (23:59 PT). Ink sales stopped on October 1, 2026, and unlocked episodes will not transfer to other Kakao platforms. Readers must spend remaining Ink balances before closure."
        },
        "table": {
          "headers": [
            "If you want...",
            "Start with",
            "Cost model"
          ],
          "rows": [
            [
              "The biggest free catalog",
              "[WEBTOON](https://www.webtoons.com)",
              "Free, with ad and coin unlocks"
            ],
            [
              "Premium licensed romance, fantasy and BL",
              "[Tappytoon](https://www.tappytoon.com)",
              "Points, free unlock timers, optional membership"
            ],
            [
              "To binge on a flat fee",
              "[Manta](https://manta.net)",
              "Subscription from ~$4.99/mo"
            ],
            [
              "Mature (18+) titles",
              "[Lezhin Comics](https://www.lezhinus.com)",
              "Coins per episode"
            ],
            [
              "Free reading with patience",
              "[Comikey](https://www.comikey.com)",
              "Keys, daily free passes and ads"
            ],
            [
              "Print editions & physical books",
              "[Amazon (Solo Leveling & Manhwa)](https://www.amazon.com/s?k=Solo+Leveling+manhwa+paperback&i=stripbooks&tag=mangapulse-20)",
              "Per volume"
            ]
          ]
        }
      },
      {
        "heading": "The Primary Platforms Compared",
        "image": {
          "src": "/images/guides/151807-37yfQA3ym8PA.jpg",
          "alt": "Solo Leveling official key art",
          "caption": "Global webtoon phenomena like Solo Leveling are licensed across official digital platforms including Tappytoon, WEBTOON, and Manta."
        },
        "body": [
          "**[WEBTOON (Naver)](https://www.webtoons.com)**: Best for beginners and free reading. The largest English catalog. Originals are free to read on a weekly schedule. Fast Pass lets you unlock new episodes early with coins. Ad Pass unlocks select episodes after watching an ad. (Note: WEBTOON ended Daily Pass on May 29, 2025; older guides mentioning Daily Pass are outdated). Home to Tower of God, Lookism, True Beauty, Lore Olympus, and Omniscient Reader. [Open WEBTOON →](https://www.webtoons.com)",
          "**[Tappytoon](https://www.tappytoon.com)**: Best for licensed romance fantasy, villainess, and BL manhwa. Free chapters via timed unlocks, plus points and an optional Club membership. Official English home to Solo Leveling. [Open Tappytoon →](https://www.tappytoon.com)",
          "**[Manta](https://manta.net)**: Best for binge reading on a budget. Subscription from about $4.99/month, with free starter chapters. Carries Under the Oak Tree and Disobey the Duke. [Open Manta →](https://manta.net)",
          "**[Lezhin Comics](https://www.lezhinus.com)**: Best for mature, psychological thriller, and BL series (Killing Stalking, Jinx). Coin per episode with timed 'Wait Until Free' unlocks. Adult titles are hosted in a dedicated adult app. [Open Lezhin →](https://www.lezhinus.com)",
          "**[Comikey](https://www.comikey.com) and [Toomics](https://www.toomics.com)**: Best for free reading and expanded catalog. Comikey covers manga, manhwa, and manhua with keys and daily passes. [Comikey →](https://www.comikey.com) · [Toomics →](https://www.toomics.com)"
        ]
      },
      {
        "heading": "How Free Unlocking Works Across Platforms",
        "body": [
          "Waiting is the cheapest route but slow on long series. Paying per chapter adds up quickly on 100+ episode titles, which is why binge readers often prefer an unlimited flat subscription like Manta."
        ],
        "table": {
          "headers": [
            "Term",
            "What it means"
          ],
          "rows": [
            [
              "Free episodes",
              "The opening chapters are free, and so are most WEBTOON Originals on a weekly schedule"
            ],
            [
              "Wait Until Free (Time Till Free)",
              "A timer unlocks one episode per series every few hours up to 24 hours"
            ],
            [
              "Fast Pass",
              "Pay coins to read new episodes before they become free to the public"
            ],
            [
              "Ad Pass",
              "Watch a short ad to unlock an episode for a limited 3-day window"
            ],
            [
              "Coins or points",
              "Pay per episode, often cheaper when purchased in volume bundles"
            ],
            [
              "Subscription",
              "A flat monthly fee for unlimited reading on catalog titles, as on Manta"
            ]
          ]
        }
      },
      {
        "heading": "Where to Find Popular Series Officially",
        "body": [
          "Licensing changes over time, so always check the series landing page on each platform before subscribing."
        ],
        "table": {
          "headers": [
            "Series",
            "Official Reading Platform"
          ],
          "rows": [
            [
              "Solo Leveling",
              "Tappytoon (Tapas until it closes). Print on [Amazon](https://www.amazon.com/s?k=Solo+Leveling+manhwa+paperback&i=stripbooks&tag=mangapulse-20)."
            ],
            [
              "Tower of God",
              "WEBTOON (Naver)"
            ],
            [
              "Lookism",
              "WEBTOON (Naver)"
            ],
            [
              "True Beauty",
              "WEBTOON (Naver)"
            ],
            [
              "Lore Olympus",
              "WEBTOON (Naver)"
            ],
            [
              "Omniscient Reader's Viewpoint",
              "WEBTOON (Naver)"
            ]
          ]
        }
      },
      {
        "heading": "Tapas is Closing: What Every Reader Must Do",
        "body": [
          "If you read on Tapas, act before March 31, 2027:",
          "• **Spend your Ink**: Ink cannot be refunded, and no new Ink could be purchased after October 1, 2026.",
          "• **Don't expect a library transfer**: Unlocked purchases cannot transfer to Kakao Page, Kakao Webtoon, or other corporate apps.",
          "• **Check where your series is migrating**: Look for licenses shifting to WEBTOON, Tappytoon, or Manta.",
          "• **Consider print editions**: Physical graphic novels on [Amazon](https://www.amazon.com/s?k=Solo+Leveling+manhwa+paperback&i=stripbooks&tag=mangapulse-20) are the only guaranteed way to keep a permanent archive."
        ]
      },
      {
        "heading": "Frequently Asked Questions",
        "body": [
          "**What's the best free place to read manhwa legally?** WEBTOON, which has the largest free catalog. Add Comikey or the wait-until-free options on other platforms.",
          "**Is Solo Leveling on WEBTOON?** No. Solo Leveling is licensed on Tappytoon (and Tapas until it closes). Physical editions are available on [Amazon](https://www.amazon.com/s?k=Solo+Leveling+manhwa+paperback&i=stripbooks&tag=mangapulse-20).",
          "**Which is the cheapest way to binge?** Manta's subscription (from ~$4.99/mo), if the series you want is included in its unlimited catalog.",
          "**Can I keep what I bought on Tapas?** No. Access ends permanently on March 31, 2027, with no transfers or refunds provided.",
          "**Is Lezhin free?** Partly. It has timed free unlocks on select titles, but newer and mature chapters require coins.",
          "Related reading: [Legal manga simulpubs →](/guides/official-manga-simulpub-guide-2026)"
        ]
      }
    ],
    "relatedSlugs": [
      "solo-leveling-to-ragnarok-sequel-reading-guide",
      "tower-of-god-complete-reading-order-and-lore-guide",
      "omniscient-readers-viewpoint-webtoon-vs-webnovel-guide"
    ],
    "lastVerified": "November 2026"
  },
  {
    "slug": "dandadan-manga-guide-and-simulpub-timing",
    "title": "Dandadan Manga Guide: Cutoff & Arc Map",
    "summary": "Finished Dandadan Season 2? Start the manga at chapter 72. Anime-to-manga chapter map, release schedule, Season 3 status and official places to read.",
    "category": "Reading Guide",
    "author": "Mahir Tariq",
    "publishedAt": "November 28, 2026",
    "readTime": "6 min read",
    "coverImage": "/images/guides/132029-V1x9JAh3G8QK.jpg",
    "tags": [
      "Dandadan",
      "Yukinobu Tatsu",
      "Momo Ayase",
      "Okarun",
      "Science Saru",
      "Anime to Manga"
    ],
    "sections": [
      {
        "heading": "Dandadan Manga Guide: Where to Start After the Anime",
        "body": [
          "Dandadan is Yukinobu Tatsu's mix of supernatural horror, sci-fi and teenage romance. A girl who believes in ghosts (Momo Ayase) and a boy who believes in aliens (Ken Takakura / Okarun) each prove the other right, and the story escalates into high-octane occult battles.",
          "The manga is still ongoing and well ahead of the anime adaptation, so you can jump straight into the story from wherever the television broadcast ended."
        ],
        "table": {
          "headers": [
            "Aspect",
            "Details"
          ],
          "rows": [
            [
              "Creator",
              "Yukinobu Tatsu"
            ],
            [
              "Manga status",
              "Ongoing (weekly, with occasional scheduled breaks)"
            ],
            [
              "Started",
              "April 6, 2021 on Shonen Jump+"
            ],
            [
              "Anime adaptation",
              "Science Saru: Season 1 (Oct–Dec 2024), Season 2 (Jul–Sep 2025), Season 3 set for 2027"
            ],
            [
              "English manga",
              "Shonen Jump (Viz) and MANGA Plus"
            ],
            [
              "Current chapters",
              "Chapter 254+ actively serializing"
            ]
          ]
        }
      },
      {
        "heading": "Where to Start After the Anime: Chapter Roadmap",
        "image": {
          "src": "/images/guides/171018-SpwPNAduszXl.jpg",
          "alt": "Dandadan official anime adaptation visual by Science Saru",
          "caption": "Science Saru's anime adaptation covers Chapters 1 through 71 across two seasons; readers can start immediately at Chapter 72."
        },
        "body": [
          "Season 1 adapted roughly chapters 1–33, and Season 2 covered chapters 34–71 (concluding the Evil Eye arc). **Chapter 72** (collected in Volume 9) picks up directly after Season 2's finale."
        ],
        "table": {
          "headers": [
            "You've watched...",
            "Start the manga at..."
          ],
          "rows": [
            [
              "Nothing yet",
              "Chapter 1"
            ],
            [
              "Season 1 only",
              "Chapter 34"
            ],
            [
              "Seasons 1 and 2",
              "Chapter 72 (Volume 9)"
            ]
          ]
        }
      },
      {
        "heading": "What's Next in the Anime & Manga Arc Map",
        "body": [
          "A third season is set for 2027 by Science Saru. Fans and industry guides expect it to begin at chapter 72 and move into the massive Space Globalists arc (roughly chapters 74–120).",
          "Seasons 1 and 2 stream on Crunchyroll and Netflix, depending on your regional availability."
        ],
        "table": {
          "headers": [
            "Range",
            "Notes & Narrative Arcs"
          ],
          "rows": [
            [
              "Chapters 1–33",
              "Covered by Season 1 (Turbo Granny & Acro-Silky)"
            ],
            [
              "Chapters 34–71",
              "Covered by Season 2 (Serpoians & Evil Eye Arc)"
            ],
            [
              "Chapters 72–73",
              "Immediate aftermath of Season 2 finale"
            ],
            [
              "Chapters 74–120",
              "Expected Season 3 material: Space Globalists Arc"
            ],
            [
              "Chapters 121–128",
              "Onbusuman Arc"
            ],
            [
              "Chapters 129–254+",
              "Later arcs, actively serializing on Shonen Jump+"
            ]
          ]
        }
      },
      {
        "heading": "Worldwide Release Schedule & Simulpub Timing",
        "body": [
          "New chapters are released weekly on Shonen Jump+ in Japan and simultaneously worldwide on MANGA Plus and Viz's Shonen Jump. Because Japan is ahead of the Americas and Europe, the Japanese Tuesday release (00:00 JST) falls on **Monday** for Western readers (10:00 AM EST / 7:00 AM PST / 15:00 UTC).",
          "The series occasionally takes short breaks (for example, in April–May 2026), so check the official MANGA Plus series page if a weekly slot is quiet."
        ]
      },
      {
        "heading": "Where to Read Dandadan Legally",
        "body": [
          "MANGA Plus shows the three latest chapters for free. Older back-catalog chapters require a MANGA Plus MAX subscription, a Viz Shonen Jump subscription ($2.99/mo), or the printed graphic novel volumes on [Amazon](https://www.amazon.com/s?k=Dandadan+manga+volume+1&i=stripbooks&tag=mangapulse-20)."
        ],
        "table": {
          "headers": [
            "Option",
            "Best for",
            "Official Link"
          ],
          "rows": [
            [
              "MANGA Plus",
              "Latest chapters, free",
              "[Dandadan on MANGA Plus](https://mangaplus.shueisha.co.jp/titles/100171)"
            ],
            [
              "Shonen Jump (Viz)",
              "Full archive, plus latest chapters",
              "[viz.com/shonen-jump](https://www.viz.com/shonen-jump)"
            ],
            [
              "Print & Paperback Volumes",
              "Owning the physical books",
              "[Amazon (Dandadan Manga)](https://www.amazon.com/s?k=Dandadan+manga+volume+1&i=stripbooks&tag=mangapulse-20)"
            ],
            [
              "Anime (Seasons 1–2)",
              "Watching the animated series",
              "[Crunchyroll](https://www.crunchyroll.com) · [Netflix](https://www.netflix.com)"
            ]
          ]
        }
      },
      {
        "heading": "About Creator Yukinobu Tatsu & FAQ",
        "body": [
          "Before Dandadan, Yukinobu Tatsu worked as an assistant to prominent manga artists, including Tatsuki Fujimoto (Chainsaw Man) and Yuji Kaku (Hell's Paradise). That background shows in the series' energetic action paneling and intricate monster designs.",
          "**Is the Dandadan manga finished?** No. It is ongoing and serializing weekly.",
          "**Which chapter should I start at after Season 2?** Chapter 72.",
          "**When is Season 3?** 2027, according to official production announcements.",
          "**Is Dandadan free to read?** The latest three chapters are free on MANGA Plus and Viz without an account.",
          "Related reading: [Chainsaw Man reading guide →](/guides/chainsaw-man-reading-order-and-release-guide)"
        ]
      }
    ],
    "relatedSlugs": [
      "chainsaw-man-reading-order-and-release-guide",
      "spy-x-family-complete-arc-roadmap-and-canon-timeline",
      "official-manga-simulpub-guide-2026"
    ],
    "lastVerified": "November 2026"
  },
  {
    "slug": "digital-manga-licensing-and-scanlation-impact",
    "title": "How Manga Licensing Works & Piracy Impact",
    "summary": "How manga goes from Japanese magazines to your phone: licensing rights, creator royalties, why official simulpubs beat delays, and print impact.",
    "category": "Industry Analysis",
    "author": "Mahir Tariq",
    "publishedAt": "November 28, 2026",
    "readTime": "7 min read",
    "coverImage": "/images/guides/101517-FrJtb3Th3HtF.jpg",
    "tags": [
      "Manga Licensing",
      "Publishing Industry",
      "Mangaka Royalties",
      "Anti-Piracy",
      "MANGA Plus",
      "Viz Media"
    ],
    "sections": [
      {
        "heading": "How Manga Licensing Works: Who Owns It and Who Gets Paid",
        "body": [
          "When you open a chapter in English, a lot has happened behind the scenes: rights have been negotiated, a translation has been commissioned, and a platform has been paid to host it. This guide explains that chain in plain terms, what piracy does to it, and where readers fit in.",
          "• Japanese publishers (Shueisha, Kodansha, Shogakukan and others) usually hold the rights, not the individual artist.",
          "• English publishers and platforms license those rights to translate and distribute in specific regions.",
          "• How much reaches the creator depends on their publishing contract. It is not a fixed percentage of every overseas purchase.",
          "• Piracy undercuts the whole chain, and publishers are now pursuing unauthorized distributors through criminal courts and automated AI tools."
        ],
        "table": {
          "headers": [
            "Role",
            "What they do",
            "Examples"
          ],
          "rows": [
            [
              "Mangaka (creator)",
              "Writes and draws the series, often with studio assistants",
              "The artist and their workshop"
            ],
            [
              "Japanese publisher",
              "Serializes the series, holds IP and negotiates foreign rights",
              "Shueisha, Kodansha, Shogakukan"
            ],
            [
              "Licensing agency",
              "Handles inquiries from foreign publishers and sets terms",
              "In-house rights divisions or specialist agencies"
            ],
            [
              "English publisher / platform",
              "Licenses, translates, letters, edits and distributes",
              "Viz Media, Yen Press, Seven Seas, MANGA Plus"
            ],
            [
              "Reader",
              "Pays, subscribes or reads free official chapters with ads",
              "Global manga community"
            ]
          ]
        }
      },
      {
        "heading": "The International Rights & Distribution Chain",
        "image": {
          "src": "/images/guides/106130-4UbnMTU80zur.jpg",
          "alt": "Official licensed manga publication artwork",
          "caption": "International licensing agreements allow global platforms like MANGA Plus, Viz Media, and K Manga to publish simultaneous translated chapters worldwide."
        },
        "body": [
          "When a series is licensed abroad, the foreign publisher negotiates with the Japanese publisher or its licensing agency, not the mangaka directly. The contract defines: **Territory** (which countries are covered), **Format** (print, digital, audio), **Term** (license duration), and **Fees** (minimum guarantees plus royalties on sales).",
          "**Three Common Models**:",
          "1. **Print licensing**: A publisher like Viz or Yen Press translates and sells physical and digital graphic novels, usually following the Japanese volume releases.",
          "2. **Digital simulpub licensing**: A platform releases translated chapters simultaneously with Japan. Shueisha's MANGA Plus is available worldwide except China, Japan and South Korea, while Viz's services are mainly tied to English-speaking territories.",
          "3. **Direct global platforms**: Japanese publishers operate direct-to-consumer portals worldwide, eliminating overseas middlemen."
        ]
      },
      {
        "heading": "Who Actually Gets Paid?",
        "body": [
          "A common misconception is that a set percentage of every overseas subscription dollar goes straight to the mangaka's bank account. In reality, foreign licensing revenue is paid to the Japanese publisher first under the terms of the master license.",
          "The creator's share depends on their specific publishing contract. Creators generally receive royalties on Japanese domestic tankobon sales, and their foreign contract terms determine what portion of international licensing royalties they collect.",
          "Buying officially supports the creator in two vital ways: it keeps the series commercially healthy (justifying continued serialization and anime greenlights), and it reduces reliance on pirate aggregators that pay creators zero."
        ]
      },
      {
        "heading": "What Piracy Really Costs: Sourced Data & Caveats",
        "body": [
          "**Scale of the problem**: A study by the anti-piracy group ABJ examined 913 unauthorized websites and found approximately **2.8 billion visits in one month**, with total viewing time around 700 million hours. It estimated annual theoretical losses at around **¥8.5 trillion** (about US$55 billion).",
          "**Caveat on the calculation**: That figure assumes every 30 minutes of pirate reading equals one lost ¥500 tankobon sale, assuming every pirate reader would otherwise have bought the book. Industry analysts consider this an upper-bound measure of consumption volume rather than actual lost cash revenue.",
          "**Language and Country Demographics**: English was the single most common language on pirate sites at **51%**. By country viewing share, Indonesia accounted for 12.8%, Japan accounted for 12.4%, and the United States accounted for 11.2%."
        ]
      },
      {
        "heading": "Landmark Legal Actions & Industry Responses",
        "body": [
          "Japanese publishers and international authorities have escalated legal enforcement against unauthorized aggregators:",
          "• **Mangamura Ruling (April 2024)**: The Tokyo District Court ordered the operator to pay ¥1.7 billion to Shogakukan, Kadokawa, and Shueisha.",
          "• **Cloudflare Ruling (November 2025)**: The Tokyo District Court ordered Cloudflare to pay ¥500 million to four Japanese manga publishers for caching pirate infrastructure.",
          "• **Bato.to Takedown (November 2025)**: Following the arrest of the main administrator, CODA confirmed the site and 60 associated mirror portals were permanently shut down by authorities.",
          "• **AI Translation Tools**: Shueisha and Shogakukan have backed Mantra, an AI-assisted translation platform designed to release official foreign simulpubs faster and cheaper."
        ]
      },
      {
        "heading": "What Readers Can Do to Support Creators",
        "body": [
          "• **Start with free official options**: [MANGA Plus](https://mangaplus.shueisha.co.jp) and the free chapters on [Viz](https://www.viz.com/shonen-jump) cost nothing and count toward official readership metrics.",
          "• **Subscribe where your series lives**: See our [simulpub guide](/guides/official-manga-simulpub-guide-2026).",
          "• **Buy physical volumes for series you love**: Graphic novels and box sets on [Amazon Books](https://www.amazon.com/s?k=manga+box+set&i=stripbooks&tag=mangapulse-20) keep a series commercially viable.",
          "• **Borrow through library apps**: [Libby](https://libbyapp.com) and [Hoopla](https://www.hoopladigital.com) allow you to read complete graphic novels at no cost with a library card.",
          "**Frequently Asked Questions**:",
          "**Does buying an English volume pay the mangaka directly?** Revenue goes to the publisher under the license; creator royalties depend on contract terms.",
          "**Is reading free chapters on MANGA Plus helpful?** Yes, it is 100% legal and registers as official readership that publishers track.",
          "**Why isn't every series licensed everywhere?** Licenses are negotiated on a territory-by-territory basis, so regional availability varies."
        ]
      }
    ],
    "relatedSlugs": [
      "official-manga-simulpub-guide-2026",
      "where-to-legally-read-korean-manhwa-guide",
      "berserk-reading-order-and-arc-chronology-guide"
    ],
    "lastVerified": "November 2026"
  },
  {
    "slug": "berserk-reading-order-and-arc-chronology-guide",
    "title": "Berserk Reading Order, Arcs & Anime Gaps",
    "summary": "Complete Berserk reading guide: all 5 arcs with chapter ranges, what each anime skipped, Studio Gaga's continuation, and Dark Horse editions.",
    "category": "Reading Guide",
    "author": "Mahir Tariq",
    "publishedAt": "November 28, 2026",
    "readTime": "8 min read",
    "coverImage": "/images/guides/30002-3TuoSMl20fUX.jpg",
    "tags": [
      "Berserk",
      "Kentaro Miura",
      "Guts",
      "Studio Gaga",
      "Kouji Mori",
      "Dark Horse",
      "Reading Order"
    ],
    "sections": [
      {
        "heading": "Berserk Reading Order: Every Arc, the Anime Gaps, and Where to Read",
        "body": [
          "Kentaro Miura's Berserk is one of the most influential dark fantasy manga ever made. It is also unfinished: Miura died in May 2021, and the story is being continued by his studio under the supervision of his lifelong friend Kouji Mori.",
          "The structure is unusual, with a long flashback in the middle, so a guide helps. This one covers the arcs, what the anime skips, and where to read officially."
        ],
        "callout": {
          "title": "Content Warning",
          "text": "Berserk is a mature series with graphic violence and psychological horror. The most intense and disturbing content is concentrated in the Golden Age arc."
        },
        "table": {
          "headers": [
            "Aspect",
            "Details"
          ],
          "rows": [
            [
              "Creator",
              "Kentaro Miura (died May 2021)"
            ],
            [
              "Continuation",
              "Studio Gaga, supervised by Kouji Mori"
            ],
            [
              "Magazine",
              "Young Animal (Hakusensha)"
            ],
            [
              "Status",
              "Ongoing, irregular schedule"
            ],
            [
              "Started",
              "1989 (Monthly Animal House), Young Animal since 1992"
            ],
            [
              "English edition",
              "Dark Horse Comics"
            ]
          ]
        }
      },
      {
        "heading": "Reading Order: Start at the Beginning",
        "body": [
          "Read in publication order, from Volume 1. The first arc (Black Swordsman) is set after the second (Golden Age) in story time, but Miura placed it first for a deliberate thematic reason, and the narrative works best that way.",
          "The Black Swordsman arc takes place between chapters 94 and 95 chronologically, which is why the opening chapters drop readers into media res with Guts already bearing the Brand of Sacrifice."
        ],
        "table": {
          "headers": [
            "#",
            "Arc Name",
            "Chapters",
            "Volumes"
          ],
          "rows": [
            [
              "1",
              "Black Swordsman",
              "0-1 to 0-8 (8 prologue episodes)",
              "1–3"
            ],
            [
              "2",
              "Golden Age (flashback)",
              "0-9 to 94",
              "3–14"
            ],
            [
              "3",
              "Conviction",
              "95–176",
              "14–21"
            ],
            [
              "4",
              "Millennium Falcon",
              "177–307",
              "22–35"
            ],
            [
              "5",
              "Fantasia",
              "308 onward",
              "35 onward"
            ]
          ]
        }
      },
      {
        "heading": "What the Anime Covers (and What It Doesn't)",
        "image": {
          "src": "/images/guides/10218-dzK2H746bXEZ.jpg",
          "alt": "Berserk Golden Age Arc film trilogy official artwork",
          "caption": "The 2012–2013 Golden Age film trilogy restored key characters omitted from the 1997 anime, including the Skull Knight."
        },
        "body": [
          "None of the animated adaptations reach the end of the manga. The most recent television anime stops in the first half of the Millennium Falcon arc.",
          "**The 1997 Anime's Gaps**: To fit 25 episodes, the 1997 television series removed characters including Puck and the Skull Knight. As a result, the finale leaves Guts's survival of the Eclipse unexplained. The 2012–2013 films restored these vital elements."
        ],
        "table": {
          "headers": [
            "Adaptation",
            "Years",
            "Covers",
            "Notes"
          ],
          "rows": [
            [
              "Berserk (TV)",
              "1997–98",
              "Part of Black Swordsman, then Golden Age (25 episodes)",
              "Ends right after the Eclipse"
            ],
            [
              "The Golden Age Arc (films I–III)",
              "2012–13",
              "Golden Age retelling",
              "First animated appearance of the Skull Knight"
            ],
            [
              "Berserk (TV)",
              "2016–17",
              "Conviction arc, then start of Millennium Falcon",
              "Sequel to the films"
            ],
            [
              "Golden Age Arc: Memorial Edition",
              "2022",
              "Golden Age, re-cut from films",
              "Episodic series format"
            ]
          ]
        }
      },
      {
        "heading": "Where to Start if You've Watched the Anime",
        "body": [
          "Because every animated adaptation cuts subplots, side characters, and worldbuilding, starting the manga from Volume 1 remains the universally recommended path."
        ],
        "table": {
          "headers": [
            "You've seen...",
            "Start the manga at..."
          ],
          "rows": [
            [
              "Nothing",
              "Volume 1"
            ],
            [
              "The 1997 series",
              "Volume 1 (you'll cover the same story with the missing pieces like Skull Knight and Puck)"
            ],
            [
              "The films",
              "Volume 1, or the Conviction arc (Volume 14) if you want to move forward quickly"
            ],
            [
              "The 2016–17 series",
              "Chapter 95 for a refresher, then continue into the Millennium Falcon arc (Volume 22)"
            ]
          ]
        }
      },
      {
        "heading": "After Miura: The Studio Gaga Continuation",
        "image": {
          "src": "/images/guides/bx30002-Cul4OeN7bYtn.jpg",
          "alt": "Berserk Volume 1 official manga cover by Kentaro Miura",
          "caption": "Kentaro Miura's dark fantasy epic continues under Studio Gaga and Kouji Mori, with complete English editions published by Dark Horse."
        },
        "body": [
          "Kentaro Miura died in May 2021. His final chapter, Chapter 364, was published posthumously that September, and the series resumed in June 2022 as 'Original work by Kentaro Miura, Manga by Studio Gaga, Supervised by Kouji Mori' starting at Chapter 365.",
          "Mori, a childhood friend and fellow mangaka, has said the team works from Miura's notes and their personal discussions over decades. The art is executed by Miura's dedicated assistants at Studio Gaga, carrying the narrative forward from where he left it.",
          "**Release Schedule**: Young Animal publishes every two weeks, but Berserk appears irregularly rather than every issue. Chapters often arrive in concentrated bursts after long breaks."
        ]
      },
      {
        "heading": "Where to Read Berserk Officially & FAQ",
        "body": [
          "Berserk is not hosted on MANGA Plus or Viz's simulpub apps. It is published in English by Dark Horse Comics across standard paperbacks and oversized faux-leather Deluxe Editions collecting three volumes each.",
          "• **Dark Horse Volumes & Deluxe Editions**: Print collectors' definitive format on [Amazon (Berserk Deluxe)](https://www.amazon.com/s?k=Berserk+Deluxe+Edition+manga&i=stripbooks&tag=mangapulse-20).",
          "• **Digital Volumes**: [Amazon Kindle](https://www.amazon.com/s?k=Berserk+manga+kindle&i=digital-text&tag=mangapulse-20) and BookWalker.",
          "• **Public Library Borrowing**: Free digital volumes via [Libby](https://libbyapp.com) and [Hoopla](https://www.hoopladigital.com).",
          "**Can I skip the Black Swordsman arc?** No. It introduces the psychological tone, the Brand of Sacrifice, and Guts's relentless mission.",
          "**Do I need to watch the anime first?** No. The manga is the definitive experience; adaptations cover only a fraction of the overarching narrative.",
          "**Is Berserk finished?** No. Studio Gaga and Kouji Mori are actively continuing serialization.",
          "Related reading: [Vinland Saga reading guide →](/guides/vinland-saga-reading-guide-the-four-major-sagas)"
        ]
      }
    ],
    "relatedSlugs": [
      "vinland-saga-reading-guide-the-four-major-sagas",
      "tokyo-ghoul-and-tokyo-ghoul-re-complete-reading-guide",
      "chainsaw-man-reading-order-and-release-guide"
    ],
    "lastVerified": "November 2026"
  },
  {
    "slug": "solo-leveling-to-ragnarok-sequel-reading-guide",
    "title": "Solo Leveling to Ragnarok: Reading Order",
    "summary": "How to read Solo Leveling and Ragnarok: 179 chapters, 21-chapter epilogue, manhwa vs novel status, and where to read every sequel officially.",
    "category": "Reading Guide",
    "author": "Mahir Tariq",
    "publishedAt": "November 28, 2026",
    "readTime": "6 min read",
    "coverImage": "/images/guides/105398-4UrEhdqZukrg.jpg",
    "tags": [
      "Solo Leveling",
      "Solo Leveling Ragnarok",
      "Sung Jinwoo",
      "Sung Suho",
      "Manhwa",
      "Webnovel",
      "Reading Order"
    ],
    "sections": [
      {
        "heading": "Solo Leveling to Ragnarok: How to Read the Sequel",
        "body": [
          "Solo Leveling is complete, and its official sequel, Solo Leveling: Ragnarok, continues the story with the next generation. The two series connect through an essential epilogue that many casual readers inadvertently skip.",
          "This guide details the complete canonical reading order, the current status of the sequel, and where to read each part legally."
        ],
        "table": {
          "headers": [
            "Aspect",
            "Solo Leveling",
            "Solo Leveling: Ragnarok"
          ],
          "rows": [
            [
              "Original author",
              "Chugong",
              "Daul (with Chugong's blessing)"
            ],
            [
              "Protagonist",
              "Sung Jinwoo",
              "Sung Suho (Jinwoo's son)"
            ],
            [
              "Manhwa status",
              "Complete: 200 chapters",
              "On hiatus at roughly chapter 68"
            ],
            [
              "Novel status",
              "Complete: 270 chapters",
              "Complete in Korean and English"
            ],
            [
              "Manhwa art",
              "Jang Sung-rak (DUBU, REDICE)",
              "JIN (REDICE Studio)"
            ],
            [
              "English print",
              "Yen Press",
              "[Amazon Books](https://www.amazon.com/s?k=Solo+Leveling+manhwa+paperback&i=stripbooks&tag=mangapulse-20)"
            ]
          ]
        }
      },
      {
        "heading": "The Definitive Reading Order",
        "image": {
          "src": "/images/guides/151807-37yfQA3ym8PA.jpg",
          "alt": "Solo Leveling anime official visual featuring Sung Jinwoo and shadow army",
          "caption": "The 21-chapter epilogue (Chapters 180–200) bridges Sung Jinwoo's completed journey directly into the next generation."
        },
        "body": [
          "1. **Solo Leveling Manhwa, Chapters 1–179**: The complete main story covering Sung Jinwoo's rise from E-rank hunter to Shadow Monarch.",
          "2. **Side Stories and Epilogue, Chapters 180–200**: 21 canonical chapters set after the main ending. They explore Jinwoo's family life and directly establish Suho's powers and origin.",
          "3. **Solo Leveling: Ragnarok**: Read the sequel manhwa up to Chapter 68, then continue into the completed webnovel.",
          "**If you came from the anime**: Season 2 adapted up to roughly Chapter 110. The television anime does not reach the epilogue, so readers must finish Chapters 180–200 before starting Ragnarok."
        ]
      },
      {
        "heading": "What Ragnarok is About & Current Serialization Status",
        "body": [
          "Ragnarok follows Sung Suho in a world once again threatened by dimensional gates. The narrative introduces a formidable extraterrestrial threat known as the Itarim (Outer Gods) and expands upon the Monarch mythology.",
          "**The Manhwa Hiatus**: The Ragnarok manhwa paused following Season 2 (at Chapter 68). Reports indicate illustrator JIN began mandatory South Korean military service (typically 18–21 months). The production committee confirmed Season 3 is planned, but no return date has been announced."
        ],
        "table": {
          "headers": [
            "Format",
            "Status",
            "Notes"
          ],
          "rows": [
            [
              "Novel (Korean)",
              "Finished",
              "Completed in July 2025"
            ],
            [
              "Novel (English)",
              "Finished",
              "All final translated chapters released August 2026"
            ],
            [
              "Manhwa (Digital)",
              "On hiatus",
              "Paused at chapter 68; Season 3 planned"
            ],
            [
              "Manhwa (English print)",
              "Releasing",
              "Volume 1 & 2 on [Amazon](https://www.amazon.com/s?k=Solo+Leveling+Ragnarok+manhwa&i=stripbooks&tag=mangapulse-20)"
            ]
          ]
        }
      },
      {
        "heading": "Should You Read the Webnovel Instead?",
        "image": {
          "src": "/images/guides/bx179445-ho0nb7baJ1a5.jpg",
          "alt": "Solo Leveling: Ragnarok official manhwa cover featuring Sung Suho",
          "caption": "Solo Leveling: Ragnarok follows Jinwoo's son, Sung Suho, confronting the cosmic Itarim across an ongoing manhwa and complete webnovel."
        },
        "body": [
          "If you want the complete Ragnarok story right now, yes. The webnovel by Daul is 100% finished in both Korean and English, providing several hundred chapters of story beyond the manhwa's hiatus point.",
          "The manhwa delivers REDICE Studio's signature visual spectacle, but will remain paused until production resumes."
        ]
      },
      {
        "heading": "Where to Read Officially & FAQ",
        "body": [
          "⚠️ **Tapas Closure Notice**: Tapas will terminate service on March 31, 2027. Unlocked content will not transfer. Check our [Korean manhwa platform guide](/guides/where-to-legally-read-korean-manhwa-guide) for details.",
          "• **Solo Leveling Manhwa**: [Tappytoon](https://www.tappytoon.com) (digital) and [Amazon Books](https://www.amazon.com/s?k=Solo+Leveling+manhwa+paperback&i=stripbooks&tag=mangapulse-20) (print graphic novels).",
          "• **Solo Leveling Novel**: [Webnovel](https://www.webnovel.com) and hardcovers on [Amazon](https://www.amazon.com/s?k=Solo+Leveling+hardcover&i=stripbooks&tag=mangapulse-20).",
          "• **Ragnarok Manhwa & Novel**: Tappytoon and physical editions on [Amazon](https://www.amazon.com/s?k=Solo+Leveling+Ragnarok+manhwa&i=stripbooks&tag=mangapulse-20).",
          "**Do I need to read the side stories before Ragnarok?** Yes. Chapters 180–200 are canon and set up the foundation for Suho's journey.",
          "**Is Solo Leveling finished?** Yes. The story is complete across 200 chapters.",
          "**Is the Ragnarok manhwa cancelled?** No, it is on a temporary production hiatus.",
          "Related reading: [Where to read manhwa legally →](/guides/where-to-legally-read-korean-manhwa-guide)"
        ]
      }
    ],
    "relatedSlugs": [
      "tower-of-god-complete-reading-order-and-lore-guide",
      "omniscient-readers-viewpoint-webtoon-vs-webnovel-guide",
      "where-to-legally-read-korean-manhwa-guide"
    ],
    "lastVerified": "November 2026"
  },
  {
    "slug": "jujutsu-kaisen-manga-continuation-and-culling-game-guide",
    "title": "Jujutsu Kaisen Manga After Season 3 Guide",
    "summary": "Finished JJK Season 3? Pick up at chapter 178. Full Culling Game & Shinjuku arc table, anime-to-manga map, Modulo sequel, and legal apps.",
    "category": "Reading Guide",
    "author": "Mahir Tariq",
    "publishedAt": "November 28, 2026",
    "lastVerified": "November 2026",
    "readTime": "7 min read",
    "coverImage": "/images/guides/101517-FrJtb3Th3HtF.jpg",
    "tags": [
      "Jujutsu Kaisen",
      "Culling Game",
      "Gege Akutami",
      "Shinjuku Showdown",
      "Reading Order",
      "MAPPA"
    ],
    "relatedSlugs": [
      "chainsaw-man-reading-order-and-release-guide",
      "dandadan-manga-guide-and-simulpub-timing",
      "tokyo-ghoul-and-tokyo-ghoul-re-complete-reading-guide"
    ],
    "sections": [
      {
        "heading": "Jujutsu Kaisen Manga Guide: Where to Start After the Anime",
        "body": [
          "Gege Akutami's Jujutsu Kaisen is complete. The manga ran from March 2018 to late September 2024 and ended with chapter 271, so you can read the whole story now with no waiting for new chapters.",
          "The anime has adapted a large part of it, with more to come. This guide shows exactly where each season stops, so you can pick up the manga from the right chapter.",
          "Spoilers note: Arc names only. No plot or character outcomes are revealed below."
        ],
        "table": {
          "headers": [
            "Attribute",
            "Details"
          ],
          "rows": [
            [
              "Creator",
              "Gege Akutami"
            ],
            [
              "Manga status",
              "Complete, 271 chapters in 30 volumes"
            ],
            [
              "Serialization",
              "Weekly Shonen Jump, March 2018 – September 2024"
            ],
            [
              "Prequel",
              "Jujutsu Kaisen 0 (separate volume & 2021 film)"
            ],
            [
              "Sequel / Spin-off",
              "Jujutsu Kaisen Modulo (story by Akutami, art by Yuji Iwasaki)"
            ],
            [
              "Anime Adaptations",
              "Season 1 (2020), Season 2 (2023), Season 3 Part 1 (Jan–Mar 2026)"
            ]
          ]
        }
      },
      {
        "heading": "Where to Start After the Anime",
        "body": [
          "Season 3 Part 1 ends around chapter 177. Chapter numbers can differ slightly depending on how a platform splits chapters, so check the preceding chapter's events if you want to be sure."
        ],
        "table": {
          "headers": [
            "You've watched…",
            "Start the manga at…"
          ],
          "rows": [
            [
              "Nothing",
              "Chapter 1"
            ],
            [
              "Season 1",
              "Chapter 65"
            ],
            [
              "Season 2",
              "Chapter 137"
            ],
            [
              "Season 3 Part 1",
              "About chapter 178"
            ]
          ]
        }
      },
      {
        "heading": "Every Arc, with Chapter Ranges",
        "image": {
          "src": "/images/guides/101517-FrJtb3Th3HtF.jpg",
          "alt": "Jujutsu Kaisen key visual featuring Yuji Itadori and Jujutsu Tech sorcerers",
          "caption": "From the Shibuya Incident into the Culling Game and Shinjuku Showdown, Akutami's modern dark fantasy spans 271 chapters."
        },
        "body": [
          "Arc boundaries differ by a chapter or two between sources (for example, the Culling Game is listed as ending at 221 or 222). The ranges below are the most common official breakdowns.",
          "Jujutsu Kaisen 0, the prequel, is a separate volume that has also been adapted as a 2021 film. You can read it any time, but most people read it after the first arc or after the main series."
        ],
        "table": {
          "headers": [
            "Arc",
            "Chapters",
            "Anime Coverage"
          ],
          "rows": [
            [
              "Introduction",
              "1–5",
              "Season 1"
            ],
            [
              "Cursed Womb",
              "6–9",
              "Season 1"
            ],
            [
              "Cursed Training",
              "10–18",
              "Season 1"
            ],
            [
              "Vs. Mahito",
              "19–31",
              "Season 1"
            ],
            [
              "Kyoto Goodwill Event",
              "32–54",
              "Season 1"
            ],
            [
              "Death Painting",
              "55–64",
              "Season 1"
            ],
            [
              "Hidden Inventory (Gojo's Past)",
              "65–79",
              "Season 2"
            ],
            [
              "Shibuya Incident",
              "79–136",
              "Season 2"
            ],
            [
              "Itadori's Extermination",
              "137–143",
              "Season 3"
            ],
            [
              "Perfect Preparation",
              "144–158",
              "Season 3"
            ],
            [
              "Culling Game",
              "159–221",
              "Season 3 Part 1 covers the first half"
            ],
            [
              "Shinjuku Showdown",
              "222–271",
              "Not yet adapted"
            ]
          ]
        }
      },
      {
        "heading": "What's Next in the Anime & Jujutsu Kaisen Modulo",
        "body": [
          "• **Season 3 Part 1**: The Culling Game Part 1 aired as 12 episodes from January 8 to March 26, 2026.",
          "• **Season 3 Part 2 (Season 4)**: Announced the day the Part 1 finale aired, and MAPPA has it in active production. No official premiere date has been confirmed yet.",
          "• **Jujutsu Kaisen: Execution**: A theatrical compilation film of the Shibuya Incident premiered in Japan on November 7, 2025, and included the first two Culling Game episodes.",
          "• **Jujutsu Kaisen Modulo**: A short sequel from the original universe, with the story written by Gege Akutami and art by Yuji Iwasaki. It began in September 2025. Check official publisher pages for current status and international releases."
        ]
      },
      {
        "heading": "Where to Read Jujutsu Kaisen Officially & FAQ",
        "body": [
          "For complete platform comparisons, check our [simulpub guide](/guides/official-manga-simulpub-guide-2026).",
          "**Is the Jujutsu Kaisen manga finished?** Yes. It concluded in late September 2024 with chapter 271.",
          "**Where does Season 3 end in the manga?** Around chapter 177. Start reading at chapter 178.",
          "**When is Season 4 or Culling Game Part 2?** It is currently in production at MAPPA; no release date has been confirmed.",
          "**How many chapters are in the Culling Game arc?** Approximately 63 chapters, spanning from chapter 159 to 221.",
          "**Do I need to read Jujutsu Kaisen 0?** It is optional but adds vital emotional context for Yuta Okkotsu and Suguru Geto.",
          "**Is the manga identical to the anime?** They follow the exact same storyline, though MAPPA expands action sequences and reorders minor scenes for cinematic pacing."
        ],
        "table": {
          "headers": [
            "Option",
            "Best for",
            "Link"
          ],
          "rows": [
            [
              "MANGA Plus",
              "Free first and latest chapters, plus MAX subscription",
              "[mangaplus.shueisha.co.jp](https://mangaplus.shueisha.co.jp)"
            ],
            [
              "Shonen Jump (Viz)",
              "Complete 271-chapter digital archive in English",
              "[viz.com/shonen-jump](https://www.viz.com/shonen-jump)"
            ],
            [
              "Print and digital volumes",
              "Owning physical volumes and box sets",
              "[Amazon (Jujutsu Kaisen Volumes)](https://www.amazon.com/s?k=Jujutsu+Kaisen+manga+volume&i=stripbooks&tag=mangapulse-20)"
            ],
            [
              "Library apps",
              "Borrowing volumes for free with library card",
              "[Libby](https://libbyapp.com) · [Hoopla](https://www.hoopladigital.com)"
            ],
            [
              "Anime (Seasons 1–3 Part 1)",
              "Watching the animated series",
              "[Crunchyroll](https://www.crunchyroll.com)"
            ]
          ]
        }
      }
    ]
  },
  {
    "slug": "omniscient-readers-viewpoint-webtoon-vs-webnovel-guide",
    "title": "Omniscient Reader: Webtoon vs Webnovel Guide",
    "summary": "Compare Omniscient Reader's Viewpoint webtoon and 551-chapter novel: pacing, Season 2 return, English print volumes, and official platforms.",
    "category": "Reading Guide",
    "author": "Mahir Tariq",
    "publishedAt": "November 28, 2026",
    "lastVerified": "November 2026",
    "readTime": "6 min read",
    "coverImage": "/images/guides/119257-RtxJMRCunHXc.jpg",
    "tags": [
      "Omniscient Reader",
      "Webtoon",
      "Webnovel",
      "singNsong",
      "REDICE Studio",
      "Ize Press"
    ],
    "relatedSlugs": [
      "tower-of-god-complete-reading-order-and-lore-guide",
      "solo-leveling-to-ragnarok-sequel-reading-guide",
      "where-to-legally-read-korean-manhwa-guide"
    ],
    "sections": [
      {
        "heading": "Omniscient Reader's Viewpoint: Webtoon vs Novel in 2026",
        "body": [
          "Omniscient Reader's Viewpoint (often shortened to ORV) follows Kim Dokja, an ordinary office worker whose only comfort was a long-running web novel titled Three Ways to Survive in a Ruined World. On the day it ends after over 3,000 chapters, its apocalyptic scenarios abruptly begin happening in real life—and he is the only reader who knows how the world ends.",
          "It exists as both a complete Korean web novel and an ongoing serialized webtoon, and they stand at very different narrative milestones. This guide explains which to read first and where each format stands.",
          "Spoilers note: Premise only. No scenario or plot outcomes are revealed below."
        ],
        "table": {
          "headers": [
            "Format",
            "Web Novel",
            "Webtoon"
          ],
          "rows": [
            [
              "Author",
              "singNsong (Sing Shong)",
              "Adapted from the novel by REDICE Studio"
            ],
            [
              "Artist",
              "None (Prose novel)",
              "Sleepy-C (REDICE Studio)"
            ],
            [
              "Status",
              "Complete, 551 main chapters (2018–2020) + side stories",
              "Ongoing, Season 2 began November 24, 2026"
            ],
            [
              "Narrative Progress",
              "100% of the core story complete",
              "About 49% of the novel at the end of Season 1"
            ],
            [
              "Official English",
              "Ize Press physical novel editions",
              "WEBTOON app and Ize Press print graphic novels"
            ]
          ]
        }
      },
      {
        "heading": "Webtoon or Novel: Which Should You Read First?",
        "body": [
          "A spoiler warning: the webtoon is only about halfway through the story (roughly 49%), so reading the novel will reveal major future scenario outcomes. If you want to experience the visual cliffhangers in pure sequence, stick with the comic.",
          "The webtoon also trims some of Kim Dokja's deeper philosophical inner monologues, so novel readers note that the prose provides unmatched psychological depth for the characters' motivations."
        ],
        "table": {
          "headers": [
            "If you want…",
            "Choose…"
          ],
          "rows": [
            [
              "Free reading in English with stunning full-color art",
              "The webtoon on WEBTOON"
            ],
            [
              "The complete story from beginning to end right now",
              "The novel (Munpia / Ize Press)"
            ],
            [
              "To avoid comic spoilers and enjoy weekly surprises",
              "Stay with the webtoon as Season 2 releases"
            ],
            [
              "A physical collector edition on your bookshelf",
              "Ize Press volumes of either format"
            ]
          ]
        }
      },
      {
        "heading": "Where the Webtoon & Novel Stand",
        "image": {
          "src": "/images/guides/119257-RtxJMRCunHXc.jpg",
          "alt": "Kim Dokja and Yoo Joonghyuk in Omniscient Reader official art",
          "caption": "Season 1 concluded at Episode 311; Season 2 officially launched November 24, 2026 starting from Episode 312."
        },
        "body": [
          "• **Webtoon Season 1**: Concluded at chapter 311 in June 2026 after adapting nearly half the original webnovel.",
          "• **Webtoon Season 2**: Began serialization on November 24, 2026, picking up directly with chapter 312.",
          "• **English Scheduling**: English chapters release weekly on Tuesdays on WEBTOON.",
          "• **The Web Novel**: The original ran on Munpia from January 2018 to January 2020, ending its main storyline at 551 chapters. A sequel series of side stories began in February 2024. The revised Korean e-book encompasses 20 volumes.",
          "• **English Print Releases**: Ize Press has been publishing full-color webtoon volumes since 2023 (Volume 12 arrived October 2026, Volume 13 scheduled January 2027). The English prose novel from Ize Press launched in July 2025 (Volume 5 scheduled November 2026).",
          "• **Anime Adaptation**: Aniplex and Crunchyroll officially announced a television anime adaptation at Anime Expo 2024. Production is underway with no confirmed premiere date."
        ]
      },
      {
        "heading": "Where to Read Officially & FAQ",
        "body": [
          "For broader webtoon apps and token economies, check our [Korean manhwa platform guide](/guides/where-to-legally-read-korean-manhwa-guide).",
          "**Is Omniscient Reader's Viewpoint finished?** The original novel is complete. The webtoon is ongoing, with Season 2 launching November 24, 2026.",
          "**How much of the novel has the comic adapted?** Approximately 49% through the end of Season 1 (chapter 311).",
          "**Is it on WEBTOON in English?** Yes, titled Omniscient Reader, updated weekly on Tuesdays.",
          "**Can I read the novel in English?** Yes, via Ize Press's official physical volumes and authorized e-books.",
          "**Is there an anime adaptation?** Yes, an anime has been greenlit by Aniplex and Crunchyroll, currently in production."
        ],
        "table": {
          "headers": [
            "Format",
            "Where to Read",
            "Link"
          ],
          "rows": [
            [
              "Webtoon (English, free)",
              "WEBTOON (as Omniscient Reader)",
              "[webtoons.com](https://www.webtoons.com)"
            ],
            [
              "Webtoon (Print volumes)",
              "Ize Press collector paperbacks",
              "[Amazon (ORV Graphic Novels)](https://www.amazon.com/s?k=Omniscient+Reader+Viewpoint+novel+manhwa&i=stripbooks&tag=mangapulse-20)"
            ],
            [
              "Novel (English print)",
              "Ize Press official translated novel",
              "[Amazon (ORV Novel)](https://www.amazon.com/s?k=Omniscient+Reader+Viewpoint+novel+ize+press&i=stripbooks&tag=mangapulse-20)"
            ],
            [
              "Library borrowing",
              "Free digital volumes with library card",
              "[Libby](https://libbyapp.com) · [Hoopla](https://www.hoopladigital.com)"
            ],
            [
              "Korean original",
              "Naver Webtoon & Munpia",
              "Official Korean Apps"
            ]
          ]
        }
      }
    ]
  },
  {
    "slug": "vinland-saga-reading-guide-the-four-major-sagas",
    "title": "Vinland Saga Guide: 4 Arcs & Ch. 100 Cutoff",
    "summary": "Finished Vinland Saga Season 2? Start at chapter 100. All 4 completed arcs through chapter 220, anime coverage, and where to read legally.",
    "category": "Reading Guide",
    "author": "Mahir Tariq",
    "publishedAt": "November 28, 2026",
    "lastVerified": "November 2026",
    "readTime": "6 min read",
    "coverImage": "/images/guides/30642-MeizzL2WDv6C.jpg",
    "tags": [
      "Vinland Saga",
      "Makoto Yukimura",
      "Thorfinn",
      "Farmland Arc",
      "Reading Order",
      "Kodansha"
    ],
    "relatedSlugs": [
      "berserk-reading-order-and-arc-chronology-guide",
      "tokyo-ghoul-and-tokyo-ghoul-re-complete-reading-guide",
      "chainsaw-man-reading-order-and-release-guide"
    ],
    "sections": [
      {
        "heading": "Vinland Saga Reading Guide: Four Arcs & Where to Start",
        "body": [
          "Makoto Yukimura's Vinland Saga is a historical epic set in the early 11th century. It begins as a visceral Viking revenge story and matures into an unforgettable meditation on violence, trauma, atonement, and the arduous pursuit of peace.",
          "The manga is completely finished: it concluded on July 25, 2025 with chapter 220, spanning 29 collected volumes over 20 years of serialization. The acclaimed anime adaptation has covered roughly half of Thorfinn's life so far.",
          "Spoilers note: None beyond arc names, chapter boundaries, and thematic tone."
        ],
        "table": {
          "headers": [
            "Attribute",
            "Details"
          ],
          "rows": [
            [
              "Creator",
              "Makoto Yukimura"
            ],
            [
              "Magazine",
              "Weekly Shonen Magazine (early), then Kodansha's Monthly Afternoon"
            ],
            [
              "Status",
              "Complete, 220 chapters in 29 volumes"
            ],
            [
              "Final Chapter",
              "Published July 25, 2025; final volume followed September 2025"
            ],
            [
              "Anime Seasons",
              "Season 1 (2019, 24 eps by WIT), Season 2 (2023, 24 eps by MAPPA)"
            ],
            [
              "Season 3 Status",
              "Not officially announced (author debunked early rumors in Jan 2026)"
            ],
            [
              "English Publisher",
              "Kodansha USA (Deluxe hardcover omnibus and digital)"
            ]
          ]
        }
      },
      {
        "heading": "The Four Arcs & Chapter Ranges",
        "body": [
          "Sources occasionally differ by one chapter on the boundary between Arcs 2 and 3 (chapter 99 vs 100). If you are picking up directly from Season 2, start at chapter 100."
        ],
        "table": {
          "headers": [
            "#",
            "Arc",
            "Chapters",
            "Volumes",
            "Tone",
            "Anime"
          ],
          "rows": [
            [
              "1",
              "War (Prologue)",
              "1–54",
              "1–8",
              "Brutal historical action, mercenary revenge",
              "Season 1"
            ],
            [
              "2",
              "Slave (Farmland)",
              "55–99",
              "8–14",
              "Quiet, deeply emotional psychological drama",
              "Season 2"
            ],
            [
              "3",
              "Eastern Expedition",
              "100–166",
              "15–21",
              "Epic nautical trade, adventure, regional conflict",
              "Not adapted"
            ],
            [
              "4",
              "Vinland",
              "167–220",
              "22–29",
              "Settlement, philosophical climax, and legacy",
              "Not adapted"
            ]
          ]
        }
      },
      {
        "heading": "Where to Start After the Anime & Will There Be Season 3?",
        "image": {
          "src": "/images/guides/30642-MeizzL2WDv6C.jpg",
          "alt": "Thorfinn Karlsefni portrait from Vinland Saga",
          "caption": "Season 1 covers chapters 1–54; Season 2 concludes at chapter 99. The Eastern Expedition begins at Chapter 100."
        },
        "body": [
          "• **Finished Nothing**: Start at Chapter 1, or watch Season 1 first.",
          "• **Finished Season 1**: Start at Chapter 55 (the Slave/Farmland arc).",
          "• **Finished Seasons 1 & 2**: Start at Chapter 100 (the Eastern Expedition arc).",
          "**Season 3 Status**: As of 2026, no Season 3 has been officially greenlit. When rumors surfaced that production was quietly underway, creator Makoto Yukimura clarified on X that no official production updates had reached him. Because the manga is 100% complete, the entire source material is ready whenever the animation committee moves forward."
        ],
        "table": {
          "headers": [
            "You've watched…",
            "Start the manga at…"
          ],
          "rows": [
            [
              "Nothing",
              "Chapter 1 (or watch Season 1 first)"
            ],
            [
              "Season 1",
              "Chapter 55"
            ],
            [
              "Seasons 1 and 2",
              "Chapter 100"
            ]
          ]
        }
      },
      {
        "heading": "Where to Read Vinland Saga Officially & FAQ",
        "body": [
          "**Is Vinland Saga finished?** Yes. The manga concluded with chapter 220 in July 2025.",
          "**Where does Season 2 end?** At chapter 99. Pick up at chapter 100.",
          "**Is Season 3 confirmed?** Not yet officially announced.",
          "**Can I read Vinland Saga for free?** Check library apps like Libby and Hoopla, which stock Kodansha's official digital volumes."
        ],
        "table": {
          "headers": [
            "Option",
            "Best for",
            "Link"
          ],
          "rows": [
            [
              "Kodansha USA Deluxe volumes",
              "Premium 2-in-1 hardcover collector editions",
              "[Amazon (Vinland Saga Deluxe)](https://www.amazon.com/s?k=Vinland+Saga+Deluxe+Edition&i=stripbooks&tag=mangapulse-20)"
            ],
            [
              "K Manga",
              "Kodansha's official digital reader",
              "[kmanga.kodansha.com](https://kmanga.kodansha.com)"
            ],
            [
              "Digital Retailers",
              "Kindle & digital reading",
              "[Amazon Kindle](https://www.amazon.com/s?k=Vinland+Saga+Kindle&i=digital-text&tag=mangapulse-20) · BookWalker"
            ],
            [
              "Library apps",
              "Borrowing complete volumes free with library card",
              "[Libby](https://libbyapp.com) · [Hoopla](https://www.hoopladigital.com)"
            ],
            [
              "Anime (Seasons 1 & 2)",
              "Watching the 48-episode adaptation",
              "Crunchyroll & Netflix"
            ]
          ]
        }
      }
    ]
  },
  {
    "slug": "tower-of-god-complete-reading-order-and-lore-guide",
    "title": "Tower of God Guide: Seasons & Hiatus Status",
    "summary": "Tower of God has 652 chapters across 3 seasons before its Season 4 hiatus. Exact anime-to-webtoon cutoffs, Urek Mazino info, and legal reading.",
    "category": "Reading Guide",
    "author": "Mahir Tariq",
    "publishedAt": "November 28, 2026",
    "lastVerified": "November 2026",
    "readTime": "6 min read",
    "coverImage": "/images/guides/85143-IKyCdaJKfa2M.jpg",
    "tags": [
      "Tower of God",
      "SIU",
      "Twenty-Fifth Baam",
      "Webtoon",
      "Naver",
      "Reading Order"
    ],
    "relatedSlugs": [
      "solo-leveling-to-ragnarok-sequel-reading-guide",
      "omniscient-readers-viewpoint-webtoon-vs-webnovel-guide",
      "where-to-legally-read-korean-manhwa-guide"
    ],
    "sections": [
      {
        "heading": "Tower of God Reading Guide: Where It Stands & Where to Start",
        "body": [
          "Tower of God by SIU debuted on June 30, 2010 on Naver Webtoon, making it one of the foundational global cornerstones of Korean digital comics. A young boy named Twenty-Fifth Baam enters a colossal, mysterious tower to pursue his companion Rachel, ascending floor by floor through grueling trials that test cunning, combat, and moral integrity.",
          "The epic spans 652 chapters across three completed seasons. Following the Season 3 finale in February 2025, the series entered an extended production hiatus with no Season 4 return date announced. With over 600 chapters available for free, now is an ideal time to catch up.",
          "Spoilers note: None beyond the core premise and overarching season structure."
        ],
        "table": {
          "headers": [
            "Attribute",
            "Details"
          ],
          "rows": [
            [
              "Creator",
              "SIU"
            ],
            [
              "Debut",
              "June 30, 2010 on Naver Webtoon"
            ],
            [
              "Structure",
              "Three seasons: 78 + 337 + 235 chapters (plus prologues)"
            ],
            [
              "Total Chapters",
              "652 continuous entries on WEBTOON"
            ],
            [
              "Current Status",
              "On hiatus following Season 3 finale (February 2025)"
            ],
            [
              "Season 4",
              "No official return date announced"
            ],
            [
              "Official English",
              "WEBTOON (free to read) and Ize Press print graphic novels"
            ],
            [
              "Anime Adaptation",
              "Season 1 (2020), Season 2 (2024 in 2 cours) on Crunchyroll"
            ]
          ]
        }
      },
      {
        "heading": "The Three Seasons & Where to Start",
        "body": [
          "On the English WEBTOON app, episodes are numbered continuously up to 652, with Season 2 starting around #79 and Season 3 around #416. On Naver's Korean service, each season is numbered separately."
        ],
        "table": {
          "headers": [
            "Season",
            "Chapters",
            "Anime Coverage"
          ],
          "rows": [
            [
              "Season 1",
              "78 chapters (+ prologue)",
              "Season 1 anime (note: the anime cuts significant lore)"
            ],
            [
              "Season 2",
              "337 chapters (+ prologue)",
              "Season 2 anime covers up to roughly Chapter 110"
            ],
            [
              "Season 3",
              "235 chapters",
              "Not yet adapted"
            ]
          ]
        }
      },
      {
        "heading": "Where to Pick Up After the Anime",
        "image": {
          "src": "/images/guides/85143-IKyCdaJKfa2M.jpg",
          "alt": "Baam, Khun, and Rak ascending the Tower in Tower of God official visual",
          "caption": "Season 2 adapted the Return of the Prince and Workshop Battle arcs up to Season 2 Chapter 110."
        },
        "body": [
          "• **Watched Nothing**: Start at Season 1, Chapter 1.",
          "• **Watched Season 1 of the Anime**: We strongly recommend starting from Season 1, Chapter 1. The anime compressed tests and altered relationship dynamics that become crucial later.",
          "• **Watched Seasons 1 & 2 of the Anime**: Start at Season 2, Chapter 111 (the beginning of the Hell Train arc).",
          "• **The Hiatus**: The Season 3 finale arrived February 23, 2025 on WEBTOON and acts as a satisfying milestone. Creator SIU has periodically paused serialization for health recovery, and the official comic page confirms the series will return for Season 4.",
          "• **Spin-Off**: A side story titled Tower of God: Urek Mazino has been publishing chapters independently."
        ],
        "table": {
          "headers": [
            "You've watched…",
            "Start the webtoon at…"
          ],
          "rows": [
            [
              "Nothing",
              "Season 1, Chapter 1"
            ],
            [
              "Season 1 Anime",
              "Season 1, Chapter 1 (worth rereading for world lore)"
            ],
            [
              "Seasons 1 & 2 Anime",
              "Season 2, around Chapter 111"
            ]
          ]
        }
      },
      {
        "heading": "Where to Read Tower of God Officially & FAQ",
        "body": [
          "**Is Tower of God finished?** No. Season 3 concluded in February 2025, and the series is currently on hiatus prior to Season 4.",
          "**Is Tower of God free?** Yes. All 652 chapters can be read free on the WEBTOON app without an account.",
          "**Where does Season 2 of the anime end?** Around Season 2, Chapter 110.",
          "**How many chapters total?** 652 continuous chapters."
        ],
        "table": {
          "headers": [
            "Option",
            "Best for",
            "Link"
          ],
          "rows": [
            [
              "WEBTOON",
              "Free English reading for all 652 chapters",
              "[webtoons.com](https://www.webtoons.com)"
            ],
            [
              "Print Graphic Novels",
              "Official full-color English collector books",
              "[Amazon (Tower of God Graphic Novels)](https://www.amazon.com/s?k=Tower+of+God+graphic+novel&i=stripbooks&tag=mangapulse-20)"
            ],
            [
              "Anime (Seasons 1 & 2)",
              "Watching the animated series",
              "[Crunchyroll](https://www.crunchyroll.com)"
            ],
            [
              "Library apps",
              "Borrowing graphic novels free with a library card",
              "[Libby](https://libbyapp.com) · [Hoopla](https://www.hoopladigital.com)"
            ]
          ]
        }
      }
    ]
  },
  {
    "slug": "hunter-x-hunter-succession-contest-arc-guide",
    "title": "Hunter x Hunter After Anime: Ch. 340 Guide",
    "summary": "Finished HxH's anime? Continue at chapter 340. Hisoka vs. Chrollo, Dark Continent, Succession Contest (to ch. 420), and hiatus status.",
    "category": "Reading Guide",
    "author": "Mahir Tariq",
    "publishedAt": "November 28, 2026",
    "lastVerified": "November 2026",
    "readTime": "6 min read",
    "coverImage": "/images/guides/30026-JXfraiazLTQe.jpg",
    "tags": [
      "Hunter x Hunter",
      "Yoshihiro Togashi",
      "Succession Contest",
      "Dark Continent",
      "Kurapika",
      "Shonen Jump"
    ],
    "relatedSlugs": [
      "blue-lock-neo-egoist-league-and-bidding-guide",
      "jujutsu-kaisen-manga-continuation-and-culling-game-guide",
      "chainsaw-man-reading-order-and-release-guide"
    ],
    "sections": [
      {
        "heading": "Hunter x Hunter After the Anime: Where to Start & What You're Walking Into",
        "body": [
          "Hunter x Hunter by Yoshihiro Togashi is universally recognized as one of shonen manga's finest masterpieces—and one of its most notoriously patient. Madhouse's 2011 anime adaptation concluded at episode 148, covering the first 339 chapters. Everything that follows exists exclusively on the printed page.",
          "This guide covers where to pick up, what the current Succession Contest arc entails, and how the series publishes in batch schedules.",
          "Spoilers note: Premise setup only. No plot outcomes or casualties within the Succession Contest are revealed."
        ],
        "table": {
          "headers": [
            "Attribute",
            "Details"
          ],
          "rows": [
            [
              "Creator",
              "Yoshihiro Togashi (also creator of Yu Yu Hakusho)"
            ],
            [
              "Serialization",
              "Weekly Shonen Jump, launched March 1998"
            ],
            [
              "Status",
              "Ongoing, serialized in irregular batch releases"
            ],
            [
              "Latest Chapter",
              "Chapter 420 (published late 2026)"
            ],
            [
              "Collected Volumes",
              "39 volumes in Japan (Volume 39 released July 3, 2026)"
            ],
            [
              "Anime Adaptation",
              "2011 television anime by Madhouse (148 episodes)"
            ]
          ]
        }
      },
      {
        "heading": "Where to Start After the Anime",
        "body": [
          "The 2011 anime concludes with the 13th Hunter Chairman Election at Chapter 339. Chapter 340 is the very first chapter never animated, kicking off the Dark Continent Expedition and Succession Contest.",
          "For fans of the 1999 Nippon Animation adaptation: it adapted through Chapter 101, and its OVAs covered through Greed Island (Chapter 185). Viewers can jump directly into the Chimera Ant arc at Chapter 186."
        ],
        "table": {
          "headers": [
            "You've watched…",
            "Start the manga at…"
          ],
          "rows": [
            [
              "Nothing",
              "Chapter 1 (or watch the 2011 anime first)"
            ],
            [
              "The 1999 Anime + OVAs",
              "Chimera Ant arc, Chapter 186"
            ],
            [
              "The 2011 Anime (148 episodes)",
              "Chapter 340 (Dark Continent Expedition)"
            ]
          ]
        }
      },
      {
        "heading": "The Arc Structure & The Succession Contest",
        "image": {
          "src": "/images/guides/30026-JXfraiazLTQe.jpg",
          "alt": "Gon, Killua, Kurapika and Leorio in Hunter x Hunter official visual",
          "caption": "Chapter 340 boards the Black Whale No. 1, plunging Kurapika and the Kakin Empire into a lethal battle for the throne."
        },
        "body": [
          "**What the Succession Contest is**: Following the Election arc, the narrative boards the Black Whale No. 1, an immense multi-tiered ocean vessel bound for the uncharted Dark Continent. Aboard ship, fourteen princes of the Kakin Empire engage in a lethal royal succession battle governed by Guardian Spirit Beasts and complex Nen contracts. Kurapika takes center stage as bodyguard and strategist.",
          "**Publication Pace**: In late June 2026, Togashi returned from an 18-month hiatus, publishing a 10-chapter batch from chapter 411 through 420. The manga then entered a scheduled hiatus for health management. Shueisha confirmed Hunter x Hunter will publish in periodic 10-chapter batches rather than weekly serialization."
        ],
        "table": {
          "headers": [
            "Arc",
            "Chapters",
            "Anime Coverage"
          ],
          "rows": [
            [
              "Hunter Exam through Greed Island",
              "1–185",
              "2011 anime (Episodes 1–75)"
            ],
            [
              "Chimera Ant",
              "186–318",
              "2011 anime (Episodes 76–136)"
            ],
            [
              "13th Hunter Chairman Election",
              "319–339",
              "2011 anime (Episodes 137–148)"
            ],
            [
              "Dark Continent / Succession Contest",
              "340–420+",
              "Not adapted in animation"
            ]
          ]
        }
      },
      {
        "heading": "Where to Read Hunter x Hunter Officially & FAQ",
        "body": [
          "**Where does the anime end?** At Chapter 339. Start reading at Chapter 340.",
          "**Is Hunter x Hunter finished?** No. It is actively written and publishes in batches as Togashi completes them.",
          "**How many chapters are currently out?** 420 chapters.",
          "**Is there a new anime season?** None has been announced."
        ],
        "table": {
          "headers": [
            "Option",
            "Best for",
            "Link"
          ],
          "rows": [
            [
              "MANGA Plus",
              "Free access to first and latest batch drops",
              "[mangaplus.shueisha.co.jp](https://mangaplus.shueisha.co.jp)"
            ],
            [
              "Shonen Jump (Viz)",
              "Complete 420-chapter digital archive in English",
              "[viz.com/shonen-jump](https://www.viz.com/shonen-jump)"
            ],
            [
              "Print Volumes",
              "Owning physical graphic novels",
              "[Amazon (Hunter x Hunter Manga)](https://www.amazon.com/s?k=Hunter+x+Hunter+manga+volume&i=stripbooks&tag=mangapulse-20)"
            ],
            [
              "Library apps",
              "Borrowing volumes with library card",
              "[Libby](https://libbyapp.com) · [Hoopla](https://www.hoopladigital.com)"
            ],
            [
              "Anime (2011)",
              "Streaming the 148-episode adaptation",
              "Crunchyroll & Netflix"
            ]
          ]
        }
      }
    ]
  },
  {
    "slug": "blue-lock-neo-egoist-league-and-bidding-guide",
    "title": "Blue Lock After Anime: Ch. 152 & NEL Guide",
    "summary": "Finished Blue Lock Season 2? Start at chapter 152. Neo Egoist League (ch. 152–302), U-20 World Cup transition, Season 3 status & legal reading.",
    "category": "Reading Guide",
    "author": "Mahir Tariq",
    "publishedAt": "November 28, 2026",
    "lastVerified": "November 2026",
    "readTime": "6 min read",
    "coverImage": "/images/guides/106130-4UbnMTU80zur.jpg",
    "tags": [
      "Blue Lock",
      "Neo Egoist League",
      "U-20 World Cup",
      "Muneyuki Kaneshiro",
      "Yoichi Isagi",
      "Kodansha"
    ],
    "relatedSlugs": [
      "spy-x-family-complete-arc-roadmap-and-canon-timeline",
      "dandadan-manga-guide-and-simulpub-timing",
      "jujutsu-kaisen-manga-continuation-and-culling-game-guide"
    ],
    "sections": [
      {
        "heading": "Blue Lock After the Anime: Where to Start & What the Neo Egoist League Is",
        "body": [
          "Muneyuki Kaneshiro (story) and Yusuke Nomura's (art) Blue Lock is an intense psychological sports thriller that turns football into an ego-driven battle royale. Three hundred elite youth strikers are quarantined within the Blue Lock facility to forge the singular, unstoppable striker capable of winning Japan the World Cup.",
          "The anime has completed its first two seasons, concluding with the Japan U-20 clash. Season 3 has been officially announced to adapt the Neo Egoist League, but the manga is already far ahead past chapter 360 into the U-20 World Cup.",
          "Spoilers note: Arc setup only. No match scores, bidding values, or elimination outcomes are revealed."
        ],
        "table": {
          "headers": [
            "Attribute",
            "Details"
          ],
          "rows": [
            [
              "Creators",
              "Muneyuki Kaneshiro (Story), Yusuke Nomura (Art)"
            ],
            [
              "Magazine",
              "Weekly Shonen Magazine (Kodansha), running since August 2018"
            ],
            [
              "Status",
              "Ongoing weekly serialization (over 360 chapters)"
            ],
            [
              "Volumes",
              "41 volumes in Japan as of late 2026"
            ],
            [
              "Anime Seasons",
              "Season 1 (Oct 2022, 24 eps), Season 2 (Oct 2024, 14 eps)"
            ],
            [
              "Season 3 Status",
              "Officially announced (Neo Egoist League arc), premiere date TBA"
            ],
            [
              "English Release",
              "K Manga (digital simulpub) & Kodansha USA (print volumes & omnibus)"
            ]
          ]
        }
      },
      {
        "heading": "Where to Start After the Anime",
        "body": [
          "Season 2 concludes the Japan U-20 match around Chapters 149–151. Chapter 152 (Volume 18) launches the Neo Egoist League directly."
        ],
        "table": {
          "headers": [
            "You've watched…",
            "Start the manga at…"
          ],
          "rows": [
            [
              "Nothing",
              "Chapter 1"
            ],
            [
              "Season 1",
              "Around Chapter 95"
            ],
            [
              "Seasons 1 and 2",
              "Chapter 152 (Volume 18)"
            ]
          ]
        }
      },
      {
        "heading": "The Arc Map & The Five European Philosophies",
        "image": {
          "src": "/images/guides/106130-4UbnMTU80zur.jpg",
          "alt": "Yoichi Isagi with puzzle pieces aura in Blue Lock official key art",
          "caption": "In the Neo Egoist League, players choose between 5 European football philosophies broadcast live on Blue Lock TV."
        },
        "body": [
          "**The Neo Egoist League (Chapters 152–302)**: Jinpachi Ego opens Blue Lock to the global stage. Surviving players are drafted onto five stratum clubs modeled after Europe's top leagues, each mentored by an elite world-class Master Striker.",
          "Matches are streamed worldwide on 'Blue Lock TV,' where European club owners place multi-million-yen contract bids on players in real time after every match."
        ],
        "table": {
          "headers": [
            "Club Team",
            "League Inspiration",
            "Master Striker",
            "Core Philosophy"
          ],
          "rows": [
            [
              "Bastard München",
              "Germany (Bundesliga)",
              "Noel Noa",
              "Logical, clinical efficiency & rationality"
            ],
            [
              "Manshine City",
              "England (Premier League)",
              "Chris Prince",
              "Physical speed, athletic conditioning & power"
            ],
            [
              "Ubers",
              "Italy (Serie A)",
              "Marc Snuffy",
              "Tactical strategy, team design & disciplined organization"
            ],
            [
              "Paris X Gen (PXG)",
              "France (Ligue 1)",
              "Julian Loki",
              "Individual talent, speed, and modern innovation"
            ],
            [
              "FC Barcha",
              "Spain (La Liga)",
              "Lavinho",
              "Technical dribbling, flair, freedom and creativity"
            ]
          ]
        }
      },
      {
        "heading": "Where the Manga Stands Today",
        "body": [
          "• **Current Arc**: The Neo Egoist League concluded at Chapter 302. The manga is currently in the high-stakes **U-20 World Cup Arc** (past Chapter 360).",
          "• **Simulpub Timing**: New chapters release weekly on Wednesdays in Japan, and arrive in official English translation on Kodansha's K Manga platform.",
          "• **Spin-Off**: Blue Lock: Episode Nagi explores the story from Seishiro Nagi and Reo Mikage's point of view, and was adapted into a feature film in 2024."
        ]
      },
      {
        "heading": "Where to Read Blue Lock Officially & FAQ",
        "body": [
          "**Where does Season 2 of the anime end?** Around Chapter 151. Pick up at Chapter 152 (Volume 18).",
          "**What chapter does the Neo Egoist League start?** The Neo Egoist League starts at Chapter 152 (Volume 18), immediately after the Japan U-20 exhibition match.",
          "**What chapter and volume does the Neo Egoist League end?** The Neo Egoist League concludes at Chapter 302 (Volume 35), right as the final club salary bids lock in the 23-player national roster.",
          "**What arc comes after the Neo Egoist League?** Chapter 303 transitions into the U-20 World Cup Saga, where Japan's finalized 23-man Blue Lock squad competes on the international stage.",
          "**What chapters does Season 3 cover?** Season 3 adapts the Neo Egoist League (Chapters 152 to 302).",
          "**Is Blue Lock finished?** No, it is an ongoing weekly manga releasing Wednesdays on Kodansha's K Manga platform."
        ],
        "table": {
          "headers": [
            "Option",
            "Best for",
            "Link"
          ],
          "rows": [
            [
              "K Manga",
              "Weekly English simulpub chapters with free and coin access",
              "[kmanga.kodansha.com](https://kmanga.kodansha.com)"
            ],
            [
              "Kodansha USA Volumes",
              "Physical English graphic novels and omnibus editions",
              "[Amazon (Blue Lock Manga Volumes)](https://www.amazon.com/s?k=Blue+Lock+manga+volume&i=stripbooks&tag=mangapulse-20)"
            ],
            [
              "Library apps",
              "Borrowing digital volumes free with library card",
              "[Libby](https://libbyapp.com) · [Hoopla](https://www.hoopladigital.com)"
            ],
            [
              "Anime (Seasons 1–2)",
              "Watching the 38-episode animated series",
              "[Crunchyroll](https://www.crunchyroll.com)"
            ]
          ]
        }
      }
    ]
  },
  {
    "slug": "tokyo-ghoul-and-tokyo-ghoul-re-complete-reading-guide",
    "title": "Tokyo Ghoul & :re Reading Order + Gaps",
    "summary": "Read Tokyo Ghoul's 143 chapters then :re's 179 from chapter 1: why Root A isn't canon, anime gaps, box sets, and official reading links.",
    "category": "Reading Guide",
    "author": "Mahir Tariq",
    "publishedAt": "November 28, 2026",
    "lastVerified": "November 2026",
    "readTime": "6 min read",
    "coverImage": "/images/guides/63327-uaFaG1HAJ0tK.jpg",
    "tags": [
      "Tokyo Ghoul",
      "Tokyo Ghoul:re",
      "Sui Ishida",
      "Ken Kaneki",
      "Reading Order",
      "Viz Media"
    ],
    "relatedSlugs": [
      "blue-lock-neo-egoist-league-and-bidding-guide",
      "berserk-reading-order-and-arc-chronology-guide",
      "chainsaw-man-reading-order-and-release-guide"
    ],
    "sections": [
      {
        "heading": "Tokyo Ghoul Reading Order: Where to Start & What to Skip",
        "body": [
          "Sui Ishida's Tokyo Ghoul is a dark psychological fantasy following Ken Kaneki, a college student who survives a fatal encounter with a ghoul only to be transformed into a half-ghoul hybrid. The narrative is told across two connected manga series totaling 322 chapters across 30 volumes.",
          "While Season 1 of the anime adapted the early manga faithfully, Season 2 (Root A) diverted into an anime-original storyline that ignored the manga's canon. When Tokyo Ghoul:re was adapted in 2018, it animated the manga sequel directly—leaving anime viewers deeply bewildered. This guide provides the complete reading order and fixes the anime gaps.",
          "Spoilers note: Narrative structure only. No major plot twists or character fates are revealed."
        ],
        "table": {
          "headers": [
            "Attribute",
            "Tokyo Ghoul (Part 1)",
            "Tokyo Ghoul:re (Part 2)"
          ],
          "rows": [
            [
              "Role",
              "Original series",
              "Direct sequel and conclusion"
            ],
            [
              "Chapters",
              "143 chapters",
              "179 chapters"
            ],
            [
              "Volumes",
              "14 volumes",
              "16 volumes"
            ],
            [
              "Magazine",
              "Weekly Young Jump",
              "Weekly Young Jump"
            ],
            [
              "Serialization",
              "Sept 2011 – Sept 2014",
              "Oct 2014 – July 2018"
            ],
            [
              "Status",
              "Complete",
              "Complete (Total: 322 chapters)"
            ]
          ]
        }
      },
      {
        "heading": "The Definitive Reading Order",
        "body": [
          "1. **Tokyo Ghoul (Volumes 1–14 / Chapters 1–143)**: Read first from Chapter 1.",
          "2. **Tokyo Ghoul:re (Volumes 1–16 / Chapters 1–179)**: Read immediately after finishing the original series.",
          "3. **Optional Side Stories**: Tokyo Ghoul: Jack (prequel volume about Kishou Arima's youth), Tokyo Ghoul: Joker (side story featuring Juzo Suzuya), and light novels (Days, Void, Past) published by Viz Media."
        ]
      },
      {
        "heading": "How the Anime Lines Up with the Manga",
        "image": {
          "src": "/images/guides/63327-uaFaG1HAJ0tK.jpg",
          "alt": "Ken Kaneki wearing his iconic ghoul mask in Tokyo Ghoul official visual",
          "caption": "Root A (Season 2) diverged entirely from the manga; Tokyo Ghoul:re requires reading the manga canon to make narrative sense."
        },
        "body": [
          "• **Season 1 (12 eps)**: Roughly covers Chapters 1–61. Faithful, though internal psychological monologue is trimmed.",
          "• **Tokyo Ghoul √A / Root A (12 eps)**: Completely anime-original. It departs from the manga and is **not canon**.",
          "• **Tokyo Ghoul:re Season 3 (12 eps)**: Covers :re Chapters 1–58, operating strictly on manga canon as if Root A never occurred.",
          "• **Tokyo Ghoul:re Part 2 / Season 4 (12 eps)**: Covers :re Chapters 59–179, compressing 120 chapters into 12 episodes."
        ],
        "table": {
          "headers": [
            "Anime Season",
            "Episodes",
            "Manga Chapters Covered",
            "Canon Status"
          ],
          "rows": [
            [
              "Tokyo Ghoul (Season 1)",
              "12",
              "Roughly chapters 1–61",
              "Faithful adaptation"
            ],
            [
              "Tokyo Ghoul √A (Season 2)",
              "12",
              "Anime-original alternate path",
              "Non-canon"
            ],
            [
              "Tokyo Ghoul:re (Season 3)",
              "12",
              ":re chapters 1–58",
              "Follows manga canon"
            ],
            [
              "Tokyo Ghoul:re Part 2 (Season 4)",
              "12",
              ":re chapters 59–179",
              "Canon but heavily rushed"
            ]
          ]
        }
      },
      {
        "heading": "Where to Start After the Anime",
        "body": [
          "Because Root A diverged completely, viewers who only watched the anime should start at **Chapter 61** of the original Tokyo Ghoul (or Chapter 1 for Ishida's complete artwork and foreshadowing)."
        ],
        "table": {
          "headers": [
            "You've watched…",
            "Start the manga at…"
          ],
          "rows": [
            [
              "Nothing",
              "Tokyo Ghoul Chapter 1"
            ],
            [
              "Season 1 Only",
              "Tokyo Ghoul Chapter 61"
            ],
            [
              "Seasons 1 & 2 (including Root A)",
              "Tokyo Ghoul Chapter 61 (Root A is non-canon)"
            ],
            [
              "All Four Seasons",
              "Chapter 1 for the true story, or :re Chapter 59 for the rushed ending"
            ]
          ]
        }
      },
      {
        "heading": "Where to Read Tokyo Ghoul Officially & FAQ",
        "body": [
          "**Is Tokyo Ghoul finished?** Yes. Both the original 143-chapter series and 179-chapter :re sequel are complete.",
          "**Do I need to read the original before :re?** Absolutely yes. :re directly builds on the original's climax.",
          "**Is Root A canon?** No. It is an anime-only alternate route."
        ],
        "table": {
          "headers": [
            "Option",
            "Best for",
            "Link"
          ],
          "rows": [
            [
              "Viz Media",
              "Official English digital manga chapters",
              "[viz.com](https://www.viz.com)"
            ],
            [
              "Complete Box Sets",
              "Owning the full 30 volumes in collector box sets",
              "[Amazon (Tokyo Ghoul Box Sets)](https://www.amazon.com/s?k=Tokyo+Ghoul+manga+box+set&i=stripbooks&tag=mangapulse-20)"
            ],
            [
              "Library apps",
              "Borrowing digital volumes free with a library card",
              "[Libby](https://libbyapp.com) · [Hoopla](https://www.hoopladigital.com)"
            ],
            [
              "Anime (All 4 Seasons)",
              "Streaming the animated series",
              "Crunchyroll"
            ]
          ]
        }
      }
    ]
  },
  {
    "slug": "spy-x-family-complete-arc-roadmap-and-canon-timeline",
    "title": "Spy x Family After Anime: Ch. 88 & Schedule",
    "summary": "Finished Spy x Family Season 3? Start at chapter 88. Arc map, biweekly release schedule by timezone, Season 4 status, and free legal apps.",
    "category": "Reading Guide",
    "author": "Mahir Tariq",
    "publishedAt": "November 28, 2026",
    "lastVerified": "November 2026",
    "readTime": "6 min read",
    "coverImage": "/images/guides/108556-iCiPfU0GU4OM.jpg",
    "tags": [
      "Spy x Family",
      "Tatsuya Endo",
      "Operation Strix",
      "Loid Forger",
      "Anya Forger",
      "Shonen Jump+"
    ],
    "relatedSlugs": [
      "dandadan-manga-guide-and-simulpub-timing",
      "chainsaw-man-reading-order-and-release-guide",
      "official-manga-simulpub-guide-2026"
    ],
    "sections": [
      {
        "heading": "Spy x Family After the Anime: Where to Start & What's Next",
        "body": [
          "Tatsuya Endo's Spy x Family is a masterclass in espionage action and domestic comedy. It chronicles the fabricated Forger family: master Westalis spy Twilight (disguised as psychiatrist Loid Forger), skilled Garden assassin Thorn Princess (disguised as civil servant Yor Briar), telepathic orphan Anya, and precognitive dog Bond. Each conceals their secret identity from the others while collaborating to prevent war between Westalis and Ostania.",
          "The anime has completed three seasons. Season 4 and a second theatrical film have been officially announced for 2027. The manga is actively publishing biweekly on Shonen Jump+, with new chapters dropping free on MANGA Plus.",
          "Spoilers note: Premise and arc roadmap only. No mission twists or political spoilers are disclosed."
        ],
        "table": {
          "headers": [
            "Attribute",
            "Details"
          ],
          "rows": [
            [
              "Creator",
              "Tatsuya Endo"
            ],
            [
              "Magazine",
              "Shonen Jump+ (Shueisha), launched March 2019"
            ],
            [
              "Status",
              "Ongoing, biweekly releases"
            ],
            [
              "Latest Chapter",
              "Chapter 144 (late 2026)"
            ],
            [
              "Collected Volumes",
              "18 volumes in Japan; 16 in English by Viz Media"
            ],
            [
              "Anime Series",
              "Three completed seasons + 2023 movie Code: White"
            ],
            [
              "Season 4 & Film 2",
              "Officially announced for 2027 by Toho Animation"
            ]
          ]
        }
      },
      {
        "heading": "Where to Start After the Anime",
        "body": [
          "Season 3 adapted roughly through Chapter 87. Starting at Chapter 88 (Volume 13) puts you directly onto unadapted manga territory."
        ],
        "table": {
          "headers": [
            "You've watched…",
            "Start the manga at…"
          ],
          "rows": [
            [
              "Nothing",
              "Chapter 1"
            ],
            [
              "Season 1, Part 1",
              "Chapter 18"
            ],
            [
              "Season 1, Part 2",
              "Chapter 39"
            ],
            [
              "Season 2",
              "Chapter 60 (post-Cruise arc)"
            ],
            [
              "Season 3",
              "Chapter 88 (Volume 13)"
            ]
          ]
        }
      },
      {
        "heading": "Arc Roadmap & Canon Timeline",
        "image": {
          "src": "/images/guides/108556-iCiPfU0GU4OM.jpg",
          "alt": "The Forger family (Loid, Yor, Anya, and Bond) in Spy x Family official key art",
          "caption": "Season 3 concluded at Chapter 87; Chapter 88 onward features unadapted missions and Eden Academy progression."
        },
        "body": [
          "Arc names follow common official and fan guides. Chapters 6–17 encompass the early family-forming and school-entry phases, while later arcs continue beyond Chapter 88 into unadapted territory."
        ],
        "table": {
          "headers": [
            "Arc",
            "Chapters",
            "Anime Adaptation"
          ],
          "rows": [
            [
              "Forming the Forger Family",
              "1–5",
              "Season 1 (Episodes 1–3)"
            ],
            [
              "Eden Academy Admissions",
              "6–17",
              "Season 1 (Episodes 4–12)"
            ],
            [
              "Finding Bond (Doggy Crisis)",
              "18–23",
              "Season 1 (Episodes 13–15)"
            ],
            [
              "Midterms & Nightfall (Campbelldon Tennis)",
              "24–37",
              "Season 1 (Episodes 16–25)"
            ],
            [
              "First Contact & School Life",
              "38–44",
              "Season 1 finale & Season 2 premiere"
            ],
            [
              "Great Cruise Adventure (Yor's Escort Mission)",
              "45–57",
              "Season 2"
            ],
            [
              "Post-Cruise & WISE Briefings",
              "58–63",
              "Season 2 finale & Season 3 premiere"
            ],
            [
              "Friendship Schemes & Red Circus Hijacking",
              "64–78",
              "Season 3"
            ],
            [
              "Ostania Elite & Desmond Intel",
              "79–87",
              "Season 3"
            ],
            [
              "Unadapted Manga Arcs",
              "88–144+",
              "Not yet adapted in animation"
            ]
          ]
        }
      },
      {
        "heading": "Biweekly Release Schedule by Time Zone",
        "body": [
          "New chapters release biweekly on Sundays at 15:00 UTC (Monday midnight in Japan). The latest three chapters are always 100% free to read on MANGA Plus and Viz Media."
        ],
        "table": {
          "headers": [
            "Region / Timezone",
            "Release Time (Sunday)"
          ],
          "rows": [
            [
              "US Pacific (PST / PDT)",
              "7:00 AM PST / 8:00 AM PDT"
            ],
            [
              "US Eastern (EST / EDT)",
              "10:00 AM EST / 11:00 AM EDT"
            ],
            [
              "United Kingdom (GMT / BST)",
              "3:00 PM GMT / 4:00 PM BST"
            ],
            [
              "Central Europe (CET / CEST)",
              "4:00 PM CET / 5:00 PM CEST"
            ],
            [
              "India Standard Time (IST)",
              "8:30 PM IST"
            ],
            [
              "Japan Standard Time (JST)",
              "Monday 12:00 AM JST"
            ],
            [
              "Australia (AEDT)",
              "Monday 2:00 AM AEDT"
            ]
          ]
        }
      },
      {
        "heading": "Where to Read Spy x Family Officially & FAQ",
        "body": [
          "**Where does Season 3 end?** Around Chapter 87. Start the manga at Chapter 88.",
          "**Is Spy x Family finished?** No, it is an ongoing biweekly manga.",
          "**When is Season 4?** Announced for 2027 along with a second feature film.",
          "**Is the movie Code: White canon?** It tells an original standalone story supervised by Tatsuya Endo that fits neatly into the anime timeline without altering the manga."
        ],
        "table": {
          "headers": [
            "Option",
            "Best for",
            "Link"
          ],
          "rows": [
            [
              "MANGA Plus",
              "Free access to latest simulpub chapters + MAX subscription",
              "[mangaplus.shueisha.co.jp](https://mangaplus.shueisha.co.jp)"
            ],
            [
              "Shonen Jump (Viz)",
              "Complete digital chapter archive in high resolution",
              "[viz.com/shonen-jump](https://www.viz.com/shonen-jump)"
            ],
            [
              "Print and digital volumes",
              "Owning physical volumes (English Volume 16 out now)",
              "[Amazon (Spy x Family Manga Volumes)](https://www.amazon.com/s?k=Spy+x+Family+manga+volume&i=stripbooks&tag=mangapulse-20)"
            ],
            [
              "Library apps",
              "Borrowing digital volumes free with a library card",
              "[Libby](https://libbyapp.com) · [Hoopla](https://www.hoopladigital.com)"
            ],
            [
              "Anime (Seasons 1–3)",
              "Watching the animated series",
              "[Crunchyroll](https://www.crunchyroll.com)"
            ]
          ]
        }
      }
    ]
  },
  {
    "slug": "best-manhwa-like-solo-leveling",
    "title": "10 Best Manhwa Like Solo Leveling (2027 Guide)",
    "summary": "Finished Solo Leveling? Compare 10 similar manhwa by power system, story appeal, late-2026 release status, and official English platforms.",
    "category": "Reading Guide",
    "author": "Mahir Tariq",
    "publishedAt": "December 29, 2026",
    "lastVerified": "December 29, 2026",
    "readTime": "9 min read",
    "coverImage": "/images/guides/best-manhwa-solo-leveling-hero.png",
    "tags": [
      "Solo Leveling",
      "Manhwa Recommendations",
      "System Manhwa",
      "Omniscient Reader",
      "WEBTOON",
      "Tappytoon"
    ],
    "relatedSlugs": [
      "solo-leveling-to-ragnarok-sequel-reading-guide",
      "omniscient-readers-viewpoint-webtoon-vs-webnovel-guide",
      "where-to-legally-read-korean-manhwa-guide"
    ],
    "sections": [
      {
        "heading": "How We Chose These 10 Recommendations",
        "body": [
          "Solo Leveling hooks readers with a clear promise: the weakest hunter receives a System only he can use, and every fight makes him visibly stronger. When you finish Jinwoo's run, most \"similar\" lists dump random action webtoons together without telling you which part of the formula they match.",
          "For this 2027 guide, we picked ten officially licensed Korean manhwa across four specific criteria: clear power progression, a lead with a distinct tactical or ruthless edge, high-stakes dungeon or combat arcs, and verified late-December 2026 release statuses."
        ],
        "callout": {
          "title": "Important Tapas Platform Notice (March 31, 2027 Shutdown)",
          "text": "Tapas officially ends service on March 31, 2027, and unlocked episodes will not transfer automatically to other apps. Before spending money on any long-running series below, prioritize WEBTOON, Tappytoon, Manta, or Yen Press / Ize Press editions."
        },
        "table": {
          "headers": [
            "Title",
            "Read It For",
            "Status (Late Dec 2026)"
          ],
          "rows": [
            [
              "[Omniscient Reader](/manga/omniscient-reader-119257)",
              "Knowledge as a weapon",
              "Season 2 running (WEBTOON)"
            ],
            [
              "[SSS-Class Revival Hunter](/manga/sss-class-revival-hunter-128067)",
              "Growth through death",
              "English release on break"
            ],
            [
              "[Solo Max-Level Newbie](/manga/im-the-max-level-newbie-137280)",
              "Mastery of a game turned real",
              "Ongoing (WEBTOON)"
            ],
            [
              "Second Life Ranker",
              "Tower climbing & revenge",
              "English release on break"
            ],
            [
              "The Return of the Disaster-Class Hero",
              "Overpowered payback (REDICE art)",
              "Ongoing"
            ],
            [
              "[Tomb Raider King](/manga/dogulwang-110462)",
              "Relic looting & regression",
              "Completed"
            ],
            [
              "Nano Machine",
              "Murim martial arts with a System",
              "Korean main story finished; side stories running"
            ],
            [
              "[The Beginning After the End](/manga/the-beginning-after-the-end-108341)",
              "Reincarnation & long-term growth",
              "On hiatus (since Oct 29, 2026)"
            ],
            [
              "[Overgeared](/manga/overgeared-117460)",
              "Crafting, gear & VRMMO rise",
              "Ongoing"
            ],
            [
              "[The Legend of the Northern Blade](/manga/the-legend-of-the-northern-blade-119521)",
              "Focused action & quiet intensity",
              "Completed"
            ]
          ]
        }
      },
      {
        "heading": "1. Omniscient Reader (Omniscient Reader's Viewpoint)",
        "image": {
          "src": "/images/guides/119257-RtxJMRCunHXc.jpg",
          "alt": "Omniscient Reader manhwa official cover",
          "layout": "cover",
          "href": "/manga/omniscient-reader-119257"
        },
        "body": [
          "**Genre:** Action, Fantasy, Apocalypse · **Official Reading:** LINE WEBTOON & Ize Press print volumes",
          "Kim Dokja is the sole reader who finished a massive, decade-long web novel. The moment its apocalyptic scenarios start happening in real life, he knows every hidden rule, sponsor constellation, and lethal trap waiting for survivors.",
          "**Why Solo Leveling fans like it:** You get deadly escalating scenarios and a steadily stronger protagonist—built on sharp planning, bargaining, and ensemble strategy rather than pure solo stat grinding. Season 2 resumed on WEBTOON in November 2026."
        ]
      },
      {
        "heading": "2. SSS-Class Revival Hunter",
        "image": {
          "src": "/images/guides/cover-128067.jpg",
          "alt": "SSS-Class Revival Hunter manhwa cover",
          "layout": "cover",
          "href": "/manga/sss-class-revival-hunter-128067"
        },
        "body": [
          "**Genre:** Action, Fantasy, Tower, Time Loop · **Official Reading:** Yen Press / Ize Press",
          "An envious bottom-tier hunter awakens a paradoxical skill: he steals one ability from whoever kills him—forcing him to die repeatedly to climb past elite rankers inside a ruthless tower.",
          "**Why Solo Leveling fans like it:** It begins from the exact same E-rank underdog frustration before evolving into unexpectedly moving floor arcs with standout emotional payoffs. Note that the English serialization has been on break since February 2026."
        ]
      },
      {
        "heading": "3. Solo Max-Level Newbie (I'm the Max-Level Newbie)",
        "image": {
          "src": "/images/guides/cover-137280.png",
          "alt": "Solo Max-Level Newbie manhwa cover",
          "layout": "cover",
          "href": "/manga/im-the-max-level-newbie-137280"
        },
        "body": [
          "**Genre:** Action, Fantasy, Game System, Tower · **Official Reading:** LINE WEBTOON",
          "A burnt-out gaming streamer is the only player on Earth to finish a notoriously brutal tower-climbing game. When the game merges with reality, Kang Jinhyeok immediately exploits every secret class, shortcut, and hidden trial before guilds even figure out the rules.",
          "**Why Solo Leveling fans like it:** It moves briskly, leans hard into smug private-advantage clears, and scratches the immediate early-Solo-Leveling raid itch."
        ]
      },
      {
        "heading": "4. Second Life Ranker",
        "image": {
          "src": "/images/guides/cover-109957.jpg",
          "alt": "Second Life Ranker manhwa cover",
          "layout": "cover"
        },
        "body": [
          "**Genre:** Action, Fantasy, Tower, Revenge · **Official Reading:** KakaoPage / Licensed digital editions",
          "Years after his twin brother vanishes inside the Obelisk tower, Yeon-woo uncovers his sibling's pocket watch diary detailing betrayal from within a top clan. Wearing a cold mask and armed with his brother's blueprints, he ascends the tower to dismantle everyone involved.",
          "**Why Solo Leveling fans like it:** Methodical floor-by-floor progression, hidden artifacts, and an ice-cold protagonist whose new powers always serve a focused goal."
        ]
      },
      {
        "heading": "5. The Return of the Disaster-Class Hero",
        "image": {
          "src": "/images/guides/cover-142432.png",
          "alt": "The Return of the Disaster-Class Hero manhwa cover",
          "layout": "cover"
        },
        "body": [
          "**Genre:** Action, Fantasy, Revenge · **Official Reading:** LINE WEBTOON & Tappytoon",
          "Left for dead in the Demon Realm by the eleven zodiac Saints who feared his popularity, Lee Geon returns twenty years later absurdly stronger and ready to collect what he is owed. Produced by REDICE Studio—the same studio behind Solo Leveling's signature look.",
          "**Why Solo Leveling fans like it:** Closest visual DNA to Jinwoo's action spreads, paired with unapologetic overpowered payback."
        ]
      },
      {
        "heading": "6. Tomb Raider King",
        "image": {
          "src": "/images/guides/cover-110462.jpg",
          "alt": "Tomb Raider King manhwa cover",
          "layout": "cover",
          "href": "/manga/dogulwang-110462"
        },
        "body": [
          "**Genre:** Action, Fantasy, Dungeon, Regression · **Official Reading:** Tappytoon & LINE WEBTOON (Completed)",
          "Ancient tombs erupt across the modern world, granting supernatural Relics to raiders willing to bleed for them. After being double-crossed by his employer, master relic hunter Seo Joo-heon wakes up fifteen years in the past before the biggest relics are claimed.",
          "**Why Solo Leveling fans like it:** Watching him hoover up mythic Relics hits the same collector dopamine as Jinwoo expanding his Shadow Army—and the entire story is finished cleanly."
        ]
      },
      {
        "heading": "7. Nano Machine",
        "image": {
          "src": "/images/guides/cover-120980.jpg",
          "alt": "Nano Machine manhwa cover",
          "layout": "cover"
        },
        "body": [
          "**Genre:** Action, Martial Arts (Murim), Sci-Fi · **Official Reading:** LINE WEBTOON",
          "Cheon Yeo-woon, an illegitimate prince despised by every rival faction inside the Demonic Cult, is rescued from assassination by a time-traveling descendant who injects seventh-generation nanomachines into his bloodstream. The AI analyzes martial techniques in seconds and restructures his body for combat.",
          "**Why Solo Leveling fans like it:** The nanomachines function just like an internal combat System inside a merciless martial arts hierarchy. While the Korean main story concluded, side stories and English chapters continue releasing."
        ]
      },
      {
        "heading": "8. The Beginning After the End",
        "image": {
          "src": "/images/guides/cover-tbate.jpg",
          "alt": "The Beginning After the End Volume 1 cover",
          "layout": "cover",
          "href": "/manga/the-beginning-after-the-end-108341"
        },
        "body": [
          "**Genre:** Action, Fantasy, Reincarnation · **Official Reading:** Yen Press print & official webcomic",
          "King Grey dies at the peak of an emotionally hollow reign and reincarnates as Arthur Leywin, a boy born into a world of mana, elves, and continental warfare. Keeping his past battle instincts, he trains from childhood while fighting to protect the family he never had before.",
          "**Why Solo Leveling fans like it:** Longer-form progression with deep world-building and standout late-arc duels. Note that serialization went on hiatus starting October 29, 2026."
        ]
      },
      {
        "heading": "9. Overgeared",
        "image": {
          "src": "/images/guides/cover-117460.jpg",
          "alt": "Overgeared manhwa cover",
          "layout": "cover",
          "href": "/manga/overgeared-117460"
        },
        "body": [
          "**Genre:** Action, Fantasy, VR Game, Crafting · **Official Reading:** LINE WEBTOON & Ize Press",
          "Buried in debt and clumsy in real life, Shin Youngwoo stumbles upon a one-of-a-kind legendary blacksmith class inside the global VRMMO Satisfy. Progress comes from rare materials, failed forges, and absurd mythic gear rather than overnight luck.",
          "**Why Solo Leveling fans like it:** The climb from laughingstock to respected powerhouse feels earned over time, backed by expressive Team Argo fight spreads and genuine guild camaraderie."
        ]
      },
      {
        "heading": "10. The Legend of the Northern Blade",
        "image": {
          "src": "/images/guides/cover-119521.png",
          "alt": "The Legend of the Northern Blade manhwa cover",
          "layout": "cover",
          "href": "/manga/the-legend-of-the-northern-blade-119521"
        },
        "body": [
          "**Genre:** Action, Martial Arts (Murim), Revenge · **Official Reading:** Tappytoon (Completed)",
          "After the Northern Heavenly Sect is betrayed and dismantled from within, young Jin Mu-won spends seven quiet years decoding martial secrets carved into the ruins of his home before stepping back into the pugilistic world.",
          "**Why Solo Leveling fans like it:** Zero stat screens—just razor-sharp choreography, heavy ink silhouettes, and a quiet powerhouse in a finished, cleanly paced story."
        ]
      },
      {
        "heading": "Which Should You Read First? + FAQ",
        "body": [
          "- **For the smartest protagonist:** Start with [Omniscient Reader](/manga/omniscient-reader-119257).",
          "- **For a complete weekend binge:** Pick [Tomb Raider King](/manga/dogulwang-110462) or [The Legend of the Northern Blade](/manga/the-legend-of-the-northern-blade-119521).",
          "- **For high-stakes tower climbs:** Read [SSS-Class Revival Hunter](/manga/sss-class-revival-hunter-128067) or Second Life Ranker.",
          "- **For instant System & raid pacing:** Jump into [Solo Max-Level Newbie](/manga/im-the-max-level-newbie-137280).",
          "**What is the closest manhwa to Solo Leveling?** For private game knowledge and fast dungeon stomps, pick Solo Max-Level Newbie; for REDICE art style and massive payback, pick The Return of the Disaster-Class Hero.",
          "**Is Solo Leveling finished?** Yes—the main 179-chapter manhwa and 21 epilogue chapters are complete, and [Solo Leveling: Ragnarok](/guides/solo-leveling-to-ragnarok-sequel-reading-guide) continues the universe with Jinwoo's son Suho."
        ]
      },
      {
        "heading": "Research Notes & Sources",
        "body": [
          "Compiled and verified by **Mahir Tariq** on December 29, 2026 against publisher release announcements and reading directories. Confirm local platform availability before purchasing episodes.",
          "**Sources checked:** [Anime News Network: Tapas March 2027 closure](https://www.animenewsnetwork.com/news/2026-10-01/tapas-to-end-service-in-march-2027-leaving-readers-without-access-to-purchased-content/.242384), [Anime News Network: Omniscient Reader Season 2](https://www.animenewsnetwork.com/news/2026-11-21/omniscient-reader-viewpoint-webtoon-returns-with-season-2-and-a-new-promo-video/.244045), [ChapterBrief Manhwa Trackers](https://www.chapterbrief.net/blog/best-system-fantasy-manhwa)."
        ]
      }
    ]
  },
  {
    "slug": "best-manga-like-jujutsu-kaisen-and-chainsaw-man",
    "title": "10 Best Dark Action Manga Like JJK & Chainsaw Man",
    "summary": "Finished Jujutsu Kaisen and Chainsaw Man? Compare 10 dark action manga by tone, creator style, completion status, and licensed publishers.",
    "category": "Reading Guide",
    "author": "Mahir Tariq",
    "publishedAt": "December 29, 2026",
    "lastVerified": "December 29, 2026",
    "readTime": "9 min read",
    "coverImage": "/images/guides/best-dark-action-manga-hero.png",
    "tags": [
      "Jujutsu Kaisen",
      "Chainsaw Man",
      "Dark Action Manga",
      "Kagurabachi",
      "Dandadan",
      "VIZ Media"
    ],
    "relatedSlugs": [
      "chainsaw-man-reading-order-and-release-guide",
      "jujutsu-kaisen-manga-continuation-and-culling-game-guide",
      "dandadan-manga-guide-and-simulpub-timing"
    ],
    "sections": [
      {
        "heading": "Filling the Post-JJK & Chainsaw Man Gap",
        "body": [
          "Jujutsu Kaisen hooked readers with rule-heavy cursed energy battles and permanent consequences, while Chainsaw Man twisted shonen expectations with devil horror, black comedy, and sudden emotional whiplash. With JJK concluded in 2024 (and its short Modulo spin-off wrapped in March 2026) and Chainsaw Man Part 2 wrapped on March 24, 2026, millions of readers are hunting for dark action series with real bite.",
          "These ten picks share that exact DNA—either through former Fujimoto/Jump assistants carrying the torch, taut tactical magic systems, or grotesque monster action. Many carry mature content ratings, so check publisher age labels before picking them up."
        ],
        "table": {
          "headers": [
            "Title",
            "Closest To",
            "Status (Late Dec 2026)"
          ],
          "rows": [
            [
              "[Hell's Paradise: Jigokuraku](/manga/hells-paradise-jigokuraku-100994)",
              "Both JJK & CSM",
              "Finished (127 chapters)"
            ],
            [
              "[Dorohedoro](/manga/dorohedoro-31133)",
              "Chainsaw Man",
              "Finished (23 volumes)"
            ],
            [
              "[Kagurabachi](/manga/kagurabachi-169355)",
              "Jujutsu Kaisen",
              "Ongoing (Weekly Shonen Jump)"
            ],
            [
              "[Fire Punch](/manga/fire-punch-87170)",
              "Chainsaw Man (same author)",
              "Finished (83 chapters)"
            ],
            [
              "[Dandadan](/manga/dandadan-132029)",
              "Both (former CSM assistant)",
              "Ongoing (Shonen Jump+)"
            ],
            [
              "[Choujin X](/manga/choujin-x-126693)",
              "Both JJK & CSM",
              "Ongoing"
            ],
            [
              "[Gachiakuta](/manga/gachiakuta-144946)",
              "Jujutsu Kaisen",
              "Ongoing (resumed Nov 2026)"
            ],
            [
              "[Tokyo Ghoul](/manga/tokyo-ghoul-63327)",
              "Jujutsu Kaisen",
              "Finished (+ :re complete)"
            ],
            [
              "[Claymore](/manga/claymore-30583)",
              "Jujutsu Kaisen",
              "Finished (155 chapters)"
            ],
            [
              "[Berserk](/manga/berserk-30002)",
              "Darkest Fantasy Pick",
              "Ongoing (irregular)"
            ]
          ]
        }
      },
      {
        "heading": "1. Hell's Paradise: Jigokuraku",
        "image": {
          "src": "/images/guides/cover-100994.png",
          "alt": "Hell's Paradise Jigokuraku manga cover",
          "layout": "cover",
          "href": "/manga/hells-paradise-jigokuraku-100994"
        },
        "body": [
          "**Creator:** Yuji Kaku · **Genre:** Dark Fantasy, Action, Supernatural Horror · **Publisher:** VIZ Media / MANGA Plus",
          "Condemned shinobi Gabimaru the Hollow is offered a full pardon—if he sails to a lethal, uncharted island and returns with the Elixir of Life. Problem is, rival death-row convicts and watchful Yamada Asaemon executioners are hunting the exact same prize.",
          "**Why read it:** Creator Yuji Kaku worked directly as Tatsuki Fujimoto's assistant, and it shows: grotesque plant-monstrous enemies, tactical Tao power rules, and a razor-tight, finished 127-chapter run."
        ]
      },
      {
        "heading": "2. Dorohedoro",
        "image": {
          "src": "/images/guides/cover-31133.png",
          "alt": "Dorohedoro manga cover",
          "layout": "cover",
          "href": "/manga/dorohedoro-31133"
        },
        "body": [
          "**Creator:** Q Hayashida · **Genre:** Dark Fantasy, Horror, Black Comedy · **Publisher:** VIZ Media",
          "Curse victim Caiman has a reptile head and zero memory of who he used to be. Alongside tough gyoza cook Nikaido, he hunts magic users crossing from their sterile sky-world into the slum city known as the Hole.",
          "**Why read it:** Q Hayashida's grimy crosshatched ink and joyful cast camaraderie alongside casual dismemberment make Dorohedoro the single closest tonal cousin to Chainsaw Man—and Fujimoto has cited it among his own influences."
        ]
      },
      {
        "heading": "3. Kagurabachi",
        "image": {
          "src": "/images/custom/169355.jpg",
          "alt": "Kagurabachi manga cover",
          "layout": "cover",
          "href": "/manga/kagurabachi-169355"
        },
        "body": [
          "**Creator:** Takeru Hokazono · **Genre:** Action, Dark Fantasy, Revenge · **Publisher:** MANGA Plus / VIZ Media",
          "Chihiro Rokuhira wakes up every morning with fresh hatred after sorcerers murder his legendary swordsmith father and steal six enchanted katanas capable of tipping national wars. Wielding a secret seventh blade, Enten, he hunts the Hishaku syndicate through Japan's sorcerer underworld.",
          "**Why read it:** Clean cinematic widescreen paneling, crisp swordplay rules, and one of Weekly Shonen Jump's sharpest ongoing battle paces."
        ]
      },
      {
        "heading": "4. Fire Punch",
        "image": {
          "src": "/images/guides/cover-87170.jpg",
          "alt": "Fire Punch manga cover",
          "layout": "cover",
          "href": "/manga/fire-punch-87170"
        },
        "body": [
          "**Creator:** Tatsuki Fujimoto · **Genre:** Post-Apocalyptic, Psychological, Action · **Publisher:** VIZ Media (Mature)",
          "In a frozen wasteland ruled by brutal \"Blessed\" warlords, regenerative teenager Agni is cursed to burn endlessly under inextinguishable flames. Built purely out of Fujimoto's unfiltered early impulses, its 83 chapters spiral from revenge into bleak, unsettling psychological absurdity.",
          "**Why read it:** Same mind behind Chainsaw Man at his rawest and strangest. Strictly for adult readers comfortable with severe horror themes."
        ]
      },
      {
        "heading": "5. Dandadan",
        "image": {
          "src": "/images/guides/132029-V1x9JAh3G8QK.jpg",
          "alt": "Dandadan manga cover",
          "layout": "cover",
          "href": "/manga/dandadan-132029"
        },
        "body": [
          "**Creator:** Yukinobu Tatsu · **Genre:** Supernatural, Sci-Fi, Action, Comedy · **Publisher:** MANGA Plus / VIZ Media",
          "Ghost-believer Momo Ayase and occult nerd Okarun bet on whether spirits or aliens are real—and instantly get ambushed by both on the same night. Former Fujimoto assistant Yukinobu Tatsu turns every weekly spread into kinetic monster madness.",
          "**Why read it:** Lighter comedy and genuine heart than JJK, paired with jaw-dropping supernatural double-page spreads that rival modern Jump's best action."
        ]
      },
      {
        "heading": "6. Choujin X",
        "image": {
          "src": "/images/custom/126693.jpg",
          "alt": "Choujin X manga cover",
          "layout": "cover",
          "href": "/manga/choujin-x-126693"
        },
        "body": [
          "**Creator:** Sui Ishida · **Genre:** Dark Fantasy, Superpowers, Action · **Publisher:** MANGA Plus / VIZ Media",
          "Timid high schooler Tokio Kurohara injects a dangerous serum alongside his popular best friend Azuma during a mugging, transforming both into \"Choujin\"—superhumans whose twisted powers reflect their insecurities and threaten to turn them into beasts.",
          "**Why read it:** Unpredictable body horror, crooked comedy, and morally gray clashes released on creator Sui Ishida's flexible schedule."
        ]
      },
      {
        "heading": "7. Gachiakuta",
        "image": {
          "src": "/images/guides/cover-144946.jpg",
          "alt": "Gachiakuta manga cover",
          "layout": "cover",
          "href": "/manga/gachiakuta-144946"
        },
        "body": [
          "**Creator:** Kei Urana (Graffiti: Hideyoshi Ando) · **Genre:** Dark Fantasy, Action · **Publisher:** Kodansha K Manga / Kodansha USA",
          "Falsely condemned for murder in a pristine floating city, scarred scavenger Rudo is dropped into the toxic Pit below—where cherished everyday items awaken into soulful weapons called Vital Instruments.",
          "**Why read it:** Chunky street-art ink work, inventive object-powered team battles, and fierce anger at class injustice. Back from its 2026 research hiatus as of November 11, 2026."
        ]
      },
      {
        "heading": "8. Tokyo Ghoul",
        "image": {
          "src": "/images/guides/63327-uaFaG1HAJ0tK.jpg",
          "alt": "Tokyo Ghoul manga cover",
          "layout": "cover",
          "href": "/manga/tokyo-ghoul-63327"
        },
        "body": [
          "**Creator:** Sui Ishida · **Genre:** Dark Fantasy, Horror, Psychological · **Publisher:** VIZ Media (Completed)",
          "Quiet college bookworm Ken Kaneki barely survives a deadly date—only to wake up with transplanted organs from a human-eating ghoul. Caught between ruthless CCG investigators and underground ghoul wards, his struggle echoes Yuji Itadori's internal monster curse from start to finish (continuing in Tokyo Ghoul:re).",
          "**Why read it:** Essential dark tragedy if you loved Jujutsu Kaisen's inner-vessel torment and Shibuya-style moral grayness."
        ]
      },
      {
        "heading": "9. Claymore",
        "image": {
          "src": "/images/guides/cover-30583.png",
          "alt": "Claymore manga cover",
          "layout": "cover",
          "href": "/manga/claymore-30583"
        },
        "body": [
          "**Creator:** Norihiro Yagi · **Genre:** Dark Fantasy, Action, Horror · **Publisher:** VIZ Media (Completed Box Set)",
          "An icy medieval continent relies on silver-eyed half-Yoma mercenaries to slaughter shapeshifting predators—yet using too much demonic energy risks transforming a warrior permanently into an unstoppable Awakened Being.",
          "**Why read it:** Crisp black-and-white monster designs, relentless sword battles, and a complete 155-chapter arc that commits cleanly to its stakes."
        ]
      },
      {
        "heading": "10. Berserk",
        "image": {
          "src": "/images/guides/30002-3TuoSMl20fUX.jpg",
          "alt": "Berserk manga cover",
          "layout": "cover",
          "href": "/manga/berserk-30002"
        },
        "body": [
          "**Creator:** Kentaro Miura (Continued by Studio Gaga & Kouji Mori) · **Genre:** Dark Fantasy, Horror · **Publisher:** Dark Horse Comics (Mature)",
          "Branded as an eternal sacrifice to demonic Apostles, lone mercenary Guts swings a massive iron slab through cursed medieval kingdoms in pursuit of vengeance and sanity. Strictly for mature adults due to extreme graphic violence and sexual violence.",
          "**Why read it:** The dark-fantasy benchmark behind countless modern shonen series—from curse brands to tragic betrayal."
        ]
      },
      {
        "heading": "Where to Start + FAQ",
        "body": [
          "- **Want a tight, completed binge?** Start with [Hell's Paradise](/manga/hells-paradise-jigokuraku-100994) or [Fire Punch](/manga/fire-punch-87170).",
          "- **Want grotesque humor & chaos like Chainsaw Man?** Pick [Dorohedoro](/manga/dorohedoro-31133) or [Dandadan](/manga/dandadan-132029).",
          "- **Want weekly battle hype like JJK?** Follow [Kagurabachi](/manga/kagurabachi-169355) on MANGA Plus or VIZ.",
          "**Which manga is closest to Chainsaw Man?** Dorohedoro matches its gory deadpan absurdity best, while Fire Punch shares creator Tatsuki Fujimoto's unmistakable voice in a far bleaker world.",
          "**Which manga is closest to Jujutsu Kaisen?** Hell's Paradise delivers similar lethal ensemble fights and clear power mechanics, while Kagurabachi captures its cinematic sorcery-duel tension."
        ]
      },
      {
        "heading": "Research Notes & Sources",
        "body": [
          "Compiled and verified by **Mahir Tariq** on December 29, 2026 against official publisher schedules and series listings.",
          "**Sources checked:** [Crunchyroll News: Chainsaw Man conclusion](https://www.crunchyroll.com/news/latest/2026/3/24/chainsaw-man-manga-ends), [VIZ Shonen Jump: Kagurabachi](https://www.viz.com/shonenjump/chapters/kagurabachi), [VIZ: Dandadan](https://www.viz.com/shonenjump/chapters/dandadan), [Anime Explained: Gachiakuta return](https://www.animeexplained.com/news/gachiakuta-returns-with-a-special-chapter/)."
        ]
      }
    ]
  },
  {
    "slug": "naruto-shadow-rising-release-date-story",
    "title": "Naruto: Shadow Rising Release Date, Story & Info",
    "summary": "Masashi Kishimoto returns with Naruto: Shadow Rising in 2027. See the release window, Team 7 road-trip story, run length, and timeline.",
    "category": "Industry Guide",
    "author": "Mahir Tariq",
    "publishedAt": "December 29, 2026",
    "lastVerified": "December 29, 2026",
    "readTime": "6 min read",
    "coverImage": "/images/guides/naruto-shadow-rising-hero.png",
    "tags": [
      "Naruto Shadow Rising",
      "Masashi Kishimoto",
      "Weekly Shonen Jump",
      "Project Rasengan",
      "Boruto Two Blue Vortex",
      "2027 Manga"
    ],
    "relatedSlugs": [
      "biggest-new-manga-launching-in-2027",
      "jump-festa-2027-schedule-stream-times",
      "official-manga-simulpub-guide-2026"
    ],
    "sections": [
      {
        "heading": "Quick Facts: Naruto: Shadow Rising at a Glance",
        "body": [
          "Naruto creator Masashi Kishimoto is drawing Naruto again. Announced under Shueisha's Project Rasengan banner and highlighted at Jump Festa 2027, **Naruto: Shadow Rising** is Kishimoto's first new Naruto manga serialization as both writer and illustrator since the original Weekly Shonen Jump run concluded in November 2014."
        ],
        "table": {
          "headers": [
            "Detail",
            "Confirmed Information"
          ],
          "rows": [
            [
              "Creator",
              "Masashi Kishimoto (Story & Art)"
            ],
            [
              "Magazine",
              "Weekly Shonen Jump (Shueisha)"
            ],
            [
              "Release Window",
              "2027 (Exact debut month & issue TBA)"
            ],
            [
              "Cadence",
              "Weekly"
            ],
            [
              "Planned Length",
              "Roughly 6 months (~24 chapters estimated; subject to reception)"
            ],
            [
              "Timeline Setting",
              "Gap years after the Fourth Great Ninja War, before Naruto becomes Seventh Hokage"
            ],
            [
              "Broader Initiative",
              "Part of Project Rasengan"
            ]
          ]
        }
      },
      {
        "heading": "When Is the Naruto: Shadow Rising Release Date?",
        "callout": {
          "title": "Release Date Status (Checked December 29, 2026)",
          "text": "The only officially confirmed window is 2027. No exact calendar day or Weekly Shonen Jump issue number has been confirmed yet."
        },
        "body": [
          "While some fan discussion and syndicated reports have speculated about a January 2027 debut based on Shueisha's upcoming early-year launch slate, Shueisha has not formally assigned Shadow Rising a specific premiere date yet. Treat January rumors strictly as speculation until Shueisha publishes an official Jump issue schedule."
        ]
      },
      {
        "heading": "What Is the Story About?",
        "body": [
          "Naruto Uzumaki, Sasuke Uchiha, and Sakura Haruno—alongside Kakashi Hatake—reunite on a cross-country road journey that uncovers buried secrets connected to the First Hokage, Hashirama Senju. Official announcement details note that Sakura has recently become a mother during this era, while Sasuke gives Naruto a new nickname along the trip.",
          "Kishimoto has also framed the arc as a personal comeback story: Naruto hits a formidable obstacle on the road, and the final holdout who still has not acknowledged him finally comes to respect him—though Kishimoto has kept that individual's identity hidden ahead of Chapter 1."
        ]
      },
      {
        "heading": "Where Does It Fit in the Naruto & Boruto Timeline?",
        "body": [
          "**Naruto: Shadow Rising** sits chronologically between the end of the original manga's war climax and Naruto finally assuming office as the Seventh Hokage—bridging the transitional adult-frontier years leading into Boruto.",
          "- **Original Naruto manga:** Naruto's rise from village outcast to war hero ([read series overview](/manga/naruto-30011)).",
          "- **Naruto: Shadow Rising (2027):** A pre-Hokage test on the road with Team 7.",
          "- **Boruto & Two Blue Vortex:** The next-generation era after Naruto takes office as Hokage ([read Two Blue Vortex overview](/manga/boruto-two-blue-vortex-168468))."
        ]
      },
      {
        "heading": "Why Did Kishimoto Return & How Long Will It Run?",
        "body": [
          "In his Jump Festa 2027 message, Kishimoto explained that fifteen straight years of weekly serialization had left him drained from drawing. Working on the Hollywood live-action film adaptation sparked the premise after his former editor urged him to contribute a new serialized story.",
          "Kishimoto candidly noted that weakened eyesight and lingering finger tendon strain mean the artwork may show rough edges, though he plans to see the series through personally. Current announcements target roughly **six months** of weekly chapters—which typically translates to around two dozen chapters depending on breaks and reader reception—though no exact episode or volume count is locked in."
        ]
      },
      {
        "heading": "Where Can You Read It in English?",
        "body": [
          "An English-specific announcement for *Naruto: Shadow Rising* had not yet been posted at press time. Because Shueisha systematically simulpubs active Weekly Shonen Jump serializations in English alongside Japan, **MANGA Plus by Shueisha** and **VIZ Media's Shonen Jump** vault are the primary official platforms to watch for Chapter 1.",
          "Announced separately under Project Rasengan (first unveiled at New York Comic Con in October 2026) are a four-episode *Naruto* × *Ninku* anime crossover, a trading card game arriving in June 2027, and the mobile title *Naruto: Ninja Duel*."
        ]
      },
      {
        "heading": "What to Read Before Shadow Rising Starts",
        "image": {
          "src": "/images/guides/cover-30011.jpg",
          "alt": "Naruto original manga Volume 1 cover",
          "layout": "cover",
          "href": "/manga/naruto-30011"
        },
        "body": [
          "**1. Naruto (Original 700-Chapter Manga):** Essential foundation for Team 7's dynamics, Hashirama Senju's legacy, and the world state after the Fourth Great Ninja War.",
          "**2. Boruto: Two Blue Vortex (Optional Forward Context):** Not required to follow a pre-Hokage story, though reading [Boruto: Two Blue Vortex](/manga/boruto-two-blue-vortex-168468) (currently releasing monthly on V-Jump / MANGA Plus) shows how the ninja world evolved afterward."
        ]
      },
      {
        "heading": "Companion Reading: Boruto Timeline Context + FAQ",
        "image": {
          "src": "/images/guides/cover-168468.png",
          "alt": "Boruto Two Blue Vortex manga cover",
          "layout": "cover",
          "href": "/manga/boruto-two-blue-vortex-168468"
        },
        "body": [
          "**Is Kishimoto drawing Naruto: Shadow Rising himself?** Yes—he is credited for both writing and illustrating this limited series.",
          "**Is Shadow Rising a sequel to Boruto?** No. It takes place earlier, before Naruto officially becomes the Seventh Hokage.",
          "**Will there be an anime adaptation of Shadow Rising?** No anime adaptation for Shadow Rising has been announced; Project Rasengan's separate four-episode anime project is a *Naruto* and *Ninku* crossover."
        ]
      },
      {
        "heading": "Editorial Bio, Verification & Sources",
        "body": [
          "Written and verified by **Mahir Tariq**, founder of MangaPulse, on December 29, 2026. We update guide release tables as soon as Shueisha publishes confirmed issue dates and English simulpub links.",
          "**Sources checked:** [Anime News Network: Kishimoto launches new Naruto manga](https://www.animenewsnetwork.com/news/2026-10-10/masashi-kishimoto-to-launch-new-naruto-manga/.242695), [Oricon: Jump Festa announcement](https://us.oricon-group.com/news/9659/), [ComicBook.com: Story & trailer details](https://comicbook.com/anime/news/naruto-officially-returning-in-2027-with-new-manga-from-original-creator-watch-trailer/), [SavePoint Magazine](https://savepointmag.com/2026/12/19/naruto-shadow-rising-new-manga-kishimoto-weekly-shonen-jump-2027/)."
        ]
      }
    ]
  },
  {
    "slug": "biggest-new-manga-launching-in-2027",
    "title": "Biggest New Manga Launching in 2027 (Full List)",
    "summary": "Track the 10 biggest new manga launching in 2027, including Naruto: Shadow Rising, Don't Bleach My Fist, Aranagi-sama, and Inio Asano.",
    "category": "Industry Guide",
    "author": "Mahir Tariq",
    "publishedAt": "December 29, 2026",
    "lastVerified": "December 29, 2026",
    "readTime": "10 min read",
    "coverImage": "/images/guides/biggest-new-manga-2027-hero.png",
    "tags": [
      "2027 Manga",
      "Naruto Shadow Rising",
      "Don't Bleach My Fist",
      "Aranagi-sama",
      "Shonen Jump",
      "Inio Asano"
    ],
    "relatedSlugs": [
      "naruto-shadow-rising-release-date-story",
      "jump-festa-2027-schedule-stream-times",
      "winter-2027-anime-release-dates-read-manga"
    ],
    "sections": [
      {
        "heading": "2027 New Manga Release Tracker (All 10 Major Launches)",
        "body": [
          "Early 2027 is shaping up to be one of the richest serialization windows in years—spanning Masashi Kishimoto's surprise weekly *Naruto* return, an alternate-universe *Bleach* school spinoff, Kei Toume's long-awaited *Grand Jump* horror serialization, and Kodansha × PARCO's boutique print collaboration launching new works from Inio Asano and Yoshikazu Yasuhiko.",
          "Every launch below has been verified against late-December 2026 publisher announcements across Shueisha, Kodansha, Square Enix, and Shogakukan."
        ],
        "table": {
          "headers": [
            "#",
            "Title",
            "Creators",
            "Magazine / Platform",
            "Release Date",
            "Format / Notes"
          ],
          "rows": [
            [
              "1",
              "[Naruto: Shadow Rising](/guides/naruto-shadow-rising-release-date-story)",
              "Masashi Kishimoto",
              "Weekly Shonen Jump",
              "2027 (Date TBA)",
              "Pre-Hokage Team 7 limited run (~6 months)"
            ],
            [
              "2",
              "Don't Bleach My Fist",
              "Ryohgo Narita, Kento Matsuura (sup. Tite Kubo)",
              "Shonen Jump+",
              "Spring 2027",
              "Alternate-universe high-school spinoff"
            ],
            [
              "3",
              "Aranagi-sama",
              "Kei Toume",
              "Grand Jump",
              "March 3, 2027",
              "Issue #7; expands 2016 one-shot"
            ],
            [
              "4",
              "Cells at Work! Oriental",
              "Akane Shimizu, Eri Yazaki",
              "Comic Days (Kodansha)",
              "February 17, 2027",
              "Chinese/kampo medicine Edo spinoff"
            ],
            [
              "5",
              "KORORE",
              "Natsume Ono",
              "Monthly Big Gangan",
              "February 25, 2027",
              "Issue #3; ACCA-13 & BADON universe"
            ],
            [
              "6",
              "The Man-Eating Witches and The Seed of Salvation",
              "Bana Yoshida",
              "Monthly Big Gangan",
              "February 25, 2027",
              "Issue #3; multi-heroine love fantasy"
            ],
            [
              "7",
              "Inio Asano's New Manga (TBA)",
              "Inio Asano",
              "On the Corner (Kodansha × PARCO)",
              "March 23, 2027",
              "Vol. 02 quarterly print magazine"
            ],
            [
              "8",
              "Yoshikazu Yasuhiko's New Manga (TBA)",
              "Yoshikazu Yasuhiko",
              "On the Corner (Kodansha × PARCO)",
              "March 23, 2027",
              "Vol. 02 quarterly print magazine"
            ],
            [
              "9",
              "Ryo!",
              "Ryoichi Ikegami",
              "Big Comic Superior",
              "Summer 2027",
              "40th-anniversary autobiographical series"
            ],
            [
              "10",
              "Bukuu no Ken",
              "Motoka Murakami, Ichiro Kawano",
              "Grand Jump",
              "April 21, 2027",
              "Issue #10; post-WWII Okinawa karate"
            ]
          ]
        }
      },
      {
        "heading": "1. Naruto: Shadow Rising",
        "image": {
          "src": "/images/guides/cover-30011.jpg",
          "alt": "Naruto original series cover while awaiting Shadow Rising key art",
          "layout": "cover",
          "href": "/manga/naruto-30011"
        },
        "body": [
          "**Genre:** Action, Adventure, Ninja Fantasy, Road Story · **Magazine:** Weekly Shonen Jump · **Window:** 2027",
          "Set in the unmapped years after the Fourth Great Ninja War and before Naruto puts on the Seventh Hokage cloak, *Naruto: Shadow Rising* reunites Naruto, Sasuke, Sakura (now a new mother), and Kakashi for a cross-country journey uncovering secrets tied to First Hokage Hashirama Senju. Kishimoto returns as both writer and artist for the first time since 2014 in a planned ~6-month weekly run.",
          "**Read first:** [Naruto](/manga/naruto-30011) · **Optional context:** [Boruto: Two Blue Vortex](/manga/boruto-two-blue-vortex-168468) · **Full breakdown:** [Naruto: Shadow Rising Guide](/guides/naruto-shadow-rising-release-date-story)."
        ]
      },
      {
        "heading": "2. Don't Bleach My Fist",
        "image": {
          "src": "/images/guides/cover-30012.png",
          "alt": "Bleach original series cover alongside Don't Bleach My Fist announcement",
          "layout": "cover",
          "href": "/manga/bleach-30012"
        },
        "body": [
          "**Genre:** School Action, Supernatural Comedy, Alternate-Universe Spinoff · **Platform:** Shonen Jump+ · **Window:** Spring 2027",
          "Adapting Ryohgo Narita's official *Bleach* light novel—originally born from an April Fools' gag before growing under Tite Kubo's supervision—*Don't Bleach My Fist* reimagines Soul Society's Gotei 13 as rival factions inside a chaotic modern high school. Transfer student Ichigo Kurosaki crashes straight into turf wars and over-the-top fistfights written by *Durarara!!* author Narita and drawn by Kento Matsuura.",
          "**Read first:** [Bleach](/manga/bleach-30012) to catch every character callback, plus [Burn the Witch](/manga/burn-the-witch-116827) as optional Kubo universe reading."
        ]
      },
      {
        "heading": "3. Aranagi-sama",
        "body": [
          "**Genre:** Supernatural, Folk Horror, Seinen Slice-of-Life Drama · **Magazine:** Grand Jump · **Launch:** March 3, 2027",
          "Creator Kei Toume (*Sing \"Yesterday\" for Me*, *Lament of the Lamb*) turns her 2016 *Evening* one-shot (later revisited as *Ichimon* in July 2026) into a full *Grand Jump* serialization in Issue #7. Following aspiring novelist Kentaro Sennoki in an old Tokyo home after he angers a local Shinto deity by skipping an ancestral village festival, it leans on quiet psychological unease and folkloric atmosphere rather than shonen exorcism."
        ]
      },
      {
        "heading": "4. Cells at Work! Oriental",
        "image": {
          "src": "/images/guides/cover-86778.jpg",
          "alt": "Cells at Work! franchise cover",
          "layout": "cover"
        },
        "body": [
          "**Genre:** Educational Comedy, Historical Medical Fantasy, Spinoff · **Platform:** Comic Days (Kodansha) · **Launch:** February 17, 2027",
          "Expanding Akane Shimizu's hit *Cells at Work!* franchise beyond Western hospital biology, writer-artist Eri Yazaki shifts to an Edo-inspired setting driven by traditional Chinese medicine, kampo remedies, qi flow, and acupuncture—bringing the same vivid character comedy to Eastern medical concepts."
        ]
      },
      {
        "heading": "5. KORORE & 6. The Man-Eating Witches and The Seed of Salvation",
        "body": [
          "**Monthly Big Gangan Issue #3 Double Premiere — February 25, 2027 (Square Enix):**",
          "**5. KORORE (Natsume Ono):** **Genre:** *Seinen Drama, Political Mystery, Slice-of-Life Spinoff*. Natsume Ono returns to the Dowa Kingdom of *ACCA: 13-Territory Inspection Department* and *BADON*, spotlighting the autonomous Korore territory with dry dialogue, urban style, and quiet political intrigue.",
          "**6. The Man-Eating Witches and The Seed of Salvation (Bana Yoshida):** **Genre:** *Multi-Heroine Romance, Dark Fantasy, Mystery*. Square Enix's pre-launch pitch frames Bana Yoshida's (*Nanami Minami Wants to Shine*) new serial as a lush multi-heroine love fantasy wrapped around a darker witch premise."
        ]
      },
      {
        "heading": "7. Inio Asano & 8. Yoshikazu Yasuhiko (On the Corner Vol. 02)",
        "image": {
          "src": "/images/guides/cover-34632.png",
          "alt": "Goodnight Punpun by Inio Asano cover",
          "layout": "cover",
          "href": "/manga/goodnight-punpun-34632"
        },
        "body": [
          "**Genre (Both):** Literary Seinen / Historical or Speculative Drama (Exact premises TBA) · **Magazine:** *On the Corner* (Kodansha × PARCO) · **Launch:** March 23, 2027",
          "Launched jointly by Kodansha and PARCO via their Shibuya Spainzaka Editorial Office in December 2026 to celebrate tactile print comics, *On the Corner* Vol. 02 debuts brand-new works by both [Goodnight Punpun](/manga/goodnight-punpun-34632) creator **Inio Asano** and *Mobile Suit Gundam: The Origin* legend **Yoshikazu Yasuhiko**."
        ]
      },
      {
        "heading": "9. Ryo! & 10. Bukuu no Ken",
        "body": [
          "**9. Ryo! (Ryoichi Ikegami):** **Genre:** *Autobiographical Seinen, Creator Memoir, Drama* · *Big Comic Superior* · **Summer 2027**. Celebrating the magazine's 40th anniversary, *Crying Freeman* and *Trillion Game* ink veteran Ikegami turns his signature hyper-detailed art inward on his own life and sixty-year manga career.",
          "**10. Bukuu no Ken (Motoka Murakami & Ichiro Kawano):** **Genre:** *Historical Martial Arts, Post-War Drama, Seinen Action* · *Grand Jump* Issue #10 · **April 21, 2027**. Paired with *JIN* and *Musashi no Ken* creator Motoka Murakami, this post-World War II Okinawa drama follows a boy who lost everything in the war as he rebuilds through traditional karate."
        ]
      },
      {
        "heading": "Where to Read Legally + FAQ",
        "body": [
          "- **Shonen Jump & Jump+ launches (*Naruto: Shadow Rising*, *Don't Bleach My Fist*):** Monitor **MANGA Plus by Shueisha** and **VIZ Media (Shonen Jump)**, which handle simultaneous global English releases for new Shueisha flagship serials.",
          "- **Non-Jump seinen titles (*Aranagi-sama*, *KORORE*, *On the Corner*, *Ryo!*):** No official English simulpub announcements had been posted as of late December 2026.",
          "**What is the biggest new manga of 2027?** *Naruto: Shadow Rising* leads by sheer global reach and Masashi Kishimoto's return as writer-illustrator.",
          "**Is Don't Bleach My Fist canon to Bleach?** No—it is an alternate-universe high-school comedy spinoff supervised by Tite Kubo."
        ]
      },
      {
        "heading": "Sources & Verification",
        "body": [
          "Researched and verified by **Mahir Tariq** on December 29, 2026 against publisher announcements.",
          "**Sources:** [ANN: Naruto: Shadow Rising](https://www.animenewsnetwork.com/news/2026-12-19/masashi-kishimoto-naruto-shadow-rising-manga-debuts-in-2027-in-weekly-shonen-jump/.245003), [Crunchyroll: Don't Bleach My Fist](https://www.crunchyroll.com/news/latest/2026/12/20/bleach-spin-off-dont-bleach-my-fist-manga-adaptation-spring-2027), [ANN: Aranagi-sama](https://www.animenewsnetwork.com/news/2026-12-16/sing-yesterday-for-me-kei-toume-launches-new-aranagi-sama-manga/.244910), [ANN: Cells at Work! Oriental](https://www.animenewsnetwork.com/news/2026-12-23/cells-at-work-gets-spinoff-about-traditional-chinese-medicine/.245159), [ANN: Asano & Yasuhiko](https://www.animenewsnetwork.com/news/2026-12-22/inio-asano-yoshikazu-yasuhiko-launch-new-manga-on-march-23/.245109), [ANN: Ryo!](https://www.animenewsnetwork.com/news/2026-12-21/ryoichi-ikegami-launches-new-manga/.244873)."
        ]
      }
    ]
  }
];

const COVER_NOISE_WORDS = new Set([
  "the", "and", "for", "with", "from", "into", "that", "this",
  "season", "part", "cour", "manga", "anime", "series", "official",
  "cover", "art", "visual", "key", "story", "new", "movie", "film",
]);

function extractAniListCoverTokens(image: { src: string; alt?: string; caption?: string }): string[] {
  const caption = (image.caption || "").trim();
  const alt = (image.alt || "").trim();
  const hasAniListTag = /\((TV|MANGA|ONA|OVA|MOVIE|SPECIAL|ONE_SHOT|NOVEL|LIGHT NOVEL)\)\s*$/i.test(caption);
  const hasCoverAlt = /(official cover art|anime cover art|manga cover)\s*$/i.test(alt);
  if (!hasAniListTag && !hasCoverAlt) return [];

  const raw = (hasAniListTag ? caption : alt)
    .replace(/\((TV|MANGA|ONA|OVA|MOVIE|SPECIAL|ONE_SHOT|NOVEL|LIGHT NOVEL)\)\s*$/gi, " ")
    .replace(/\b(\d+(?:st|nd|rd|th)\s+season|season\s+\d+|part\s+\d+|official\s+(?:anime|manga)?\s*cover\s*art|anime\s+cover\s*art|manga\s+cover)\b/gi, " ")
    .toLowerCase();

  return [...new Set(raw.split(/[^a-z0-9]+/).filter((w) => w.length >= 3 && !COVER_NOISE_WORDS.has(w)))];
}

/**
 * Detects auto-attached AniList fallback covers (e.g. "HAIKYU!! 3rd Season (TV)") whose title tokens
 * do not match the guide title or that section's own heading/body.
 */
export function isOffTopicAniListCover(
  image: { src: string; alt?: string; caption?: string } | undefined,
  guideTitle: string,
  section: { heading?: string; body?: string[] }
): boolean {
  if (!image || !image.src.includes("s4.anilist.co/")) return false;
  const tokens = extractAniListCoverTokens(image);
  if (tokens.length === 0) return false;

  const haystack = `${guideTitle} ${section.heading || ""} ${(section.body || []).join(" ")}`.toLowerCase();
  const hayWords = new Set(haystack.split(/[^a-z0-9]+/).filter(Boolean));
  const matched = tokens.filter((t) => hayWords.has(t)).length;
  const needed = tokens.length === 1 ? 1 : Math.ceil(tokens.length * 0.6);
  return matched < needed;
}

export function stripOffTopicSectionCovers<
  T extends { heading?: string; body?: string[]; image?: { src: string; alt?: string; caption?: string } },
>(sections: T[], guideTitle: string): T[] {
  return sections.map((sec) =>
    sec.image && isOffTopicAniListCover(sec.image, guideTitle, sec)
      ? { ...sec, image: undefined }
      : sec
  );
}
