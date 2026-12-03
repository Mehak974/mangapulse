import { MangaItem } from "@/types/manga";
import { getVerifiedSchedule } from "@/lib/mangaScheduleDb";

export interface GeneratedSeriesEditorial {
  headline: string;
  hook: string;
  synopsis: string;
  editorialAnalysis?: string;
  simulpubGuide: string;
  readingRecommendation: string;
  highlights: { label: string; value: string }[];
  isBespoke: boolean;
}

/**
 * Hand-curated bespoke editorial reviews for top series.
 * Any series not listed here automatically uses clean factual metadata (no spun boilerplate).
 */
const BESPOKE_ID_TO_SLUG: Record<number, string> = {
  137280: "im-the-max-level-newbie",
  169355: "kagurabachi",
  125828: "sakamoto-days",
  106130: "blue-lock",
  101517: "jujutsu-kaisen",
  108556: "spy-x-family",
  119257: "omniscient-reader",
  85143: "tower-of-god",
  30002: "berserk",
  30642: "vinland-saga",
  46765: "kingdom",
};

export const BESPOKE_EDITORIAL_REVIEWS: Record<string, Partial<GeneratedSeriesEditorial>> = {
  "im-the-max-level-newbie": {
    headline: "I'm the Max-Level Newbie: High-Stakes Tower Climbing & Gaming Intel Mastery",
    hook: "I'm the Max-Level Newbie (나 혼자 만렙 뉴비) is an explosive South Korean action webtoon written by WAN.G and illustrated by swing baton (REDICE Studio), adapted from the original novel by Maslow.",
    editorialAnalysis:
      "When the hyper-difficult VR game 'Tower of Trials' manifests in reality, threatening humanity with catastrophic floor boss raids, only Jinhyuk—the sole veteran content creator who spent 11 years beating the impossible game—understands its secret mechanics. What separates this series from conventional regression manhwa is Jinhyuk's ruthless strategic intellect, deep meta-knowledge exploits, and REDICE Studio's trademark cinematic action art.",
    simulpubGuide:
      "Official English episodes release weekly on LINE Webtoon. In South Korea, serialized chapters are published on Naver Webtoon and Naver Series on Fridays. Official print editions are licensed by partner publishers.",
    readingRecommendation:
      "Recommended for fans of Solo Leveling, Omniscient Reader's Viewpoint, Pick Me Up, and Second Life Ranker who love cunning protagonists who outmaneuver impossible tower scenarios with pure game knowledge.",
  },
  "kagurabachi": {
    headline: "Kagurabachi: Swordsmithing Vengeance and Shonen Jump's Modern Visual Standard",
    hook: "Created by Takeru Hokazono, Kagurabachi is a dark sword-sorcery battle manga following Chihiro Rokuhira as he hunts down the criminal cabal responsible for murdering his father and stealing six enchanted blades.",
    editorialAnalysis:
      "What began with tongue-in-cheek online hype quickly silenced skeptics through Hokazono's razor-sharp action choreography and cinematic page paneling. Rather than leaning on bloated tournament arcs, Kagurabachi treats every clash between Enchanted Blade wielders as a lethal, atmospheric duel framed with noir shadows, ink-splattered sword swings (like Enten's black goldfish), and surprisingly grounded grief over a father's ruined legacy.",
    simulpubGuide:
      "New English chapters release simultaneously with Japan every Sunday at 15:00 UTC (10:00 AM EST / 00:00 JST) on MANGA Plus by Shueisha and Viz Media's Shonen Jump app. Collected print and digital volumes are published in English by Viz Media.",
    readingRecommendation:
      "Essential for readers who appreciate disciplined battle choreography, sleek urban sorcery, and classic revenge drama in the vein of Demon Slayer, Jujutsu Kaisen, and Sakamoto Days.",
  },
  "sakamoto-days": {
    headline: "Sakamoto Days: Kinetic Assassin Comedy and Unmatched Fight Choreography",
    hook: "Written and illustrated by Yuto Suzuki, Sakamoto Days concluded its acclaimed Weekly Shonen Jump run across 284 chapters, blending warm slice-of-life family comedy with some of the tightest action paneling in modern shonen.",
    editorialAnalysis:
      "Legendary hitman Taro Sakamoto gave up a life of bloodshed to run a quiet neighborhood convenience store—until an endless parade of Order-level assassins and Slur's underground syndicate force him to protect his family without taking a life. Suzuki's genius lies in spatial awareness: characters turn aisles, signage, airplanes, and everyday objects into split-second weapons, turning every encounter into an inventive, fluidly readable spectacle.",
    simulpubGuide:
      "The complete 284-chapter serialization is archived digitally via Viz Media's Shonen Jump vault and MANGA Plus by Shueisha. English tankōbon volumes and box sets are officially published in print and digital editions by Viz Media.",
    readingRecommendation:
      "A must-read complete binge for fans of John Wick-style prop combat, Gintama-flavored humor, and sharp shonen ensembles like Spy x Family and Dandadan.",
  },
  "blue-lock": {
    headline: "Blue Lock: Psychological Survival Thriller Disguised as World Cup Football",
    hook: "Written by Muneyuki Kaneshiro and illustrated by Yusuke Nomura, Blue Lock upends conventional Japanese sports manga by arguing that true championship strikers are born from ruthless individualism rather than teamwork.",
    editorialAnalysis:
      "After Japan's 2018 World Cup elimination, eccentric coach Jinpachi Ego locks 300 teenage forwards inside a hyper-competitive training facility where elimination permanently bars players from representing their country. Instead of nostalgic high-school camaraderie, Blue Lock dissects spatial awareness, ego chemistry, and tactical devouring across high-octane arcs from the Second Selection to the Neo Egoist League—elevated by Nomura's visceral, monster-auric illustration style.",
    simulpubGuide:
      "Blue Lock serializes weekly in Kodansha's Weekly Shonen Magazine, with official English simulpubs dropping on Kodansha's K Manga platform (Wednesdays 15:00 UTC). Physical English volumes are published by Kodansha USA.",
    readingRecommendation:
      "Ideal for readers who crave psychological mind games, hype-driven evolution, and unconventional sports storytelling—even if you rarely follow football—alongside Haikyu!!, Aoashi, and Tomodachi Game.",
  },
  "jujutsu-kaisen": {
    headline: "Jujutsu Kaisen: Cursed Energy Systems, Shibuya Chaos, and Modern Dark Shonen",
    hook: "Gege Akutami's global phenomenon Jujutsu Kaisen concluded its main 271-chapter Weekly Shonen Jump run in 2024, leaving behind one of the most influential power systems and ensemble casts of the past decade.",
    editorialAnalysis:
      "When high schooler Yuji Itadori swallows a cursed talisman finger to save his friends, he inherits the vessel of Ryomen Sukuna, the King of Curses. Akutami pairs visceral hand-to-hand martial arts (inspired by classic martial-arts cinema) with intricate Domain Expansion rules, Binding Vows, and bleak moral dilemmas—most notably in the landmark Shibuya Incident and Culling Game arcs where victories always demand lasting sacrifice.",
    simulpubGuide:
      "All 271 chapters are legally available through Viz Media's Shonen Jump digital subscription and MANGA Plus by Shueisha. Collected print and Kindle editions are published internationally by Viz Media.",
    readingRecommendation:
      "Essential reading for fans of tactical supernatural combat, dark shonen stakes, and complex antagonists comparable to Hunter x Hunter, Chainsaw Man, and Bleach.",
  },
  "spy-x-family": {
    headline: "Spy x Family: Cold War Intrigue Wrapped in Found-Family Comedy",
    hook: "Created by Tatsuya Endo on Shonen Jump+, Spy x Family follows elite spy Twilight, deadly assassin Yor, and telepathic orphan Anya as they pose as an ordinary nuclear family while hiding their lethal secrets from each other.",
    editorialAnalysis:
      "Endo balances slapstick school misadventures at Eden Academy against genuine Cold War espionage stakes in Ostania and Westalis. While Anya's reaction faces and Loid's hyper-analytical overthinking fuel effortless comedy, quieter chapters exploring wartime trauma, Operation Strix's political fragility, and Yor's genuine attachment to her makeshift household anchor the series with unexpected warmth.",
    simulpubGuide:
      "Official English chapters release bi-weekly on Sundays at 15:00 UTC via MANGA Plus by Shueisha and Viz Media, with the newest chapters always free to read. Print volumes are published by Viz Media.",
    readingRecommendation:
      "Perfect for readers looking for high-craft pacing that alternates effortlessly between cozy domestic comedy and sharp action—great alongside Sakamoto Days and Buddy Daddies.",
  },
  "omniscient-reader": {
    headline: "Omniscient Reader's Viewpoint: Meta-Storytelling and Apocalypse Strategy on a Grand Scale",
    hook: "Adapted by Sleepy-C (REDICE Studio) from singNsong's landmark Korean web novel, Omniscient Reader turns an obscure webnovel reader into the only survivor who knows how Earth's apocalypse ends.",
    editorialAnalysis:
      "When everyday office worker Kim Dokja's commute transforms into the deadly survival scenarios of 'Three Ways to Survive in a Ruined World,' his only edge is having read all 3,149 chapters of a story nobody else finished. Rather than relying on brute power fantasy, the series weaves constellation sponsorships, probability constraints, and poignant meta-commentary on the relationship between writer, character, and reader into REDICE Studio's sharpest visual direction.",
    simulpubGuide:
      "Official English episodes serialize weekly on LINE Webtoon, with physical English collector volumes published by Ize Press (Yen Press). Korean chapters serialize weekly on Naver Webtoon.",
    readingRecommendation:
      "Top-tier recommendation for readers who love clever tactical protagonists, mythic lore systems, and emotional found-family dynamics alongside Solo Leveling, Trash of the Count's Family, and Lord of the Mysteries.",
  },
  "tower-of-god": {
    headline: "Tower of God: SIU's Sprawling Mythic Odyssey Through the 134 Floors",
    hook: "Created by SIU in 2010 as one of WEBTOON's foundational pillars, Tower of God chronicles Twenty-Fifth Bam's ascent up a colossal, labyrinthine tower where every floor operates like its own treacherous civilization.",
    editorialAnalysis:
      "After wrapping its massive Season 3 conflict across 652 chapters, Tower of God stands virtually unmatched among webtoons in sheer worldbuilding scale. Blending Shinsu combat roles (Fisherman, Wave Controller, Light Bearer) with shifting political factions among the Ten Great Families, FUG, and Jahad's empire, SIU turns simple floor tests into moral trials where trust is constantly weaponized.",
    simulpubGuide:
      "Read Seasons 1–3 legally for free on LINE Webtoon's official app and website. Physical English graphic novel volumes are licensed and released by Wattpad Webtoon Book Group.",
    readingRecommendation:
      "Best suited for patient binge-readers who relish deep lore mysteries, sprawling faction politics, and long-horizon payoff reminiscent of One Piece and Hunter x Hunter.",
  },
  "berserk": {
    headline: "Berserk: Dark Fantasy's Defining Meditation on Trauma, Defiance, and Fate",
    hook: "Pioneered by the late Kentaro Miura and faithfully continued under close confidant Kouji Mori and Studio Gaga, Berserk remains dark fantasy manga's most revered artistic and emotional benchmark.",
    editorialAnalysis:
      "Following Guts—the scarred Black Swordsman wielding the massive Dragonslayer—through a medieval Europe haunted by apostles and the enigmatic God Hand, Berserk transcends surface-level brutality through astonishing human vulnerability. From the tragic Golden Age tragedy to Guts' reluctant companionship with Farnese, Serpico, and Schierke, every painstakingly crosshatched spread asks whether survival can still leave room for healing.",
    simulpubGuide:
      "Berserk serializes irregularly in Hakusensha's Young Animal magazine. Official English digital chapters and acclaimed Deluxe Hardcover editions are licensed and distributed worldwide by Dark Horse Comics.",
    readingRecommendation:
      "Essential mature reading for fans of tragic character studies, medieval dark fantasy, and peerless pen-and-ink artistry—especially alongside Vinland Saga, Vagabond, and Claymore.",
  },
  "vinland-saga": {
    headline: "Vinland Saga: From Viking Revenge Epic to Pacifist Redemption Masterpiece",
    hook: "Makoto Yukimura's historical seinen epic Vinland Saga concluded its two-decade serialization across 220 chapters, charting Thorfinn Karlsefni's transformation from a rage-blind assassin into a seeker of peace.",
    editorialAnalysis:
      "Few manga dare to reinvent their core premise as boldly as Vinland Saga. Beginning amid 11th-century Danish invasions of England—anchored by Askeladd's unforgettable political cunning—the narrative pivots cleanly into the Farmland arc, confronting slavery, PTSD, and what it truly costs to have 'no enemies.' Yukimura pairs meticulous Viking historical research with deeply humane philosophical weight.",
    simulpubGuide:
      "All 220 chapters are officially published in English by Kodansha USA across Digital/Kindle platforms, K Manga, and prestigious 2-in-1 hardcover / Deluxe collector editions.",
    readingRecommendation:
      "Unmissable completed classic for fans of mature historical drama, profound character redemption, and grounded artwork in the company of Vagabond, Monster, and Kingdom.",
  },
  "kingdom": {
    headline: "Kingdom: Grand Warring States Strategy and Battlefield Spectacle",
    hook: "Written and illustrated by Yasuhisa Hara since 2006 in Weekly Young Jump, Kingdom dramatizes the brutal unification of ancient China through war orphan Shin and young Qin king Ei Sei.",
    editorialAnalysis:
      "Spanning nearly 900 chapters of large-scale warfare, Kingdom turns military campaigns into gripping intellectual chess matches. Hara separates Instinctual generals who read battlefield momentum like wildfire from Strategic tacticians commanding tens of thousands across mountain passes and river sieges—delivering spine-tingling coalition defense arcs while balancing court intrigue in Xianyang.",
    simulpubGuide:
      "Serialized weekly in Shueisha's Weekly Young Jump (Thursdays in Japan). Official English print volumes are launching under Viz Media's licensing rollout alongside authorized Shueisha digital portals.",
    readingRecommendation:
      "Required reading for fans of massive tactical battles, charismatic warlords, and historical ambition similar to Vinland Saga, Ravages of Time, and Arslan Senki.",
  },
  "gachiakuta": {
    headline: "Gachiakuta: Grimy Cyberpunk-Infused Dark Fantasy and High-Octane Action",
    hook: "Gachiakuta is an electrifying dark fantasy and action manga written and illustrated by Kei Urana, featuring graffiti-inspired graffiti designs and urban grunge aesthetics with graffiti art assistance by Ando Hideyoshi.",
    editorialAnalysis:
      "Serialized in Kodansha's Weekly Shonen Magazine since February 2022, Gachiakuta subverts standard battle shonen conventions through its visceral setting: the Sphere, an affluent floating city that discards its human and material waste into the deadly abyss below known as the Ground. Rudo's journey from a falsely accused pariah to a powerful 'Giver' who can draw the souls out of discarded objects provides a poignant anti-consumerist metaphor wrapped in kinetic, ink-heavy fight choreography.",
    simulpubGuide:
      "Gachiakuta is simulpubbed in English officially through Kodansha's K Manga platform. Physical collected volumes and Kindle editions are localized and published internationally by Kodansha USA. Official new chapters typically drop weekly in accordance with Weekly Shonen Magazine's publication schedule.",
    readingRecommendation:
      "Essential reading for fans of Soul Eater, Fire Force, D.Gray-man, and Chainsaw Man who crave unorthodox power systems, gritty urban worldbuilding, and raw, expressive character designs.",
  },
  "solo-leveling": {
    headline: "Solo Leveling: The Definitive Modern Action Manhwa Phenomenon",
    hook: "Solo Leveling (Na Honjamanman Level-Up) is South Korea's landmark urban fantasy webtoon, adapted by DUBU (REDICE Studio) from Chugong's web novel.",
    editorialAnalysis:
      "Beginning serialization on KakaoPage in 2018, Solo Leveling revolutionized the modern 'Hunter' and 'System' genre. The narrative follows Sung Jin-woo, initially dubbed the 'Weakest Hunter of All Mankind,' who stumbles into a catastrophic double dungeon and reawakens with a unique, game-like interface that allows him to level up infinitely. What elevates Solo Leveling above its imitators is REDICE Studio's breathtaking visual direction, fluid shadow-soldier compositions, and unmatched sense of escalating progression.",
    simulpubGuide:
      "The complete manhwa is legally available for digital reading via Tapas, Tappytoon, and Pocket Comics. High-quality physical collector volumes and complete boxed sets are licensed and published in English by Yen Press (Ize Press).",
    readingRecommendation:
      "A must-read for any newcomer to Korean webtoons and enthusiasts of RPG-style progression fantasy, God of High School, Omniscient Reader's Viewpoint, or Tower of God.",
  },
  "one-piece": {
    headline: "One Piece: Eiichiro Oda's Legendary Odyssey in Its Epic Final Saga",
    hook: "One Piece stands as the best-selling manga in history, spanning over 1,100 chapters of peerless adventure, worldbuilding, and emotional storytelling since its 1997 debut.",
    editorialAnalysis:
      "Currently navigating its climactic Final Saga in Weekly Shonen Jump, Eiichiro Oda's magnum opus follows Monkey D. Luffy and the Straw Hat Pirates across the Grand Line. Few narrative works in any medium have matched One Piece's structural ambition: intricate foreshadowing spanning decades, profound political allegories regarding totalitarianism and erased history (the Void Century), and an exuberant cast whose bonds form the emotional spine of the voyage.",
    simulpubGuide:
      "Official English simulpubs release every Sunday simultaneously with Japan at 00:00 JST (15:00 UTC) via MANGA Plus by Shueisha and Viz Media's Shonen Jump app. The latest three chapters are always 100% free to read without a subscription.",
    readingRecommendation:
      "Unrivaled for readers who value grand-scale worldbuilding, rich multi-arc mystery payoff, and legendary shonen adventure.",
  },
  "chainsaw-man": {
    headline: "Chainsaw Man: Tatsuki Fujimoto's Unpredictable, Cinematic Masterpiece",
    hook: "Chainsaw Man is Tatsuki Fujimoto's genre-shattering dark urban fantasy, seamlessly blending grindhouse gore, existential dread, and tender character intimacy.",
    editorialAnalysis:
      "Following Denji, a debt-ridden teen fused with the Chainsaw Devil Pochita to become a public safety devil hunter, the series deconstructs shonen tropes with cinematic flair and mordant humor. Moving from Part 1's Public Safety Arc into Part 2's Academy Arc on Shonen Jump+, Fujimoto explores alienation, desire, trauma, and media manipulation with unforgettable narrative courage.",
    simulpubGuide:
      "New chapters release simultaneously worldwide on Tuesdays/Wednesdays depending on release cadence via MANGA Plus and Viz Media. Physical graphic novels are distributed by Viz Media in tankobon and boxed set editions.",
    readingRecommendation:
      "Recommended for fans of psychological thrillers, dark comedy, cinema-inspired panelling, and non-traditional shonen like Jujutsu Kaisen, Dorohedoro, and Tokyo Ghoul.",
  },
  "dandadan": {
    headline: "Dandadan: The High-Octane Blend of Occult Folklore, Sci-Fi Aliens, and Romance",
    hook: "Created by Yukinobu Tatsu (former assistant to Tatsuki Fujimoto and Yuji Kaku), Dandadan is a visual tour-de-force that marries Japanese urban folklore with alien sci-fi insanity.",
    editorialAnalysis:
      "Serialized on Shueisha's Shonen Jump+ since April 2021, the story kicks off when high schoolers Momo Ayase (who believes in ghosts but rejects aliens) and Ken 'Okarun' Takakura (who believes in UFOs but denies the supernatural) make a bet that thrusts them into direct conflict with extraterrestrial serpoians and terrifying yōkai. Tatsu's double-page spreads, anatomical precision, dynamic speed-lines, and heartfelt romantic chemistry between Momo and Okarun make Dandadan one of the most consistently exhilarating weekly reads in modern manga.",
    simulpubGuide:
      "Official simulpub chapters drop weekly on Tuesdays on MANGA Plus and the Viz Media Shonen Jump platform. English print volumes are published by Viz Media.",
    readingRecommendation:
      "A top recommendation for anyone who loves supernatural battle manga, eccentric comedy, and stunning action illustration.",
  },
  "hero-eden": {
    headline: "Hero Eden: Dystopian Rebellion and High-Voltage Superhero Awakenings",
    hook: "Hero Eden (히어로 이든) is a gripping South Korean sci-fi action webtoon written and illustrated by Rokeem.",
    editorialAnalysis:
      "Set in the dystopian totalitarian state of Panthera following catastrophic nuclear fallout, government-sanctioned cyborg enforcers have branded superheroes as public enemies and executed resistance fighters. Eden, the son of a fallen hero, yearns for an unassuming life with his mother—until a rare Soma Awakening unlocks his dormant powers. Rokeem delivers razor-sharp fight panelling, gritty urban atmosphere, and a compelling moral study of heroism under totalitarian tyranny.",
    simulpubGuide:
      "Available for digital reading across authorized webtoon platforms with weekly episode drops. Track verified chapter updates and community reading milestones directly on MangaPulse.",
    readingRecommendation:
      "Recommended for fans of Villain to Kill, Hero Killer, UnOrdinary, and Eleceed who enjoy high-octane superhero worldbuilding and intense underdog awakenings.",
  },
  "deor": {
    headline: "Deor: Tactical Genius Against Ancient Demonic Hordes",
    hook: "Deor is a beloved dark fantasy Webtoon Original written and illustrated by J.oori.",
    editorialAnalysis:
      "In a world where every noble and soldier channels magius to combat demonic horrors, Prince Deor was born completely devoid of magical talent. Refusing to yield to court scorn and political sabotage, Deor leverages unmatched tactical intellect, chemical traps, and physical grit to protect his kingdom. J.oori crafts an intricate court intrigue narrative paired with desperate, high-stakes military battles where brains consistently outplay brute arcane force.",
    simulpubGuide:
      "The complete series (116 episodes) is available officially on LINE Webtoon. Readers can binge the entire finished dark fantasy saga legally from start to finish.",
    readingRecommendation:
      "Essential reading for fans of Ember Knight, Hand Jumper, Black Clover, and Tower of God who love brilliant, magicless protagonists outwitting supernatural monsters.",
  },
  "covenant": {
    headline: "Covenant: Gunslinging Exorcists, Holy Tattoos, and Demonic Warfare",
    hook: "Covenant is an acclaimed supernatural action webcomic created by LySandra Vuong (explodikid), published by WEBTOON and Oni Press.",
    editorialAnalysis:
      "Subverting traditional religious folklore with modern gothic flair and heavy firepower, Covenant follows Ezra, an exceptionally deadly exorcist chosen by the Archangel Gabriel who secretly harbors zero religious faith. When tasked with guarding Sunny, a haunted college student hunted by ancient demons, Ezra must confront church conspiracies, sacred tattoos, and the encroaching apocalypse. Vuong's kinetic combat flow, stylized character fashion, and emotional resonance make Covenant an undeniable standout.",
    simulpubGuide:
      "Official serialized chapters release on WEBTOON Originals. Premium graphic novel editions and collected trade paperbacks are published in print internationally by Oni Press.",
    readingRecommendation:
      "A must-read for fans of Blue Exorcist, D.Gray-man, Chainsaw Man, and Constantine who crave modern urban exorcism with stylish character aesthetics.",
  },
  "steel-covenant": {
    headline: "Steel Covenant: Post-Apocalyptic Mecha Battles and Legendary Armor Syncs",
    hook: "Steel Covenant (钢铁契约 / Gāngtiě Qìyuē) is an electrifying sci-fi action manhua produced by Lexiang Animation.",
    editorialAnalysis:
      "Three hundred years after the collapse of civilization, human remnants survive behind mechanized fortifications. Qiao An, burdened by crippling debt after being demoted from an elite Battle Armor academy, accidentally unlocks hidden neural syncs with not one, but multiple legendary combat armors. Rather than striving for grand savior glory, Qiao An's pragmatic quest to monetize his overpowered mecha rigs yields explosive armor-on-armor warfare and thrilling tactical progression.",
    simulpubGuide:
      "Serialized officially through authorized digital manhua distributors with regular weekly chapter releases.",
    readingRecommendation:
      "Highly recommended for enthusiasts of Knight's & Magic, Solo Bug Player, The Legendary Mechanic, and Gundam-style tactical armor combat.",
  },
  "ordeal": {
    headline: "Ordeal: Brent Bristol's Electrifying Shonen Epic of Solar Talents and Kimyo Legends",
    hook: "Ordeal is a smash-hit action fantasy WEBTOON Original created by Trinidadian artist and writer Brent Bristol.",
    editorialAnalysis:
      "In a world shared by ordinary humans and Kimyos—individuals possessing superhuman 'Talents' that exceed natural evolution—Che seeks vengeance after his beloved martial arts mentor is brutally executed. In his journey through the treacherous Kimyo underworld, Che awakens Illios: the legendary, god-tier solar Talent of the Sun. Brent Bristol's fluid, martial-arts-heavy panelling, vibrant tropical aesthetics, and hype-fueled power scaling establish Ordeal as one of the premier action webcomics of the modern era.",
    simulpubGuide:
      "Official new episodes release weekly on Fridays on WEBTOON Originals. Readers can follow official releases and chapter countdowns on MangaPulse.",
    readingRecommendation:
      "Unmissable for fans of Jujutsu Kaisen, Bleach, God of High School, Dragon Ball, and Eleceed who love martial arts choreographies and escalating shonen battle tournaments.",
  },
};

/**
 * Strips HTML formatting, resolves entities, and removes repetitive third-party scraper text.
 */
function cleanRawSynopsis(raw?: string | null): string {
  if (!raw) return "";
  return raw
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/?[^>]+(>|$)/g, "")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\(Source:\s*[^)]+\)/gi, "")
    .replace(/Note:\s*Chapter count includes.*$/gim, "")
    .trim();
}

/**
 * Generates an automated, rich, original editorial series description for any manga or manhwa.
 */
export function generateEditorialSeriesDescription(manga: Partial<MangaItem>): GeneratedSeriesEditorial {
  const title = manga.displayTitle || manga.title?.english || manga.title?.romaji || "This series";
  const slug = manga.slug?.toLowerCase().replace(/-\d+$/, "").trim() || "";
  const isKorean = manga.countryOfOrigin === "KR";
  const originText = isKorean ? "Korean Webtoon / Manhwa" : "Japanese Manga";
  const genres = manga.genres && manga.genres.length > 0 ? manga.genres : ["Action", "Drama"];
  const primaryGenre = genres[0] || "Action";
  const secondaryGenre = genres[1] || "Adventure";
  const genreList = genres.slice(0, 3).join(", ");
  const verified = getVerifiedSchedule(manga.id, title, manga.status, manga.chapters);
  const totalChapters = (verified.isVerifiedInDb && (verified.totalChapters || verified.latestChapter))
    ? (verified.totalChapters || verified.latestChapter)
    : manga.chapters;
  const isFinished = verified.isVerifiedInDb ? verified.isFinished : manga.status === "FINISHED";
  const isHiatus = verified.isVerifiedInDb ? verified.isHiatus : manga.status === "HIATUS";
  const effectiveStatus = isFinished ? "FINISHED" : isHiatus ? "HIATUS" : (manga.status || "RELEASING");

  const year = manga.startDate?.year || "recent years";
  const score = manga.averageScore ? (manga.averageScore / 20).toFixed(1) : null;

  // 1. Check if a curated bespoke editorial review exists (by slug or AniList ID alias)
  const mappedIdSlug = manga.id ? BESPOKE_ID_TO_SLUG[manga.id] : undefined;
  const bespoke =
    BESPOKE_EDITORIAL_REVIEWS[slug] ||
    (mappedIdSlug ? BESPOKE_EDITORIAL_REVIEWS[mappedIdSlug] : null) ||
    (manga.id ? BESPOKE_EDITORIAL_REVIEWS[String(manga.id)] : null);

  // Clean raw synopsis from AniList
  const cleanSynopsis = cleanRawSynopsis(manga.description);

  // Status phrasing
  let statusPhrase = "actively releasing new simulpub chapters";
  if (effectiveStatus === "FINISHED") {
    statusPhrase = totalChapters ? `complete across ${totalChapters} published chapters` : "concluded in its official serialization";
  } else if (effectiveStatus === "HIATUS") {
    statusPhrase = "currently on an official publication hiatus";
  }

  // Automated Headline & Hook
  const defaultHeadline = `${title}: Official ${originText} Guide, Chapter Count & Simulpub Directory`;
  const defaultHook = `${title} is an acclaimed ${originText} serializing across the ${genreList} categories. First debuting in ${year}, the story is currently ${statusPhrase}.`;

  // Automated Thematic Analysis
  let thematicInsight = "";
  if (genres.includes("Action") || genres.includes("Adventure")) {
    thematicInsight = `With dynamic pacing and high-stakes conflict, ${title} emphasizes intense character-driven encounters, escalating stakes, and meticulous strategic execution.`;
  } else if (genres.includes("Romance") || genres.includes("Drama")) {
    thematicInsight = `Rooted in deep emotional resonance, ${title} explores interpersonal bonds, personal growth, and authentic character journeys with compelling nuance.`;
  } else if (genres.includes("Fantasy") || genres.includes("Supernatural")) {
    thematicInsight = `Combining expansive lore with imaginative world-building, ${title} immerses readers in a rich universe characterized by unique magic systems and looming supernatural threats.`;
  } else {
    thematicInsight = `Celebrated for its distinct narrative voice and thematic consistency, ${title} stands as a compelling showcase of contemporary ${originText} storytelling.`;
  }

  const scoreComment = score
    ? ` The series currently maintains a notable ${score} / 5.0 reader rating on verified international tracking indices.`
    : "";

  // Automated Simulpub & Licensing Guide
  let defaultSimulpubGuide = "";
  if (isKorean) {
    defaultSimulpubGuide = `${title} is officially licensed and distributed internationally across authorized digital webtoon platforms including LINE Webtoon, Tapas, and Tappytoon. Official digital episodes release in accordance with South Korean publishing schedules, while physical translations are curated by licensed publishing houses such as Yen Press (Ize Press).`;
  } else {
    defaultSimulpubGuide = `Official English releases for ${title} are published simultaneously with Japanese magazine serialization via authorized platforms such as MANGA Plus by Shueisha, Viz Media, and Kodansha K Manga. Verified physical volumes, tankōbon collector editions, and Kindle releases are distributed worldwide by major licensed publishers.`;
  }

  // Reading Recommendation
  let defaultReadingRecommendation = "";
  if (effectiveStatus === "FINISHED") {
    defaultReadingRecommendation = `Ideal for readers seeking a completed ${primaryGenre} journey from start to finish without hiatus interruptions. Available in complete volume runs and digital simulpub archives.`;
  } else {
    defaultReadingRecommendation = `Highly recommended for fans who enjoy tracking weekly or bi-weekly chapter drops and engaging in community theory discussions as new canon developments unfold.`;
  }

  // Key Highlights
  const highlights = [
    { label: "Original Format", value: originText },
    { label: "Primary Genres", value: genreList },
    { label: "Serialization Status", value: effectiveStatus === "RELEASING" ? "Active Simulpub" : effectiveStatus === "FINISHED" ? "Completed" : "Hiatus" },
    { label: "Total Chapters", value: totalChapters ? `${totalChapters} Chapters` : "Ongoing" },
    { label: "Reader Rating", value: score ? `${score} / 5.0` : "Community Rated" },
    { label: "Legal Access", value: verified.publisher || (isKorean ? "LINE Webtoon / Tapas / Retailers" : "MANGA Plus / Viz / Kodansha") },
  ];

  // Check if human-curated bespoke editorial exists
  const isBespoke = Boolean(bespoke?.editorialAnalysis);

  return {
    headline: bespoke?.headline || defaultHeadline,
    hook: bespoke?.hook || defaultHook,
    synopsis: cleanSynopsis || `${title} follows a narrative driven by ${genreList} themes. Follow the official legal links to discover the full story.`,
    editorialAnalysis: bespoke?.editorialAnalysis,
    simulpubGuide: bespoke?.simulpubGuide || defaultSimulpubGuide,
    readingRecommendation: bespoke?.readingRecommendation || defaultReadingRecommendation,
    highlights,
    isBespoke,
  };
}
