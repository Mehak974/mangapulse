import { CRAWLED_EDITORIAL_PART_1 } from "./crawledEditorialPart1";
import { CRAWLED_EDITORIAL_PART_2 } from "./crawledEditorialPart2";

export interface SeriesArcRange {
  name: string;
  chapters: string;
  note: string;
}

export interface SeriesRecommendationLink {
  title: string;
  slug: string;
}

export interface CuratedSeriesEntry {
  slug: string;
  displayTitle: string;
  anilistIds: number[];
  authorName: string;
  creators: string;
  publication: string;
  headline: string;
  premise: string; // Concise, spoiler-free original description (~65–95 words)
  editorialTake: string; // Honest editorial critique + Read it if / Skip it if
  personalNote: string; // First-hand author commentary
  arcs: SeriesArcRange[];
  startHere: string; // Where to begin + anime ending cutoff
  statusHistory: string; // Verified Dec 2026 serialization & hiatus status
  simulpubGuide: string;
  ifYouLike: SeriesRecommendationLink[];
  metaDescription: string; // Unique <= 155 chars
  shortBlurb: string; // 1-line social/card blurb
  tier: 1 | 2 | 3;
}

const DEFAULT_AUTHOR = "Mehak Iqbal";

export const CURATED_SERIES_LIST: CuratedSeriesEntry[] = [
  // =========================================================================
  // TIER 1: ONGOING / HIGH-INTEREST SERIALIZATIONS
  // =========================================================================
  {
    slug: "one-piece",
    displayTitle: "One Piece",
    anilistIds: [30013],
    authorName: DEFAULT_AUTHOR,
    creators: "Eiichiro Oda",
    publication: "Weekly Shonen Jump",
    headline: "One Piece: Worldbuilding Payoffs, Arc Map & Legal Simulpub Guide",
    premise:
      "Monkey D. Luffy sets sail with a rubber body from eating a Devil Fruit, aiming to gather a loyal crew and claim the legendary One Piece. Each island introduces self-contained rulers and conflicts while slowly uncovering what happened during the erased Void Century.",
    editorialTake:
      "One Piece survives its massive length because Oda plants payoffs years ahead—throwaway jokes from early volumes become major lore turns later. The trade-off is sprawling arcs where individual fights stretch across months and dense paneling demands slower reading. Read it if you want emotional payoffs earned over decades; skip it if you need brisk pacing.",
    personalNote:
      "Reviewed by Mehak Iqbal: Water 7 and Enies Lobby (Chapters 322–441) is where One Piece stopped being a fun pirate adventure and became unforgettable—nothing beats rereading Sabaody onward once Egghead revelations hit.",
    arcs: [
      { name: "East Blue Saga", chapters: "Ch. 1–100", note: "Original five Straw Hats assemble before entering the Grand Line." },
      { name: "Alabasta & Skypiea Sagas", chapters: "Ch. 101–302", note: "First Warlord conflict and sky-island Void Century clues." },
      { name: "Water 7 & Summit War", chapters: "Ch. 303–597", note: "CP9 rescue mission, Sabaody split, and Marineford climax." },
      { name: "Four Emperors (Wano)", chapters: "Ch. 654–1057", note: "Long alliance campaign culminating in the Raid on Onigashima." },
      { name: "Final Saga (Egghead & Elbaph)", chapters: "Ch. 1058–Ongoing", note: "Vegapunk's broadcast and the Straw Hats' arrival in Elbaph." },
    ],
    startHere:
      "Start at Chapter 1—the East Blue chapters move far faster than their reputation suggests. Anime viewers caught up through Egghead can jump straight into the current Final Saga chapters.",
    statusHistory:
      "Ongoing in Weekly Shonen Jump since 1997 with over 1,200 chapters. Oda follows an approximate 3-weeks-on, 1-week-off health cadence plus magazine holiday breaks.",
    simulpubGuide:
      "New chapters drop Sundays at 15:00 UTC free on MANGA Plus by Shueisha and Viz Media. Box Sets 1–5 cover through Volume 111 (Wano to Egghead).",
    ifYouLike: [
      { title: "One Piece Final Saga Reading Guide", slug: "/guides/one-piece-final-saga-reading-guide" },
      { title: "Hunter x Hunter", slug: "/manga/hunter-x-hunter-30026" },
      { title: "Kingdom", slug: "/manga/kingdom-46765" },
    ],
    metaDescription: "One Piece manga guide: spoiler-free premise, arc map, where to start, chapter countdown and where to read legally.",
    shortBlurb: "A rubber-bodied teen sails for the treasure that started the age of pirates, in a story built over decades.",
    tier: 1,
  },
  {
    slug: "kagurabachi",
    displayTitle: "Kagurabachi",
    anilistIds: [169355],
    authorName: DEFAULT_AUTHOR,
    creators: "Takeru Hokazono",
    publication: "Weekly Shonen Jump",
    headline: "Kagurabachi: Swordsmith Vengeance, Storyboard Panelling & Arc Guide",
    premise:
      "Chihiro Rokuhira's father forged seven enchanted katana whose power made him a target. After Kunishige is murdered and six blades are stolen by sorcerers, Chihiro takes the seventh blade, Enten, to hunt down every group holding his father's legacy.",
    editorialTake:
      "Revenge setups are common in shonen, so Kagurabachi separates itself visually. Hokazono composes fights with heavy ink blacks, sharp diagonals, and film-like cuts that give silent standoffs real dread. The early beat sheet is familiar and Chihiro stays intentionally cold, so visual style carries the opening arcs. Read it for lethal sword choreography; skip it for ensemble banter.",
    personalNote:
      "Reviewed by Mehak Iqbal: The Sojo climax (Chapter 17–18) silences every early meme—Hokazono's staging of Enten vs. Cloud Gouger is some of Weekly Shonen Jump's cleanest sword action.",
    arcs: [
      { name: "Vs. Sojo Arc", chapters: "Ch. 1–18", note: "Chihiro clashes with Cloud Gouger holder Kyora Sojo." },
      { name: "Rakuzaichi Arc", chapters: "Ch. 19–44", note: "Underground auction battle over the Shinuchi enchanted blade." },
      { name: "Sword Bearer Assassination Arc", chapters: "Ch. 45–60", note: "Hishaku strikes against the surviving enchanted blade bearers." },
      { name: "Kyoto & Kamunabi HQ Arcs", chapters: "Ch. 61–Ongoing", note: "Escalating Kamunabi defense and full Hishaku confrontation." },
    ],
    startHere:
      "Start at Chapter 1. The CygamesPictures / Cypic TV anime adaptation is officially scheduled for April 2027, making now the ideal window to read ahead.",
    statusHistory:
      "Ongoing weekly in Weekly Shonen Jump since September 2023 with zero extended hiatuses beyond standard magazine holidays.",
    simulpubGuide:
      "Simulpub chapters release every Sunday at 15:00 UTC free on MANGA Plus and Viz Media's Shonen Jump app.",
    ifYouLike: [
      { title: "Jump Festa 2027 Schedule & Stage Lineup", slug: "/guides/jump-festa-2027-schedule-stream-times" },
      { title: "Sakamoto Days", slug: "/manga/sakamoto-days-125828" },
      { title: "Chainsaw Man", slug: "/manga/chainsaw-man-105778" },
    ],
    metaDescription: "Kagurabachi manga guide: premise, our review, arc map, April 2027 anime status and official reading links.",
    shortBlurb: "A swordsmith's son hunts the thieves who took his father's enchanted blades in a cold, cinematic revenge story.",
    tier: 1,
  },
  {
    slug: "dandadan",
    displayTitle: "Dandadan",
    anilistIds: [132029],
    authorName: DEFAULT_AUTHOR,
    creators: "Yukinobu Tatsu",
    publication: "Shonen Jump+",
    headline: "Dandadan: Yokai Chaos, Kinetic Double-Spreads & Reading Roadmap",
    premise:
      "High schoolers Momo Ayase and Ken 'Okarun' Takakura make a bet over whether ghosts or aliens are real. Investigating haunted tunnels and UFO spots proves both exist—leaving Momo with psychic powers, Okarun cursed by Turbo Granny, and both fighting weekly occult chaos.",
    editorialTake:
      "Tatsu's artwork hits immediately: frantic motion lines, two-page monster spreads, and creature designs that feel grotesque yet weirdly endearing. Chapters swerve from slapstick to horror to sincere teenage romance without collapsing, though a few early crude gags may turn off sensitive readers. Read it if you love fast, unpredictable action-comedy.",
    personalNote:
      "Reviewed by Mehak Iqbal: The Acrobatic Silky flashback early on proved Dandadan has real heart beneath the alien absurdity, and Space Globalists cements it as Jump+'s visual powerhouse.",
    arcs: [
      { name: "Turbo Granny & Acro-Silky", chapters: "Ch. 1–17", note: "Momo and Okarun gain powers and gain allies." },
      { name: "Cursed House & Evil Eye", chapters: "Ch. 28–62", note: "Jiji joins the group during a subterranean yokai crisis." },
      { name: "Kaiju & Space Globalists", chapters: "Ch. 63–120", note: "All-out alien invasion testing the whole occult club." },
      { name: "Danmara & Later Sagas", chapters: "Ch. 121–Ongoing", note: "Cursed trunk adventure and expanding Saint-Germain threats." },
    ],
    startHere:
      "Anime Season 1 covers up through Chapters 33–34; pick up at Chapter 33 or 35 after Season 1, or start from Chapter 1 for Tatsu's detailed double-page spreads.",
    statusHistory:
      "Ongoing weekly on Shonen Jump+ since 2021, maintaining one of the most consistent schedules in modern manga while Season 3 anime is set for 2027.",
    simulpubGuide:
      "New chapters publish every Monday at 15:00 UTC free on MANGA Plus and Viz Media, with physical volumes released by Viz.",
    ifYouLike: [
      { title: "Dandadan Full Arc & Simulpub Guide", slug: "/guides/dandadan-manga-guide-and-simulpub-timing" },
      { title: "Chainsaw Man", slug: "/manga/chainsaw-man-105778" },
      { title: "Kaiju No. 8", slug: "/manga/kaiju-no-8-120760" },
    ],
    metaDescription: "Dandadan manga guide: premise, review, arc map, where the anime ends and where to read free legally.",
    shortBlurb: "A ghost believer and an alien believer set out to prove each other wrong, and both turn out to be right.",
    tier: 1,
  },
  {
    slug: "spy-x-family",
    displayTitle: "Spy x Family",
    anilistIds: [108556],
    authorName: DEFAULT_AUTHOR,
    creators: "Tatsuya Endo",
    publication: "Shonen Jump+",
    headline: "Spy x Family: Cold War Comedy, Arc Map & Where to Start After Season 3",
    premise:
      "Master spy Twilight needs a fake family to infiltrate an elite Ostania academy. He adopts telepath Anya and marries quiet clerk Yor, unaware she is deadly assassin Thorn Princess—leaving only six-year-old Anya aware of everyone's real identities.",
    editorialTake:
      "The humor thrives on dramatic irony: every near-miss dinner conversation lands because Anya silently juggles both parents' secrets. Endo builds chapters like crisp comedy sketches, though longer serialized momentum takes a backseat to slice-of-life detours. Read it for warm found-family comedy; skip it if you want relentless plot urgency.",
    personalNote:
      "Reviewed by Mehak Iqbal: The Cruise Adventure arc (Chapters 44–56) gives Yor her finest showcase, while Season 3's Mole Hunt raises the espionage stakes sharply.",
    arcs: [
      { name: "Eden Admission & Stella Stars", chapters: "Ch. 1–29", note: "Operation Strix setup, Damian rivalry, and Bond joins." },
      { name: "Cruise Adventure Arc", chapters: "Ch. 44–56", note: "Yor guards a mob family aboard a luxury liner." },
      { name: "Bus Hijacking & Mole Hunt", chapters: "Ch. 69–87", note: "High-tension school crisis and counter-intelligence clash." },
      { name: "Post-Season 3 Chapters", chapters: "Ch. 88–Ongoing", note: "Loid, Yor, and Eden secrets deepen after Chapter 87." },
    ],
    startHere:
      "Season 3 ends around Chapter 87; continue at Chapter 88 to read directly past the anime.",
    statusHistory:
      "Ongoing bi-weekly on Shonen Jump+ since 2019 (releasing every other Sunday), with Season 4 anime and a second feature film announced for 2027.",
    simulpubGuide:
      "Read latest chapters bi-weekly free on MANGA Plus and Viz Shonen Jump, with print editions published by Viz Media.",
    ifYouLike: [
      { title: "Spy x Family Complete Arc & Canon Guide", slug: "/guides/spy-x-family-complete-arc-roadmap-and-canon-timeline" },
      { title: "Sakamoto Days", slug: "/manga/sakamoto-days-125828" },
      { title: "The Apothecary Diaries", slug: "/manga/the-apothecary-diaries-98529" },
    ],
    metaDescription: "Spy x Family manga guide: premise, review, Season 3 cutoff (Chapter 88), countdown and legal reading links.",
    shortBlurb: "A spy, an assassin and a mind-reading child pose as a family while each hides a secret from the others.",
    tier: 1,
  },
  {
    slug: "akane-banashi",
    displayTitle: "Akane-banashi",
    anilistIds: [144866],
    authorName: DEFAULT_AUTHOR,
    creators: "Yuki Suenaga (story), Takamasa Moue (art)",
    publication: "Weekly Shonen Jump",
    headline: "Akane-banashi: Rakugo Rivalry, Season 2 Cutoff & Arc Guide",
    premise:
      "After her father is controversially expelled during his rakugo promotion test, Akane Osaki vows to master the traditional one-person Japanese comic storytelling art herself and earn the highest rank in his place.",
    editorialTake:
      "Making a single seated performer feel as electrifying as a sword duel is Akane-banashi's signature trick. Moue draws eye contact, breath control, and voice shifts like battle choreography, and Suenaga explains guild rules without bogging readers down. Read it if you love tournament-style craft rivalries; skip it if you need physical action.",
    personalNote:
      "Reviewed by Mehak Iqbal: Watching Akane perform 'Jugemu' and later compete in the Karaku Cup hooked me immediately—the series earns every standing ovation.",
    arcs: [
      { name: "Arakawa School & Karaku Cup", chapters: "Ch. 1–30", note: "Akane trains under Shiguma and wins her first tournament." },
      { name: "Zenza Apprentice Training", chapters: "Ch. 31–65", note: "High school graduation and grueling backstage apprentice duties." },
      { name: "Rengokai & Futatsume Trials", chapters: "Ch. 66–Ongoing", note: "Senior guild politics and Akane's push toward promotion." },
    ],
    startHere:
      "Season 1 covered roughly the first 30 chapters. Continue at Chapter 30 or 31 (Volume 4) ahead of Season 2's January 9, 2027 premiere.",
    statusHistory:
      "Ongoing weekly in Weekly Shonen Jump since February 2022 with steady publication and Season 2 anime premiering Winter 2027.",
    simulpubGuide:
      "Weekly English chapters drop Sundays at 15:00 UTC free on MANGA Plus and Viz Media.",
    ifYouLike: [
      { title: "Winter 2027 Anime & Manga Start Guide", slug: "/guides/winter-2027-anime-release-dates-read-manga" },
      { title: "Blue Lock", slug: "/manga/blue-lock-106130" },
      { title: "The Apothecary Diaries", slug: "/manga/the-apothecary-diaries-98529" },
    ],
    metaDescription: "Akane-banashi manga guide: rakugo premise, Season 2 start point (Ch. 30–31), arc map and official reading links.",
    shortBlurb: "A young woman sets out to become a professional rakugo storyteller after her father's career was cut short.",
    tier: 1,
  },
  {
    slug: "blue-lock",
    displayTitle: "Blue Lock",
    anilistIds: [106130],
    authorName: DEFAULT_AUTHOR,
    creators: "Muneyuki Kaneshiro (story), Yusuke Nomura (art)",
    publication: "Weekly Shonen Magazine",
    headline: "Blue Lock: Psychological Football Survival, Neo Egoist Arc & Start Guide",
    premise:
      "After Japan falls short at the World Cup, the football union locks 300 teenage forwards inside the Blue Lock facility to forge one ego-driven striker—while Yoichi Isagi learns to put his own goal above polite teamwork.",
    editorialTake:
      "This is sports manga staged like a battle royale. Goals unfold through spatial reading, timing, and mental traps with Nomura's explosive close-ups giving every kick lethal weight. When ego monologues repeat across matches, pacing slows, and fan favorites get eliminated quickly. Read it for fierce competitive psychology; skip it for cozy team camaraderie.",
    personalNote:
      "Reviewed by Mehak Iqbal: No football background is required—the U-20 vs. Blue Lock Eleven match is pure adrenaline, and the Neo Egoist League bidding rankings keep every chapter tense.",
    arcs: [
      { name: "First & Second Selections", chapters: "Ch. 1–93", note: "Elimination building matches and 3v3/4v4 player steals." },
      { name: "U-20 Match Arc", chapters: "Ch. 112–149", note: "Blue Lock Eleven fights Japan's official U-20 squad." },
      { name: "Neo Egoist League", chapters: "Ch. 150–295", note: "European pro club mentors and live salary bidding rankings." },
      { name: "U-20 World Cup Saga", chapters: "Ch. 296–Ongoing", note: "International tournament kicks off (covered in English Vol. 37)." },
    ],
    startHere:
      "Anime Season 2 ends at Chapter 149 after the U-20 match; start reading at Chapter 150 (Volume 18) for the Neo Egoist League.",
    statusHistory:
      "Ongoing weekly in Kodansha's Weekly Shonen Magazine since 2018. English digital releases lead print (Vol. 37 print launches Dec 15, 2026).",
    simulpubGuide:
      "Read new chapters weekly on Kodansha's K Manga app, with print and digital volumes published by Kodansha USA.",
    ifYouLike: [
      { title: "Blue Lock Neo Egoist League Guide", slug: "/guides/blue-lock-neo-egoist-league-and-bidding-guide" },
      { title: "Crunchyroll Manga & Dec 2026 Print Drops", slug: "/guides/crunchyroll-manga-december-2026-expansion-print-releases" },
      { title: "Akane-banashi", slug: "/manga/akane-banashi-144866" },
    ],
    metaDescription: "Blue Lock manga guide: premise, review, Season 2 cutoff (Chapter 150), arc map and official K Manga links.",
    shortBlurb: "Three hundred young strikers compete to become the ego-driven forward who can win Japan a World Cup.",
    tier: 1,
  },
  {
    slug: "kingdom",
    displayTitle: "Kingdom",
    anilistIds: [46765],
    authorName: DEFAULT_AUTHOR,
    creators: "Yasuhisa Hara",
    publication: "Weekly Young Jump",
    headline: "Kingdom: Warring States Tactics, Huge Army Campaigns & Arc Map",
    premise:
      "In China's Warring States period, war-orphaned slave Xin dreams of becoming a 'great general under heaven,' crossing paths with young Qin ruler Ying Zheng, who intends to conquer and unify all seven rival kingdoms.",
    editorialTake:
      "Kingdom treats warfare through morale, terrain, supply lines, and bluffing rather than simple power scaling. Hara renders clashes between tens of thousands of soldiers with remarkable clarity, and character growth spans years of campaigns. Early artwork is rough and single wars run dozens of chapters. Read it for grand military strategy.",
    personalNote:
      "Reviewed by Mehak Iqbal: Surviving the rough first volume pays off massively—the Coalition Invasion arc (Chapters 257–356) delivers the greatest siege tension in historical manga.",
    arcs: [
      { name: "Throne Reclamation & First Campaign", chapters: "Ch. 1–73", note: "Xin aids Zheng's coup and joins his first battlefield." },
      { name: "Bayou & Sanyou Campaigns", chapters: "Ch. 108–242", note: "Ouki's legacy and Qin's rise against Wei." },
      { name: "Coalition Invasion Arc", chapters: "Ch. 257–356", note: "Six kingdoms unite to wipe Qin off the map." },
      { name: "Western Zhao Invasion & Beyond", chapters: "Ch. 495–Ongoing", note: "Multi-army war for Gyou and late unification battles." },
    ],
    startHere:
      "Season 5 ends around Chapter 489 (Kokuyou Hills); start at Chapter 490 after Season 5, or Chapter 1 to experience early campaigns without CGI anime cuts.",
    statusHistory:
      "Ongoing weekly in Shueisha's Weekly Young Jump since 2006, surpassing 800 chapters with regular short magazine breaks.",
    simulpubGuide:
      "Follow official Japanese serialization in Weekly Young Jump and monitor licensed English publisher listings via Viz Media.",
    ifYouLike: [
      { title: "Vinland Saga", slug: "/manga/vinland-saga-30642" },
      { title: "One Piece", slug: "/manga/one-piece-30013" },
      { title: "Berserk", slug: "/manga/berserk-30002" },
    ],
    metaDescription: "Kingdom manga guide: premise, our review, Season 5 cutoff (Chapter 490), arc map and reading resources.",
    shortBlurb: "An orphan dreams of becoming a great general as the young king of Qin sets out to unify China.",
    tier: 1,
  },
  {
    slug: "shangri-la-frontier",
    displayTitle: "Shangri-La Frontier",
    anilistIds: [122063],
    authorName: DEFAULT_AUTHOR,
    creators: "Katarina (story), Ryosuke Fuji (art)",
    publication: "Weekly Shonen Magazine",
    headline: "Shangri-La Frontier: Kusoge Exploits, Season 3 Cutoff & Boss Raid Map",
    premise:
      "Rakuro Hizutome obsesses over glitch-ridden 'trash games'—until he logs into ultra-polished VRMMORPG Shangri-La Frontier as bird-masked Sunraku, turning years of bug-hunting instincts into outrageous advantages against raid bosses.",
    editorialTake:
      "Shangri-La Frontier plays like pure gamer-brain joy: weapon builds, frame-perfect dodges, hidden boss conditions, and party banter. Fuji sells massive boss scale cleanly even if character drama stays light compared to hardcore fantasy epics. Read it if you love RPG mechanics getting broken open.",
    personalNote:
      "Reviewed by Mehak Iqbal: The Wethermon fight sold the whole premise—rarely does an action manga respect game design quirks as thoroughly as Sunraku's parry setups.",
    arcs: [
      { name: "Rabbits & Wethermon Raid", chapters: "Ch. 1–46", note: "Sunraku unlocks Rabituza and faces a Unique Monster." },
      { name: "Ctarnidd of the Abyss", chapters: "Ch. 70–126", note: "Underwater city exploration and inversion boss mechanics." },
      { name: "Galaxia Heroes: Chaos (GGC)", chapters: "Ch. 127–210+", note: "Pro-gaming tournament arc beginning where Anime Season 2 stops." },
    ],
    startHere:
      "Anime Season 2 ends at Chapter 126; jump directly to Chapter 127 (Volume 14) ahead of Season 3's January 10, 2027 premiere.",
    statusHistory:
      "Ongoing weekly in Kodansha's Weekly Shonen Magazine since 2020 with 28+ Japanese volumes and Season 3 launching in Winter 2027.",
    simulpubGuide:
      "Read official English chapters including Chapter 127+ on K Manga, with print and digital volumes from Kodansha USA.",
    ifYouLike: [
      { title: "Winter 2027 Anime Watchlist & Manga Guide", slug: "/guides/winter-2027-anime-release-dates-read-manga" },
      { title: "Solo Leveling", slug: "/manga/solo-leveling-105398" },
      { title: "Omniscient Reader", slug: "/manga/omniscient-reader-119257" },
    ],
    metaDescription: "Shangri-La Frontier manga guide: premise, review, Season 3 cutoff (Chapter 127), arc map and K Manga links.",
    shortBlurb: "A collector of terrible games tries a huge VR RPG and cracks it open with bad-game instincts.",
    tier: 1,
  },
  {
    slug: "omniscient-reader",
    displayTitle: "Omniscient Reader",
    anilistIds: [119257],
    authorName: DEFAULT_AUTHOR,
    creators: "singNsong (original novel), Sleepy-C / REDICE Studio (art)",
    publication: "LINE Webtoon",
    headline: "Omniscient Reader's Viewpoint: Webtoon Arcs, Novel Setup & Read Guide",
    premise:
      "Office worker Kim Dokja was the sole person to finish a 3,149-chapter web novel—until the story abruptly becomes reality on his subway commute, forcing survivors into lethal scenarios sponsored by watching cosmic constellations.",
    editorialTake:
      "The meta-premise sparks immediately: what happens when the only person who memorized the plot starts bending outcomes away from the protagonist Yoo Joonghyuk's original script? REDICE's vertical-scroll paneling shines across tactical traps and myth-powered duels. Read it for clever rule-bending survival; skip it if grim apocalypse stakes feel heavy.",
    personalNote:
      "Reviewed by Mehak Iqbal: Dokja's dynamic with both Yoo Joonghyuk and the watching constellations deepens dramatically once the Disaster of Questions and Demon King arcs hit.",
    arcs: [
      { name: "Subway & Chungmuro Station", chapters: "Ep. 1–42", note: "First deadly scenarios and Dokja exploits his novel knowledge." },
      { name: "Peace Land & Dark Castle", chapters: "Ep. 105–185", note: "Constellation sponsors escalate and Demon Realm trials begin." },
      { name: "Demon King Selection & Gigantomachia", chapters: "Ep. 186–Ongoing", note: "Dokja claims a Fable rank among mythical Nebulae." },
    ],
    startHere:
      "Start at Episode 1 on WEBTOON (no prior novel reading needed; an anime adaptation has also been officially announced).",
    statusHistory:
      "Ongoing weekly in English on LINE Webtoon alongside Naver Webtoon serialization in South Korea, adapted from singNsong's completed novel.",
    simulpubGuide:
      "Official vertical-scroll episodes release weekly on LINE Webtoon, with collected English print volumes published by Ize Press (Yen Press).",
    ifYouLike: [
      { title: "Omniscient Reader Webtoon vs. Webnovel Guide", slug: "/guides/omniscient-readers-viewpoint-webtoon-vs-webnovel-guide" },
      { title: "Solo Leveling", slug: "/manga/solo-leveling-105398" },
      { title: "Tower of God", slug: "/manga/tower-of-god-85143" },
    ],
    metaDescription: "Omniscient Reader manhwa guide: premise, review, scenario arc map and official WEBTOON reading links.",
    shortBlurb: "The only reader to finish a web novel watches it come true, and uses what he knows to survive.",
    tier: 1,
  },
  {
    slug: "eleceed",
    displayTitle: "Eleceed",
    anilistIds: [106929],
    authorName: DEFAULT_AUTHOR,
    creators: "Jeho Son (story), ZHENA (art)",
    publication: "LINE Webtoon",
    headline: "Eleceed: Superhuman Speed, Cat Mentor Comedy & Webtoon Guide",
    premise:
      "Kind-hearted teenager Jiwoo Seo hides his superhuman speed while rescuing stray cats—until one plump orange tabby turns out to be legendary awakened fugitive Kayden, who agrees to become Jiwoo's secret combat mentor.",
    editorialTake:
      "Training arcs and academy duels follow classic shonen rhythms, yet Eleceed never feels cynical because Jiwoo's empathy drives the story alongside Kayden's razor-tongued pride. ZHENA's expressive art makes lightning dashes and comedy faces equally readable. Read it if you want a warm, upbeat battle manhwa; skip it if you want gritty realism.",
    personalNote:
      "Reviewed by Mehak Iqbal: Kayden, Kartein, and Pluton hanging around Jiwoo's living room turns every quiet chapter between major World Awakened Academy battles into pure comfort.",
    arcs: [
      { name: "Kayden & Korean Academy", chapters: "Ep. 1–90", note: "Jiwoo learns lightning force control and joins awakened training." },
      { name: "World Awakened Academy", chapters: "Ep. 135–195", note: "International prodigies challenge Korea's rookies." },
      { name: "Frame & Top 10 Clashes", chapters: "Ep. 196–Ongoing", note: "Global awakened organizations target Kayden and Jiwoo." },
    ],
    startHere:
      "Start at Episode 1 on LINE Webtoon; early episodes settle quickly into its signature blend of banter and speed battles.",
    statusHistory:
      "Ongoing weekly on LINE Webtoon and Naver Webtoon since 2018 with over 300 episodes and minimal breaks.",
    simulpubGuide:
      "Read official English episodes weekly free on LINE Webtoon (with Fast Pass for newest chapters).",
    ifYouLike: [
      { title: "Where to Read Korean Manhwa Legally", slug: "/guides/where-to-legally-read-korean-manhwa-guide" },
      { title: "Solo Leveling", slug: "/manga/solo-leveling-105398" },
      { title: "My Hero Academia", slug: "/manga/my-hero-academia-85486" },
    ],
    metaDescription: "Eleceed manhwa guide: premise, our review, arc map and where to read weekly chapters legally on WEBTOON.",
    shortBlurb: "A kind, fast teenager and a secretly powerful cat team up in a warm action series.",
    tier: 1,
  },
  {
    slug: "lookism",
    displayTitle: "Lookism",
    anilistIds: [86848, 86377],
    authorName: DEFAULT_AUTHOR,
    creators: "Park Tae-jun",
    publication: "LINE Webtoon",
    headline: "Lookism: Double-Body Drama, Four Crews Saga & Reading Guide",
    premise:
      "Relentlessly bullied teenager Daniel Park wakes up inside a tall, athletic second body while his original body sleeps, forcing him to navigate social privilege by day and poverty by night—before uncovering Seoul's underground fighting crews.",
    editorialTake:
      "Lookism evolves dramatically from sharp social commentary about beauty standards into an enormous gang-war martial arts saga. Early episodes hit harder emotionally, while later crew battles rely on escalating boss matchups and intricate backstories. Content note: includes bullying and brutal violence.",
    personalNote:
      "Reviewed by Mehak Iqbal: Around Episode 200+, Lookism essentially transforms into a martial arts universe—Hostel and Big Deal flashbacks stand out as the emotional highlights.",
    arcs: [
      { name: "High School Double Life", chapters: "Ep. 1–150", note: "Daniel juggles J High friendships, streaming, and stigma." },
      { name: "God Dog & Hostel Saga", chapters: "Ep. 190–285", note: "Seoul's Four Major Crews take center stage." },
      { name: "Workers & First Generation Kings", chapters: "Ep. 286–Ongoing", note: "Corporate syndicates and Gen 0–1 legends clash." },
    ],
    startHere:
      "Start at Episode 1 on LINE Webtoon. The Netflix anime covered only the earliest chapters (~Ep. 1–27).",
    statusHistory:
      "Ongoing weekly in English on LINE Webtoon since 2014 (over 500+ episodes) with rock-solid weekly consistency.",
    simulpubGuide:
      "Official English episodes publish weekly on LINE Webtoon with free back-catalog binge access.",
    ifYouLike: [
      { title: "Where to Read Korean Manhwa Legally", slug: "/guides/where-to-legally-read-korean-manhwa-guide" },
      { title: "Eleceed", slug: "/manga/eleceed-106929" },
      { title: "Sakamoto Days", slug: "/manga/sakamoto-days-125828" },
    ],
    metaDescription: "Lookism manhwa guide: premise, review, content warning, arc progression and where to read free on WEBTOON.",
    shortBlurb: "A bullied teen wakes up in a second, handsome body and starts living two lives.",
    tier: 1,
  },
  {
    slug: "the-apothecary-diaries",
    displayTitle: "The Apothecary Diaries",
    anilistIds: [98529],
    authorName: DEFAULT_AUTHOR,
    creators: "Natsu Hyūga (light novels), Itsuki Nanao & Nekokurage / Minoji Kurata (manga)",
    publication: "Monthly Big Gangan / Monthly Sunday Gene-X",
    headline: "The Apothecary Diaries: Palace Poison Mysteries, Two Manga Versions & Start Guide",
    premise:
      "Trained in herbs and poisons in the pleasure district, sharp-tongued apothecary Maomao is kidnapped and sold into the emperor's rear palace. Trying to lay low fails when she solves a royal poison mystery and catches official Jinshi's attention.",
    editorialTake:
      "Maomao's obsession with pharmacology over court romance gives every mystery genuine deductive bite. Cases unfold gradually into deeper palace succession conspiracies while her dynamic with Jinshi simmers slowly. Note that two official manga adaptations run side by side—Nekokurage's Big Gangan version closely mirrors the anime's polish.",
    personalNote:
      "Reviewed by Mehak Iqbal: Maomao testing poison on her own arm never gets old, and connecting seemingly minor early palace anecdotes into one royal conspiracy is deeply satisfying.",
    arcs: [
      { name: "Rear Palace Cases", chapters: "Ch. 1–21", note: "Cursed concubines, food tasters, and Jinshi's early tests." },
      { name: "Outer Court & Hunt Conspiracies", chapters: "Ch. 22–65", note: "Shi clan secrets, caravan plots, and Maomao's lineage." },
      { name: "Later Imperial Investigations", chapters: "Ch. 66–Ongoing", note: "Regional crises and shifting court factions." },
    ],
    startHere:
      "Anime Season 1 ends around Chapter 39–40 in Nekokurage's Square Enix manga; start at Chapter 40 after Season 1, or Chapter 1 to compare both adaptations.",
    statusHistory:
      "Both monthly manga adaptations serialize in Japan (Monthly Big Gangan releases around the 25th; Sunday Gene-X runs concurrently).",
    simulpubGuide:
      "Read licensed English chapters on Manga UP! (Square Enix) and print/digital volumes from Square Enix Manga & Viz Media.",
    ifYouLike: [
      { title: "Spy x Family", slug: "/manga/spy-x-family-108556" },
      { title: "Frieren", slug: "/manga/frieren-118586" },
      { title: "Monster", slug: "/manga/monster-30001" },
    ],
    metaDescription: "The Apothecary Diaries manga guide: premise, two manga versions explained, Season 1 cutoff and legal links.",
    shortBlurb: "An apothecary's daughter in the imperial rear palace can't resist solving a poisoning mystery.",
    tier: 1,
  },
  {
    slug: "boruto-two-blue-vortex",
    displayTitle: "Boruto: Two Blue Vortex",
    anilistIds: [166442],
    authorName: DEFAULT_AUTHOR,
    creators: "Masashi Kishimoto (supervision), Mikio Ikemoto (story & art)",
    publication: "V Jump",
    headline: "Boruto: Two Blue Vortex: Time-Skip Battles, Monthly Release & Arc Guide",
    premise:
      "Three years after Omnipotence flipped the world's memories against him, Boruto Uzumaki returns to Konoha as a hunted rogue ninja to stop Code and the sentient Shinju Divine Trees alongside Kawaki and Sarada.",
    editorialTake:
      "Two Blue Vortex trims Part 1's slow buildup and drops straight into high-stakes battles with a noticeably sharper, darker tone. Ikemoto gives side characters cleaner moments, though newcomers will be lost without reading Naruto and Boruto: Naruto Next Generations first.",
    personalNote:
      "Reviewed by Mehak Iqbal: Chapter 1's cold return over Code instantly resets the tone—if Part 1 felt padded, Two Blue Vortex reads like pure monthly shonen escalation.",
    arcs: [
      { name: "Return to Konoha & Shinju Awakening", chapters: "Ch. 1–12", note: "Boruto's three-year return, Uzuhiko showcase, and Jura's emergence." },
      { name: "Sand Village & Shinju Hunts", chapters: "Ch. 13–Ongoing", note: "Shikamaru's secret alliance and clashes with Ryu and Matsuri." },
    ],
    startHere:
      "Finish Naruto (or Boruto: Naruto Next Generations through Chapter 80) before starting Two Blue Vortex at Chapter 1.",
    statusHistory:
      "Ongoing monthly in Shueisha's V Jump, dropping around the 20th of every month (15:00 UTC).",
    simulpubGuide:
      "New chapters drop monthly free on MANGA Plus by Shueisha and Viz Media, with print volumes published by Viz.",
    ifYouLike: [
      { title: "Jujutsu Kaisen", slug: "/manga/jujutsu-kaisen-101517" },
      { title: "Kagurabachi", slug: "/manga/kagurabachi-169355" },
      { title: "Legal Manga Simulpub Guide", slug: "/guides/official-manga-simulpub-guide-2026" },
    ],
    metaDescription: "Boruto: Two Blue Vortex manga guide: time-skip premise, our review, monthly V Jump schedule and legal links.",
    shortBlurb: "The post-time-skip sequel to Boruto, darker and tighter than the first series.",
    tier: 1,
  },
  {
    slug: "frieren",
    displayTitle: "Frieren: Beyond Journey's End",
    anilistIds: [118586],
    authorName: DEFAULT_AUTHOR,
    creators: "Kanehito Yamada (story), Tsukasa Abe (art)",
    publication: "Weekly Shonen Sunday",
    headline: "Frieren Manga Guide: Hiatus Status, Anime Cutoff (Ch. 61/81) & Arc Map",
    premise:
      "Long-lived elf mage Frieren defeated the Demon King alongside hero Himmel, barely noticing their ten-year journey. When Himmel dies of old age fifty years later, she sets out with apprentices Fern and Stark to truly understand human connections.",
    editorialTake:
      "Quiet, patient, and centered on memory rather than nonstop combat. Fights resolve briefly through spell theory and positioning, while Abe's art gives silence real emotional weight. The slow pace is deliberate—read it for reflective fantasy; skip it if you want weekly battle escalation.",
    personalNote:
      "Reviewed by Mehak Iqbal: El Dorado (Chapters 81–104) turns a melancholic travelogue into one of Weekly Shonen Sunday's finest villain studies through Macht.",
    arcs: [
      { name: "Aureole Journey & First-Class Exam", chapters: "Ch. 1–60", note: "Frieren recruits Fern and Stark through the mage exam." },
      { name: "Divine Revolte & Golden Land", chapters: "Ch. 61–104", note: "Northern Plateau battles and Macht of El Dorado." },
      { name: "Imperial Capital / Shadow Warriors", chapters: "Ch. 118–147", note: "Plot targeting Great Mage Serie (covered in English Vol. 15)." },
    ],
    startHere:
      "Anime Season 1 ends at Chapter 60 (start at Chapter 61 / Vol. 7); Season 2 covers through Chapter 80 (continue at Chapter 81). English Volume 15 dropped Dec 8, 2026.",
    statusHistory:
      "Currently on hiatus since October 2025 after Chapter 147 for creators' health, with Shogakukan confirming a 2027 return alongside a Dec 2026 short spinoff.",
    simulpubGuide:
      "Available via Viz Media (print & digital Volumes 1–15) and Viz Manga app.",
    ifYouLike: [
      { title: "Crunchyroll Manga & Frieren Vol. 15 News", slug: "/guides/crunchyroll-manga-december-2026-expansion-print-releases" },
      { title: "The Apothecary Diaries", slug: "/manga/the-apothecary-diaries-98529" },
      { title: "Vinland Saga", slug: "/manga/vinland-saga-30642" },
    ],
    metaDescription: "Frieren manga guide: premise, review, 2027 hiatus status, where anime Season 1–2 end and official Viz links.",
    shortBlurb: "A thousand-year-old elf mage retraces her old party's journey to understand the friend she never really knew.",
    tier: 1,
  },

  // =========================================================================
  // TIER 2: CONCLUDED & ESSENTIAL BINGE SERIES (including Sakamoto Days & Kaiju No. 8)
  // =========================================================================
  {
    slug: "sakamoto-days",
    displayTitle: "Sakamoto Days",
    anilistIds: [125828],
    authorName: DEFAULT_AUTHOR,
    creators: "Yuto Suzuki",
    publication: "Weekly Shonen Jump · Concluded (284 Chapters)",
    headline: "Sakamoto Days: Complete 284-Chapter Guide, Anime Cutoff & Fight Choreography",
    premise:
      "Retired super-hitman Taro Sakamoto traded the underworld for marriage, fatherhood, and a quiet neighborhood convenience store—until an underground bounty drags assassins back to his storefront, forcing him to protect his family without breaking his no-kill vow.",
    editorialTake:
      "The contrast between a round apron-wearing shopkeeper and John Wick-grade martial arts never wears thin because Suzuki's choreography is world-class. Characters turn checkout aisles, signage, and cramped train cars into improvised weapons, though pure assassin-rush arcs trail the inventive set pieces. Read it for elite action craft; skip it for solemn drama.",
    personalNote:
      "Reviewed by Mehak Iqbal: The JCC Transfer Exam and Bangkok/Museum arcs show Suzuki operating at peak spatial clarity—and now that Chapter 284 wrapped it up, it binges cleanly.",
    arcs: [
      { name: "Lab & Death Row Prisoners", chapters: "Ch. 1–54", note: "Shin joins the shop and Slur's underground threat surfaces." },
      { name: "JCC Transfer Exam & Flashback", chapters: "Ch. 55–120", note: "Sakamoto's Order days and infiltration of the assassin school." },
      { name: "Century Exhibition & Finale Saga", chapters: "Ch. 133–284", note: "All-out Order clash through the Chapter 284 series conclusion." },
    ],
    startHere:
      "Anime Season 1 covers through around Chapter 75–77; start at Chapter 76–78 after Season 1 (Season 2 premieres Jan 18, 2027) or Chapter 1 for the complete 284-chapter run.",
    statusHistory:
      "Officially concluded in Weekly Shonen Jump at Chapter 284 ('See You Tomorrow'). No ongoing chapter countdown remains; Season 2 anime premieres January 18, 2027.",
    simulpubGuide:
      "The complete series is readable via Viz Media's Shonen Jump vault and MANGA Plus, with collected print volumes from Viz Media.",
    ifYouLike: [
      { title: "Kagurabachi", slug: "/manga/kagurabachi-169355" },
      { title: "Spy x Family", slug: "/manga/spy-x-family-108556" },
      { title: "Dandadan", slug: "/manga/dandadan-132029" },
    ],
    metaDescription: "Sakamoto Days manga guide: premise, review, concluded 284-chapter arc map, anime cutoff and where to read legally.",
    shortBlurb: "A feared hitman retires to run a convenience store, until his past comes looking for him.",
    tier: 2,
  },
  {
    slug: "kaiju-no-8",
    displayTitle: "Kaiju No. 8",
    anilistIds: [120760],
    authorName: DEFAULT_AUTHOR,
    creators: "Naoya Matsumoto",
    publication: "Shonen Jump+ · Concluded (129 Chapters)",
    headline: "Kaiju No. 8: Complete 129-Chapter Guide, Season 1 Cutoff & Arc Map",
    premise:
      "Thirty-two-year-old monster-cleanup worker Kafka Hibino long ago failed his dream of joining Japan's Defense Force alongside childhood friend Mina Ashiro. When a parasitic kaiju grants him monster transformation powers, he joins anyway while hiding his secret from colleagues hunting him.",
    editorialTake:
      "Having an insecure 32-year-old protagonist gives early chapters real personality rare in shonen, supported by sharp squad-combat mechanics and weighty monster art. Later battles settle into more traditional shonen escalation, though the concluded 129-chapter run stays punchy and easy to finish.",
    personalNote:
      "Reviewed by Mehak Iqbal: Kafka's camaraderie with Kikoru Shinomiya and Vice-Captain Hoshina makes the First Division stretch genuinely fun, and 129 chapters is an effortless weekend binge.",
    arcs: [
      { name: "Defense Force Exam & Sagamihara", chapters: "Ch. 1–38", note: "Kafka transforms as No. 8 and joins the Third Division." },
      { name: "First Division & No. 9 Catastrophe", chapters: "Ch. 39–100", note: "Training under Narumi and full-scale coordinated kaiju assault." },
      { name: "Final Defense Battle", chapters: "Ch. 101–129", note: "Closing showdown against Kaiju No. 9 and series finale." },
    ],
    startHere:
      "Anime Season 1 ends at Chapter 38 (Volume 5); pick up directly at Chapter 39 to continue past Season 1.",
    statusHistory:
      "Concluded on Shonen Jump+ in July 2025 with Chapter 129 (no active chapter countdowns).",
    simulpubGuide:
      "Read the complete series on Viz Shonen Jump and MANGA Plus, with physical volumes published by Viz Media.",
    ifYouLike: [
      { title: "Attack on Titan", slug: "/manga/attack-on-titan-53390" },
      { title: "Dandadan", slug: "/manga/dandadan-132029" },
      { title: "Chainsaw Man", slug: "/manga/chainsaw-man-105778" },
    ],
    metaDescription: "Kaiju No. 8 manga guide: premise, review, complete 129-chapter arc map, anime cutoff (Ch. 39) and legal links.",
    shortBlurb: "A 32-year-old cleanup worker gains kaiju powers and hides them inside the force that hunts monsters.",
    tier: 2,
  },
  {
    slug: "chainsaw-man",
    displayTitle: "Chainsaw Man",
    anilistIds: [105778],
    authorName: DEFAULT_AUTHOR,
    creators: "Tatsuki Fujimoto",
    publication: "Weekly Shonen Jump / Shonen Jump+ · 232 Chapters",
    headline: "Chainsaw Man: Part 1 vs. Part 2, Reze Movie Cutoff (Ch. 53) & Reading Guide",
    premise:
      "Debt-ridden teen Denji survives by hunting devils with tiny chainsaw-dog Pochita. Betrayed and left for dead, he merges with Pochita to become Chainsaw Man and gets drafted into Public Safety's brutal devil-hunting division—while still wanting simple food and affection.",
    editorialTake:
      "Fujimoto paces pages like indie cinema, cutting fast and subverting shonen safety nets where nobody has plot armor. Part 1 mixes nihilistic humor with devastating payoffs; Part 2 slows down into darker, stranger character drama centered on Asa Mitaka. Content warning: heavy gore.",
    personalNote:
      "Reviewed by Mehak Iqbal: Part 1 Chapters 53 through 97 (Assassins through Control Devil) remain an unmatched sprint—go straight into the manga after the Reze movie.",
    arcs: [
      { name: "Public Safety: Katana Man & Reze", chapters: "Ch. 1–52", note: "Denji joins Aki and Power through the Bomb Girl arc." },
      { name: "International Assassins & Gun/Control", chapters: "Ch. 53–97", note: "Part 1's relentless finale and Makima confrontation." },
      { name: "Part 2: School & War Devil Saga", chapters: "Ch. 98–232", note: "Asa Mitaka, Yoru, and the Chainsaw Man Church escalation." },
    ],
    startHere:
      "After Anime Season 1, start at Chapter 39; after The Reze Arc film (Ch. 40–52), jump right to Chapter 53 (International Assassins arc).",
    statusHistory:
      "Part 1 ran in Weekly Shonen Jump (Ch. 1–97); Part 2 moved to Shonen Jump+ and concluded at Chapter 232 in our verified schedule catalog.",
    simulpubGuide:
      "Read legally via MANGA Plus by Shueisha and Viz Shonen Jump, with physical Box Set (Part 1) and volumes from Viz Media.",
    ifYouLike: [
      { title: "Chainsaw Man Complete Reading Order", slug: "/guides/chainsaw-man-reading-order-and-release-guide" },
      { title: "Jujutsu Kaisen", slug: "/manga/jujutsu-kaisen-101517" },
      { title: "Dandadan", slug: "/manga/dandadan-132029" },
    ],
    metaDescription: "Chainsaw Man manga guide: premise, review, Reze movie cutoff (Ch. 53), Part 1–2 arc map and legal reading links.",
    shortBlurb: "A broke devil hunter merges with a chainsaw devil in a fast, cruel, strangely tender action horror.",
    tier: 2,
  },
  {
    slug: "jujutsu-kaisen",
    displayTitle: "Jujutsu Kaisen",
    anilistIds: [101517],
    authorName: DEFAULT_AUTHOR,
    creators: "Gege Akutami",
    publication: "Weekly Shonen Jump · Concluded 2024 (271 Chapters)",
    headline: "Jujutsu Kaisen: Complete Culling Game & Shinjuku Arc Map, Anime Cutoff & Guide",
    premise:
      "Athletically gifted high schooler Yuji Itadori swallows a cursed finger to save friends, becoming vessel to Ryomen Sukuna—the King of Curses. Placed on deferred execution at Tokyo Jujutsu High, he trains alongside sorcerers to track Sukuna's remaining fingers.",
    editorialTake:
      "Akutami excels at tactical rule-based techniques explained clearly and weaponized creatively mid-battle, paired with merciless villain turns. Later battles become dense cast gauntlets and the ending split fans, yet the manga delivers the sharpest vision of Jujutsu Kaisen's ambition.",
    personalNote:
      "Reviewed by Mehak Iqbal: Shibuya Incident (Chapters 79–136) is where the story breaks its own training-school shell wide open—pair it directly with the Hidden Inventory flashback.",
    arcs: [
      { name: "Cursed Training & Kyoto Goodwill", chapters: "Ch. 1–64", note: "Jujutsu High basics, Mahito's debut, and school tournament." },
      { name: "Hidden Inventory & Shibuya", chapters: "Ch. 65–136", note: "Gojo's past and the catastrophic October 31 battle." },
      { name: "Culling Game Arc", chapters: "Ch. 137–221", note: "Kenjaku's colony death game across Japan." },
      { name: "Shinjuku Showdown", chapters: "Ch. 222–271", note: "Gojo vs. Sukuna and the final gauntlet." },
    ],
    startHere:
      "Anime Season 2 ends around Chapter 136 (start at Chapter 137 / Vol. 16); fans continuing past Season 3 (Culling Game Part 1) jump into late Culling Game toward Shinjuku.",
    statusHistory:
      "Concluded in Weekly Shonen Jump in September 2024 at 271 chapters (30 volumes). Season 4 (Culling Game Part 2) anime is announced.",
    simulpubGuide:
      "Full 271-chapter digital archive available via Viz Shonen Jump and MANGA Plus; English volumes from Viz Media.",
    ifYouLike: [
      { title: "Jujutsu Kaisen Manga Continuation Guide", slug: "/guides/jujutsu-kaisen-manga-continuation-and-culling-game-guide" },
      { title: "Chainsaw Man", slug: "/manga/chainsaw-man-105778" },
      { title: "Hunter x Hunter", slug: "/manga/hunter-x-hunter-30026" },
    ],
    metaDescription: "Jujutsu Kaisen manga guide: premise, review, complete 271-chapter arc map, anime cutoff and where to read legally.",
    shortBlurb: "A high schooler hosts the strongest curse in history and gets pulled into a world of sorcerers.",
    tier: 2,
  },
  {
    slug: "hunter-x-hunter",
    displayTitle: "Hunter x Hunter",
    anilistIds: [30026],
    authorName: DEFAULT_AUTHOR,
    creators: "Yoshihiro Togashi",
    publication: "Weekly Shonen Jump · Irregular Serialization",
    headline: "Hunter x Hunter: Chimera Ant, Chapter 340 Cutoff & Hiatus History Guide",
    premise:
      "Twelve-year-old Gon Freecss leaves Whale Island to pass the lethal Hunter Exam and find his estranged father Ging, forging deep bonds with assassin heir Killua, vengeful Kurapika, and aspiring doctor Leorio along the way.",
    editorialTake:
      "Togashi's Nen aura system remains shonen's gold standard for logical, mind-game combat where preparation beats screaming louder, peaking in Yorknew City and the Chimera Ant arc. Be honest going in: long hiatuses happen regularly, and later Succession Contest chapters run text-heavy.",
    personalNote:
      "Reviewed by Mehak Iqbal: Yorknew City (Chapters 64–119) is peak crime-thriller shonen before Chimera Ant elevates the emotional ceiling even higher.",
    arcs: [
      { name: "Hunter Exam & Heavens Arena", chapters: "Ch. 1–63", note: "Core quartet forms and Gon & Killua learn Nen." },
      { name: "Yorknew City & Greed Island", chapters: "Ch. 64–185", note: "Phantom Troupe clash and Ging's custom card game." },
      { name: "Chimera Ant & Election", chapters: "Ch. 186–339", note: "Meruem's tragedy and the Hunter Chairman race." },
      { name: "Succession Contest Arc", chapters: "Ch. 340–Ongoing", note: "Kakin Black Whale voyage starring Kurapika." },
    ],
    startHere:
      "The 2011 anime ends cleanly at Chapter 339 (Volume 32); begin at Chapter 340 to enter the Succession Contest.",
    statusHistory:
      "Serialized irregularly in Weekly Shonen Jump since 1998 with multi-year health hiatuses between batches of chapters.",
    simulpubGuide:
      "Read official chapters via Viz Shonen Jump and MANGA Plus; English physical volumes are published by Viz Media.",
    ifYouLike: [
      { title: "Hunter x Hunter Succession Contest Guide", slug: "/guides/hunter-x-hunter-succession-contest-arc-guide" },
      { title: "Jujutsu Kaisen", slug: "/manga/jujutsu-kaisen-101517" },
      { title: "One Piece", slug: "/manga/one-piece-30013" },
    ],
    metaDescription: "Hunter x Hunter manga guide: premise, review, Chapter 340 anime cutoff, hiatus history and legal reading links.",
    shortBlurb: "A boy becomes a Hunter to find his father, and runs into one of shonen's smartest power systems.",
    tier: 2,
  },
  {
    slug: "my-hero-academia",
    displayTitle: "My Hero Academia",
    anilistIds: [85486],
    authorName: DEFAULT_AUTHOR,
    creators: "Kohei Horikoshi",
    publication: "Weekly Shonen Jump · Concluded 2024 (430 Chapters)",
    headline: "My Hero Academia: Complete 430-Chapter Arc Map, Binge Guide & Legal Links",
    premise:
      "In a society where 80% of humanity develops superpowers called Quirks, Quirkless boy Izuku Midoriya dreams of heroism until top hero All Might passes him One For All—enrolling Izuku in U.A. High as villain coalitions gather.",
    editorialTake:
      "Horikoshi's love of Western superhero comics powers clever Quirk combinations and unforgettable early school arcs like the Sports Festival. Later war arcs bloat the cast and divide readers on pacing, yet the finished 430-chapter story binges smoothly from start to epilogue.",
    personalNote:
      "Reviewed by Mehak Iqbal: My Villain Academia (Chapters 218–240) gives Shigaraki and Twice some of the series' strongest character focus.",
    arcs: [
      { name: "U.A. Beginnings & Stain", chapters: "Ch. 1–69", note: "Sports Festival and Hero Killer clash." },
      { name: "Kamino to Overhaul", chapters: "Ch. 70–162", note: "All Might's last stand and Mirio/Eri rescue." },
      { name: "Paranormal Liberation War", chapters: "Ch. 253–306", note: "Total hero-villain war and Deku's dark vigilante turn." },
      { name: "Final War & Epilogue", chapters: "Ch. 343–430", note: "Climax against Shigaraki/All For One and Chapter 430 ending." },
    ],
    startHere:
      "Start at Chapter 1 for Horikoshi's expressive ink work, or pick up from Season 7's final stretch around Chapter 398+ into the complete ending.",
    statusHistory:
      "Concluded in Weekly Shonen Jump in August 2024 after 430 chapters (42 volumes).",
    simulpubGuide:
      "Read every chapter via Viz Shonen Jump and MANGA Plus, with complete box sets and volumes from Viz Media.",
    ifYouLike: [
      { title: "One-Punch Man", slug: "/manga/one-punch-man-74347" },
      { title: "Black Clover & Legal Simulpubs", slug: "/guides/official-manga-simulpub-guide-2026" },
      { title: "Jujutsu Kaisen", slug: "/manga/jujutsu-kaisen-101517" },
    ],
    metaDescription: "My Hero Academia manga guide: premise, review, complete 430-chapter arc map and where to read legally.",
    shortBlurb: "A boy born without a Quirk inherits a legend's power and trains to become a hero.",
    tier: 2,
  },
  {
    slug: "demon-slayer",
    displayTitle: "Demon Slayer: Kimetsu no Yaiba",
    anilistIds: [87216],
    authorName: DEFAULT_AUTHOR,
    creators: "Koyoharu Gotouge",
    publication: "Weekly Shonen Jump · Concluded 2020 (205 Chapters)",
    headline: "Demon Slayer: Complete 205-Chapter Arc Map, Infinity Castle Cutoff & Guide",
    premise:
      "After demons slaughter his family and transform his sister Nezuko into one who refuses human flesh, charcoal-seller Tanjiro Kamado joins the Demon Slayer Corps to find a cure and defeat demon progenitor Muzan Kibutsuji.",
    editorialTake:
      "At just 23 volumes, Demon Slayer's compact run is its biggest asset—focused goals, tragic villain backstories, and zero padding. The manga artwork starts visibly rougher than ufotable's flashy anime, and the structure repeats across arcs, yet its sincere heart makes it an ideal gateway read.",
    personalNote:
      "Reviewed by Mehak Iqbal: Entertainment District through Infinity Castle moves fast enough that even anime-first fans finish the manga in a couple of evenings.",
    arcs: [
      { name: "Mount Natagumo & Mugen Train", chapters: "Ch. 1–66", note: "Tanjiro learns Water/Sun Breathing and meets Rengoku." },
      { name: "Entertainment District & Swordsmith", chapters: "Ch. 67–127", note: "First Upper Rank victories in generations." },
      { name: "Hashira Training Arc", chapters: "Ch. 128–139", note: "Corps-wide preparation before Muzan's raid." },
      { name: "Infinity Castle & Sunrise", chapters: "Ch. 140–205", note: "Final showdown with Upper Moons and Muzan." },
    ],
    startHere:
      "Anime fans finished Hashira Training should jump right into Infinity Castle at Chapter 140 (Volume 16).",
    statusHistory:
      "Officially concluded in Weekly Shonen Jump in May 2020 at 205 chapters (23 volumes).",
    simulpubGuide:
      "Complete digital series on Viz Shonen Jump; complete 23-volume Box Set published by Viz Media.",
    ifYouLike: [
      { title: "Kagurabachi", slug: "/manga/kagurabachi-169355" },
      { title: "Jujutsu Kaisen", slug: "/manga/jujutsu-kaisen-101517" },
      { title: "Fullmetal Alchemist", slug: "/manga/fullmetal-alchemist-30025" },
    ],
    metaDescription: "Demon Slayer manga guide: premise, review, Infinity Castle cutoff (Chapter 140), arc map and legal reading links.",
    shortBlurb: "A boy joins the Demon Slayer Corps to cure his sister and avenge his family.",
    tier: 2,
  },
  {
    slug: "attack-on-titan",
    displayTitle: "Attack on Titan",
    anilistIds: [53390, 30130],
    authorName: DEFAULT_AUTHOR,
    creators: "Hajime Isayama",
    publication: "Bessatsu Shonen Magazine · Concluded 2021 (139 Chapters)",
    headline: "Attack on Titan: Complete 139-Chapter Saga Map & Where to Read Legally",
    premise:
      "Humanity survives inside three massive concentric walls built to shut out man-eating Titans—until a Colossal Titan breaches the outer gate, driving young Eren Yeager, Mikasa, and Armin into the Survey Corps to uncover what lies beyond.",
    editorialTake:
      "Isayama builds one of manga's sharpest mystery boxes, planting small details early that completely invert the world's genre from survival horror into war politics. Early pencil/ink work is clumsy before growing fiercely expressive, and the bleak ending remains hotly debated. Go in spoiler-free.",
    personalNote:
      "Reviewed by Mehak Iqbal: Return to Shiganshina (Chapters 73–90) recontextualizes every single panel from Volume 1—nothing hits quite like that basement reveal.",
    arcs: [
      { name: "Fall of Shiganshina & Trost", chapters: "Ch. 1–34", note: "Humanity's counterattack and first Titan shifter mysteries." },
      { name: "Uprising & Return to Shiganshina", chapters: "Ch. 51–90", note: "Royal conspiracy inside the walls and the basement truth." },
      { name: "Marley & War for Paradis", chapters: "Ch. 91–139", note: "Global geopolitics leading to the Rumbling finale." },
    ],
    startHere:
      "Start at Chapter 1 to experience the manga's tighter pacing and subtle early dialogue cues.",
    statusHistory:
      "Concluded in Kodansha's Bessatsu Shonen Magazine in April 2021 at 139 chapters (34 volumes).",
    simulpubGuide:
      "Read legally on Kodansha K Manga and Crunchyroll Manga; complete box sets and Colossal Editions from Kodansha USA.",
    ifYouLike: [
      { title: "Vinland Saga", slug: "/manga/vinland-saga-30642" },
      { title: "Fullmetal Alchemist", slug: "/manga/fullmetal-alchemist-30025" },
      { title: "The Promised Neverland", slug: "/manga/the-promised-neverland-87423" },
    ],
    metaDescription: "Attack on Titan manga guide: premise, review, complete 139-chapter arc map and official Kodansha links.",
    shortBlurb: "Humanity hides behind walls from man-eating giants, until the walls fall.",
    tier: 2,
  },
  {
    slug: "tokyo-ghoul",
    displayTitle: "Tokyo Ghoul",
    anilistIds: [63327, 85611],
    authorName: DEFAULT_AUTHOR,
    creators: "Sui Ishida",
    publication: "Weekly Young Jump · Concluded (143 + 179 Chapters)",
    headline: "Tokyo Ghoul & :re Reading Order: Anime Gaps, Arc Map & Legal Links",
    premise:
      "Shy literature student Ken Kaneki survives a catastrophic date only to wake up transplanted with ghoul organs—leaving him trapped between ordinary humans and the hidden flesh-eating ghouls hunted by the CCG.",
    editorialTake:
      "A visceral tragedy about alienation and identity, propelled by Ishida's raw, painterly horror illustrations. Part 1 stays razor-focused; sequel :re widens into a dense investigator ensemble with more uneven pacing, yet reading both parts in full beats any anime adaptation. Content warning: graphic torture and gore.",
    personalNote:
      "Reviewed by Mehak Iqbal: Never skip straight to Tokyo Ghoul:re after the anime—Root A rewrote Part 1's second half, leaving anime-only readers completely lost on major plot threads.",
    arcs: [
      { name: "Anteiku & Aogiri Tree (Part 1)", chapters: "Ch. 1–79", note: "Kaneki accepts his ghoul nature after torture." },
      { name: "Owl Suppression Finale (Part 1)", chapters: "Ch. 80–143", note: "CCG's raid on Anteiku and Part 1's tragic cliffhanger." },
      { name: "Quinx & Cochlea/Dragon (:re)", chapters: "Ch. 1–179 (:re)", note: "Haise Sasaki era through the true Tokyo Ghoul ending." },
    ],
    startHere:
      "Always start at Tokyo Ghoul Chapter 1 (not the anime) before moving directly into Tokyo Ghoul:re Chapter 1.",
    statusHistory:
      "Both Tokyo Ghoul (143 chapters) and sequel Tokyo Ghoul:re (179 chapters) are complete; Ishida currently serializes Choujin X.",
    simulpubGuide:
      "Complete digital series on Viz Shonen Jump, with complete box sets for both series from Viz Media.",
    ifYouLike: [
      { title: "Tokyo Ghoul & :re Complete Reading Order", slug: "/guides/tokyo-ghoul-and-tokyo-ghoul-re-complete-reading-guide" },
      { title: "Choujin X", slug: "/manga/choujin-x-126693" },
      { title: "Chainsaw Man", slug: "/manga/chainsaw-man-105778" },
    ],
    metaDescription: "Tokyo Ghoul manga guide: premise, review, reading order with :re, anime differences and legal reading links.",
    shortBlurb: "A shy student becomes half ghoul and has to live between two worlds.",
    tier: 2,
  },
  {
    slug: "berserk",
    displayTitle: "Berserk",
    anilistIds: [30002],
    authorName: DEFAULT_AUTHOR,
    creators: "Kentaro Miura (1989–2021), Studio Gaga & Kouji Mori (2022–Present)",
    publication: "Young Animal",
    headline: "Berserk Reading Order: Golden Age, Studio Gaga Continuation & Content Guide",
    premise:
      "Lone mercenary Guts wields a massive slab of iron while hunted night and day by demons drawn to his Brand of Sacrifice—a curse born years earlier from his brotherhood and betrayal within Griffith's Band of the Hawk.",
    editorialTake:
      "Miura's crosshatched ink art ranks among manga's finest technical achievements. The Golden Age flashback builds an unforgettable mercenary brotherhood so the tragedy afterward cuts deeply. Following Miura's 2021 passing, longtime friend Kouji Mori and Studio Gaga continue his planned outline with mixed fan opinions. Content warning: extreme violence and sexual assault.",
    personalNote:
      "Reviewed by Mehak Iqbal: Skip the 2016 anime entirely—Volume 1 onward in Dark Horse's Deluxe Hardcovers lets Miura's double-page spreads breathe properly.",
    arcs: [
      { name: "Black Swordsman Arc", chapters: "Ch. 0A–0P (Vol. 1–3)", note: "Introduces demon-hunted Guts and Puck." },
      { name: "Golden Age Arc", chapters: "Ch. 0I–94 (Vol. 3–14)", note: "Band of the Hawk rise and the Eclipse." },
      { name: "Conviction & Falcon of Millennium", chapters: "Ch. 95–307", note: "Berserker Armor and Griffith's mythic kingdom." },
      { name: "Fantasia & Kushan / Studio Gaga", chapters: "Ch. 308–Ongoing", note: "Elfhelm arrival and Mori-supervised continuation (Ch. 365+)." },
    ],
    startHere:
      "Start at Volume 1 (Chapter 0A / Black Swordsman). The 1997 anime covers Golden Age only.",
    statusHistory:
      "Irregular serialization in Hakusensha's Young Animal under Studio Gaga and Kouji Mori following Kentaro Miura's passing in May 2021.",
    simulpubGuide:
      "Officially published in English print Deluxe Editions and digital volumes by Dark Horse Comics.",
    ifYouLike: [
      { title: "Berserk Chronology & Arc Order Guide", slug: "/guides/berserk-reading-order-and-arc-chronology-guide" },
      { title: "Vinland Saga", slug: "/manga/vinland-saga-30642" },
      { title: "Vagabond", slug: "/manga/vagabond-30656" },
    ],
    metaDescription: "Berserk manga guide: premise, review, content warnings, reading order and Dark Horse Deluxe Editions.",
    shortBlurb: "A lone swordsman with a giant blade is hunted by demons, and by his past with the Band of the Hawk.",
    tier: 2,
  },
  {
    slug: "vagabond",
    displayTitle: "Vagabond",
    anilistIds: [30656],
    authorName: DEFAULT_AUTHOR,
    creators: "Takehiko Inoue (based on Eiji Yoshikawa's Musashi)",
    publication: "Weekly Morning · On Hiatus Since 2015 (327 Chapters)",
    headline: "Vagabond Manga Guide: Brush Artistry, Arc Map & 2015 Hiatus Context",
    premise:
      "Violent young runaway Shinmen Takezo leaves his scarred village after Sekigahara and reinvents himself as Miyamoto Musashi, roaming early Edo Japan through brutal duels toward spiritual mastery.",
    editorialTake:
      "Slam Dunk creator Takehiko Inoue shifts to sumi-e ink brush panelling and quiet philosophical stretches where water, rice farming, and fear say more than swords. The series has sat on hiatus since 2015 after 327 chapters—read it as a breathtaking, unfinished masterpiece.",
    personalNote:
      "Reviewed by Mehak Iqbal: Even knowing it stops at Chapter 327, Yoshioka 1v70 and the Farming Arc alone make Vagabond mandatory reading for manga art lovers.",
    arcs: [
      { name: "Takezo & Hozoin Arcs", chapters: "Ch. 1–75", note: "Musashi's rebirth and duel with Inshun's spear school." },
      { name: "Yoshioka School Arc", chapters: "Ch. 180–242", note: "Legendary solo confrontation in Kyoto." },
      { name: "Farming & Post-Yoshioka", chapters: "Ch. 301–327", note: "Quiet agricultural meditation before the 2015 hiatus." },
    ],
    startHere:
      "Start at Chapter 1 (no anime adaptation exists; VizBig 3-in-1 volumes collect the manga cleanly).",
    statusHistory:
      "On indefinite hiatus since May 2015 at Chapter 327 (37 volumes) with no scheduled resumption.",
    simulpubGuide:
      "Published in English physical editions (VizBig & Definitive Editions) by Viz Media.",
    ifYouLike: [
      { title: "Vinland Saga", slug: "/manga/vinland-saga-30642" },
      { title: "Berserk", slug: "/manga/berserk-30002" },
      { title: "Kingdom", slug: "/manga/kingdom-46765" },
    ],
    metaDescription: "Vagabond manga guide: Inoue's Musashi premise, review, 2015 hiatus context and official Viz print editions.",
    shortBlurb: "A violent young man slowly becomes Japan's most famous swordsman in a quiet, ink-drawn epic.",
    tier: 2,
  },
  {
    slug: "vinland-saga",
    displayTitle: "Vinland Saga",
    anilistIds: [30642],
    authorName: DEFAULT_AUTHOR,
    creators: "Makoto Yukimura",
    publication: "Monthly Afternoon · Concluded 2025 (220 Chapters)",
    headline: "Vinland Saga: Complete 220-Chapter Saga Map & Season 2 Cutoff (Ch. 101)",
    premise:
      "Young Icelander Thorfinn grows up inside the Viking mercenary band led by Askeladd—the cunning warrior who murdered his father—fighting brutal battles just to earn fair duels, before later reckoning with what life means without violence.",
    editorialTake:
      "Two sharply contrasting halves make Vinland Saga extraordinary: explosive Viking vengeance followed by reflective slave-farm redemption and peaceful colonization attempts. Readers wanting non-stop action clash with the slower second half, yet Yukimura's earned moral growth and recent 2025 conclusion make it complete.",
    personalNote:
      "Reviewed by Mehak Iqbal: Farmland Saga (Chapters 55–100) proved 'I have no enemies' isn't naive—and finishing the journey at Chapter 220 brings real closure.",
    arcs: [
      { name: "War in England (Prologue)", chapters: "Ch. 1–54", note: "Askeladd's band, Canute's awakening, and the Danish conquest." },
      { name: "Ketil's Farm (Slave Arc)", chapters: "Ch. 55–100", note: "Thorfinn rebuilds his humanity on a Jutland farm." },
      { name: "Eastern Expedition (Baltic)", chapters: "Ch. 101–166", note: "Jomsviking clashes and Hild's judgment." },
      { name: "Vinland Expedition Finale", chapters: "Ch. 167–220", note: "Settlement in North America through the July 2025 finale." },
    ],
    startHere:
      "Anime Season 2 concludes around Chapter 100 (Vol. 14); pick up at Chapter 101 to follow the Eastern Expedition and complete Vinland ending.",
    statusHistory:
      "Officially concluded in Kodansha's Monthly Afternoon in July 2025 at Chapter 220 (no active countdowns).",
    simulpubGuide:
      "Read legally on Kodansha K Manga and collect hardcover 2-in-1 / Deluxe Editions from Kodansha USA.",
    ifYouLike: [
      { title: "Vinland Saga Four Major Sagas Guide", slug: "/guides/vinland-saga-reading-guide-the-four-major-sagas" },
      { title: "Berserk", slug: "/manga/berserk-30002" },
      { title: "Vagabond", slug: "/manga/vagabond-30656" },
    ],
    metaDescription: "Vinland Saga manga guide: premise, review, complete 220-chapter saga map, Season 2 cutoff (Ch. 101) and legal links.",
    shortBlurb: "A Viking boy follows his father's killer to war, then has to decide what violence is worth.",
    tier: 2,
  },
  {
    slug: "fullmetal-alchemist",
    displayTitle: "Fullmetal Alchemist",
    anilistIds: [30025],
    authorName: DEFAULT_AUTHOR,
    creators: "Hiromu Arakawa",
    publication: "Monthly Shonen Gangan · Concluded 2010 (108 Chapters)",
    headline: "Fullmetal Alchemist: Complete 108-Chapter Guide, Anime Notes & Legal Links",
    premise:
      "Brothers Edward and Alphonse Elric pay a devastating bodily price after breaking alchemy's human-transmutation taboo. Traveling across Amestris as State Alchemists seeking the Philosopher's Stone, they uncover a nationwide military conspiracy.",
    editorialTake:
      "Rarely does a 27-volume shonen plot click together so cleanly from Chapter 1 to 108. Every minor military officer and alchemy principle pays off in the Promised Day climax without filler. Brotherhood adapts it faithfully while the 2003 anime diverges—reading the manga delivers Arakawa's sharpest pacing.",
    personalNote:
      "Reviewed by Mehak Iqbal: Even after reading Brotherhood's source, the manga preserves subtle Ishval war flashbacks and comedic beats trimmed from the anime.",
    arcs: [
      { name: "Philosopher's Stone & Lab 5", chapters: "Ch. 1–25", note: "Early State Alchemist missions and Homunculi clues." },
      { name: "Briggs & Ishval Conspiracy", chapters: "Ch. 52–83", note: "Northern border politics and Scar's origins." },
      { name: "The Promised Day Finale", chapters: "Ch. 84–108", note: "Coordinated coup and defeat of Father." },
    ],
    startHere:
      "Start at Chapter 1—at 108 monthly chapters (27 volumes), every single chapter matters.",
    statusHistory:
      "Officially concluded in Square Enix's Monthly Shonen Gangan in 2010 (108 chapters / 27 volumes).",
    simulpubGuide:
      "Read digitally via Square Enix's Manga UP! or collect Fullmetal Edition hardcovers and Complete Box Set from Viz Media.",
    ifYouLike: [
      { title: "Attack on Titan", slug: "/manga/attack-on-titan-53390" },
      { title: "Demon Slayer", slug: "/manga/demon-slayer-kimetsu-no-yaiba-87216" },
      { title: "Hunter x Hunter", slug: "/manga/hunter-x-hunter-30026" },
    ],
    metaDescription: "Fullmetal Alchemist manga guide: premise, review, complete 108-chapter map and Fullmetal Edition buying options.",
    shortBlurb: "Two brothers pay a terrible price for alchemy and search for a way to get their bodies back.",
    tier: 2,
  },
  {
    slug: "steel-ball-run",
    displayTitle: "JoJo's Bizarre Adventure Part 7: Steel Ball Run",
    anilistIds: [31706],
    authorName: DEFAULT_AUTHOR,
    creators: "Hirohiko Araki",
    publication: "Weekly Shonen Jump / Ultra Jump · Concluded (95 Chapters)",
    headline: "Steel Ball Run: Complete 95-Chapter Guide, Continuity Reset & Why to Start Here",
    premise:
      "Set in 1890 America, the transcontinental Steel Ball Run horse race lures thousands from San Diego to New York for a $50 million prize—pairing paralyzed ex-jockey Johnny Joestar with mysterious Spin practitioner Gyro Zeppeli amid a presidential conspiracy.",
    editorialTake:
      "Part 7 reboots JoJo's continuity cleanly, giving Araki room for his most cohesive story: one marathon race, an iconic buddy dynamic, and creative Spin/Stand battles decided by wit rather than brute strength. The stylized posing takes adjustment, yet Steel Ball Run stands tall even without Parts 1–6.",
    personalNote:
      "Reviewed by Mehak Iqbal: Once the monthly Ultra Jump chapters start around Chapter 24, Araki's art explodes in detail—making Gyro and Johnny's journey peak JoJo.",
    arcs: [
      { name: "Stage 1–2: San Diego to Arizona", chapters: "Ch. 1–23", note: "Johnny learns the Spin and discovers the Saint's Corpse." },
      { name: "True Man's World & Sugar Mountain", chapters: "Ch. 24–62", note: "Ringo Roadagain duel and Valentine's henchmen." },
      { name: "D4C & Final Manhattan Stretch", chapters: "Ch. 63–95", note: "Train showdown against President Funny Valentine." },
    ],
    startHere:
      "Start right at Chapter 1—Steel Ball Run begins a fresh alternate timeline, though Parts 1–6 enrich small Easter eggs.",
    statusHistory:
      "Concluded in Ultra Jump in 2011 at 95 chapters (24 volumes), with anime adaptation officially in production.",
    simulpubGuide:
      "Official English releases are rolling out via Viz Media print hardcovers and Viz Shonen Jump digital editions.",
    ifYouLike: [
      { title: "Berserk", slug: "/manga/berserk-30002" },
      { title: "Vinland Saga", slug: "/manga/vinland-saga-30642" },
      { title: "Hunter x Hunter", slug: "/manga/hunter-x-hunter-30026" },
    ],
    metaDescription: "JoJo Steel Ball Run manga guide: premise, review, 95-chapter arc map, why you can start here and legal links.",
    shortBlurb: "An 1890 horse race across America pairs a paralyzed jockey with a mysterious traveler.",
    tier: 2,
  },
  {
    slug: "solo-leveling",
    displayTitle: "Solo Leveling",
    anilistIds: [105398],
    authorName: DEFAULT_AUTHOR,
    creators: "Chugong (novel), DUBU / REDICE Studio (art)",
    publication: "KakaoPage / Tapas / Tappytoon · Concluded (179 + 21 Epilogue)",
    headline: "Solo Leveling: Complete Manhwa Guide, Season 2 Cutoff & Ragnarok Sequel",
    premise:
      "Ten years after monster-filled dungeon Gates reshape Earth, E-rank weakling Sung Jinwoo survives a hidden double dungeon and gains a private video-game System that lets him alone level up endlessly—and command shadows of slain foes.",
    editorialTake:
      "Unapologetic power fantasy executed with blockbuster polish. DUBU's vibrant vertical spreads make every boss raid feel cinematic, though supporting hunters quickly fall behind Jinwoo's meteoric curve. Read it for fast dopamine climbs and shadow army hype; skip it if you want ensemble depth.",
    personalNote:
      "Reviewed by Mehak Iqbal: Even after Season 2's Jeju Island adaptation, reading from Chapter 111 onward plus the 21 post-story side chapters is essential before Solo Leveling: Ragnarok.",
    arcs: [
      { name: "Double Dungeon & Job Change", chapters: "Ch. 1–45", note: "Jinwoo awakens the System and unlocks Shadow Extraction." },
      { name: "Red Gate to Jeju Island Raid", chapters: "Ch. 46–110", note: "S-rank promotion and Beru clash." },
      { name: "Monarchs War & Epilogue", chapters: "Ch. 111–200", note: "Shadow Monarch reveals and 21 side-story epilogue chapters." },
    ],
    startHere:
      "Anime Season 2 ends around Chapter 110; continue around Chapters 111–120 for Monarchs War setup and don't skip Epilogue Chapters 180–200.",
    statusHistory:
      "Original manhwa concluded at 179 main chapters + 21 side stories (200 total); sequel Solo Leveling: Ragnarok continues the story.",
    simulpubGuide:
      "Read legally on Tapas, Tappytoon, Pocket Comics, and in physical volumes from Yen Press (Ize Press).",
    ifYouLike: [
      { title: "Solo Leveling to Ragnarok Complete Order", slug: "/guides/solo-leveling-to-ragnarok-sequel-reading-guide" },
      { title: "Omniscient Reader", slug: "/manga/omniscient-reader-119257" },
      { title: "I'm the Max-Level Newbie", slug: "/manga/im-the-max-level-newbie-137280" },
    ],
    metaDescription: "Solo Leveling manhwa guide: premise, review, Season 2 cutoff (Ch. 111), complete arc map and Tapas/Tappytoon links.",
    shortBlurb: "The weakest hunter in the world gets a private system that lets him level up like a game character.",
    tier: 2,
  },
  {
    slug: "monster",
    displayTitle: "Monster",
    anilistIds: [30001],
    authorName: DEFAULT_AUTHOR,
    creators: "Naoki Urasawa",
    publication: "Big Comic Original · Concluded 2001 (162 Chapters)",
    headline: "Monster Manga Guide: 162-Chapter Thriller Map, Anime Notes & Legal Editions",
    premise:
      "In 1986 Düsseldorf, gifted Japanese neurosurgeon Kenzo Tenma defies hospital politics to save young boy Johan Liebert's life over the mayor's. Nine years later, Johan returns as a charismatic sociopathic serial killer—and Tenma flees to stop him.",
    editorialTake:
      "Urasawa writes psychological thrillers with unmatched patience, turning seemingly minor European side characters into deeply human portraits before tying every clue back to Johan's childhood. No flashy superpowers exist—only dread, moral guilt, and relentless cat-and-mouse suspense across 18 volumes.",
    personalNote:
      "Reviewed by Mehak Iqbal: Munich Library and Ruhenheim turn Monster from a detective chase into a haunting character study of everyone Johan touched.",
    arcs: [
      { name: "Düsseldorf & Fugitive Chase", chapters: "Ch. 1–42", note: "Tenma saves Johan, gets framed, and uncovers Nina's past." },
      { name: "Munich Library & Prague", chapters: "Ch. 43–115", note: "Schuwald conspiracy and Kinderheim 511 experiments." },
      { name: "Ruhenheim Finale", chapters: "Ch. 116–162", note: "Storm-trapped German town showdown." },
    ],
    startHere:
      "Start at Chapter 1 (or Perfect Edition Vol. 1—both manga and the 74-episode Madhouse anime track closely).",
    statusHistory:
      "Concluded in Shogakukan's Big Comic Original in December 2001 at 162 chapters (18 tankōbon / 9 Perfect Editions).",
    simulpubGuide:
      "Officially published in English 2-in-1 Perfect Edition paperbacks and digital volumes by Viz Media.",
    ifYouLike: [
      { title: "Goodnight Punpun", slug: "/manga/goodnight-punpun-34632" },
      { title: "Attack on Titan", slug: "/manga/attack-on-titan-53390" },
      { title: "The Apothecary Diaries", slug: "/manga/the-apothecary-diaries-98529" },
    ],
    metaDescription: "Monster manga guide: premise, review, complete 162-chapter thriller map and Viz Perfect Edition links.",
    shortBlurb: "A surgeon saves a boy's life, then spends years hunting the killer he becomes.",
    tier: 2,
  },

  // =========================================================================
  // TIER 3: SCHEDULE-PAGE SERIES, SEINEN & HIT MANHWA
  // =========================================================================
  {
    slug: "one-punch-man",
    displayTitle: "One-Punch Man",
    anilistIds: [74347],
    authorName: DEFAULT_AUTHOR,
    creators: "ONE (story), Yusuke Murata (art)",
    publication: "Tonari no Young Jump · Ongoing (Irregular Bi-Weekly)",
    headline: "One-Punch Man: Garou Saga, Season 2 Cutoff (Ch. 85) & Release Cadence",
    premise:
      "Hero-for-fun Saitama trained relentlessly until every monster died in a single punch—leaving him bald, underpaid, overlooked by the Hero Association, and desperate for an opponent who can actually push him back.",
    editorialTake:
      "Both razor-sharp superhero parody and jaw-dropping action showcase. Yusuke Murata's redraws of ONE's original webcomic contain absurdly crisp double-page spreads that dwarf the later anime seasons, though chapter redraws and irregular gaps test weekly readers' patience.",
    personalNote:
      "Reviewed by Mehak Iqbal: Anime-only fans who bounced off Season 2's animation miss out massively—Garou vs. the S-Class heroes in the Monster Association raid is pure artistic spectacle.",
    arcs: [
      { name: "Hero Association & Boros", chapters: "Ch. 1–37", note: "Saitama meets Genos and destroys Alien Conquerors." },
      { name: "Hero Hunter Garou & Tournament", chapters: "Ch. 38–84", note: "Garou's rise and Elder Centipede rescue." },
      { name: "Monster Association Raid & Neo Heroes", chapters: "Ch. 85–Ongoing", note: "Underground S-Class war and Ninja/Neo Hero fallout." },
    ],
    startHere:
      "Anime Season 2 ends at Chapter 84; start reading at Chapter 85 (or Chapter 38 to see Murata's superior choreography over Season 2).",
    statusHistory:
      "Ongoing on Shueisha's Tonari no Young Jump with irregular bi-weekly chapters and occasional volume redraws.",
    simulpubGuide:
      "Read official English chapters on Viz Shonen Jump; print volumes published by Viz Media.",
    ifYouLike: [
      { title: "My Hero Academia", slug: "/manga/my-hero-academia-85486" },
      { title: "Dandadan", slug: "/manga/dandadan-132029" },
      { title: "Winter 2027 Anime Watchlist (Mashle S3)", slug: "/guides/winter-2027-anime-release-dates-read-manga" },
    ],
    metaDescription: "One-Punch Man manga guide: premise, review, Season 2 cutoff (Chapter 85), arc map and official Viz reading links.",
    shortBlurb: "A hero who ends every fight in one punch is bored, in a superhero satire with remarkable detail.",
    tier: 3,
  },
  {
    slug: "four-knights-of-the-apocalypse",
    displayTitle: "Four Knights of the Apocalypse",
    anilistIds: [130386],
    authorName: DEFAULT_AUTHOR,
    creators: "Nakaba Suzuki",
    publication: "Weekly Shonen Magazine · Ongoing",
    headline: "Four Knights of the Apocalypse: Sequel Guide, Arc Map & K Manga Links",
    premise:
      "Raised quietly atop God's Finger with his grandfather, optimistic boy Percival sets out after tragedy strikes—soon learning King Arthur's Camelot knights hunt him as one of the prophetic Four Knights of the Apocalypse.",
    editorialTake:
      "Unlike heavy fan-service sequels, Percival's earnest road-trip energy makes the early chapters feel fresh while Suzuki's crisp fantasy linework and crisp battle panelling carry returning Seven Deadly Sins callbacks smoothly. Newcomers follow easily, though original Sins readers catch way more emotional payoff.",
    personalNote:
      "Reviewed by Mehak Iqbal: Liones' reunion with Tristan and Lancelot around Chapters 50–70 turns a lighthearted quest into genuine Arthurian stakes.",
    arcs: [
      { name: "Echo Gorge & Sistana Journey", chapters: "Ch. 1–46", note: "Percival forms his traveling party toward Liones." },
      { name: "Kingdom of Liones & Demon Realm", chapters: "Ch. 47–128", note: "Four Knights unite and confront Camelot's Chaos knights." },
      { name: "Time Skip & Annwfyn Arena", chapters: "Ch. 129–Ongoing", note: "Two-year leap and escalating Camelot tournament." },
    ],
    startHere:
      "Start at Chapter 1 (or jump in after Season 1–2 anime around Chapter 77–128); finishing The Seven Deadly Sins first helps but isn't mandatory.",
    statusHistory:
      "Ongoing weekly in Kodansha's Weekly Shonen Magazine since January 2021 with over 200 chapters.",
    simulpubGuide:
      "Read weekly in English on Kodansha K Manga, with print and digital volumes from Kodansha USA.",
    ifYouLike: [
      { title: "Shangri-La Frontier", slug: "/manga/shangri-la-frontier-122063" },
      { title: "One Piece", slug: "/manga/one-piece-30013" },
      { title: "Legal Manga Simulpub Guide", slug: "/guides/official-manga-simulpub-guide-2026" },
    ],
    metaDescription: "Four Knights of the Apocalypse manga guide: premise, review, arc map, Seven Deadly Sins ties and K Manga links.",
    shortBlurb: "A sequel to The Seven Deadly Sins following Percival and a prophecy about four knights.",
    tier: 3,
  },
  {
    slug: "choujin-x",
    displayTitle: "Choujin X",
    anilistIds: [126693],
    authorName: DEFAULT_AUTHOR,
    creators: "Sui Ishida",
    publication: "Tonari no Young Jump · Ongoing (Irregular)",
    headline: "Choujin X: Sui Ishida's Return, Powers & Tonari no Young Jump Guide",
    premise:
      "Living in a fractured prefecture overrun by superhuman mutants called Choujin, meek student Tokio Kurohara injects an emergency Choujin serum alongside his heroic best friend Azuma—transforming into a bizarre vulture-like beast and drawing Yamato Mori's attention.",
    editorialTake:
      "Ishida visibly thrives on Tonari no Young Jump's unhurried digital schedule: expressive anatomical brushwork shifts from loose dark comedy into haunting body-horror spreads. Tokio's quiet insecurity vs. Azuma's rigid pride avoids clone tropes from Tokyo Ghoul, though irregular chapter drops require patience.",
    personalNote:
      "Reviewed by Mehak Iqbal: The Sink/Island training arc and Tower confrontation showcase Ishida drawing with more creative freedom than ever before.",
    arcs: [
      { name: "Yamato Awakening & Sink Arc", chapters: "Ch. 1–24", note: "Tokio unlocks Vulture powers and clashes with Moon Beast." },
      { name: "Tower of Mourning & Opium War", chapters: "Ch. 25–42", note: "Three-way showdown over Choujin Zora's prophecy." },
      { name: "Iwato Time Skip & Tower Assault", chapters: "Ch. 43–Ongoing", note: "Tokio returns stronger for the final clash against Zora." },
    ],
    startHere:
      "Start at Chapter 1—Choujin X has no anime yet and stands completely independent from Tokyo Ghoul.",
    statusHistory:
      "Ongoing on Shueisha's Tonari no Young Jump since May 2021, releasing at Ishida's irregular pace without rigid weekly deadlines.",
    simulpubGuide:
      "Read official English chapters free on MANGA Plus and Viz Shonen Jump; print volumes from Viz Media.",
    ifYouLike: [
      { title: "Tokyo Ghoul", slug: "/manga/tokyo-ghoul-63327" },
      { title: "Chainsaw Man", slug: "/manga/chainsaw-man-105778" },
      { title: "Jujutsu Kaisen", slug: "/manga/jujutsu-kaisen-101517" },
    ],
    metaDescription: "Choujin X manga guide: Sui Ishida's post-Tokyo Ghoul series, premise, arc map and free MANGA Plus reading links.",
    shortBlurb: "From the creator of Tokyo Ghoul, a story of extraordinary people called Choujin in modern Tokyo.",
    tier: 3,
  },
  {
    slug: "infinite-mage",
    displayTitle: "Infinite Mage",
    anilistIds: [161048],
    authorName: DEFAULT_AUTHOR,
    creators: "Kim Chi-woo (novel), Kiraz (story), Themis & Aditi / REDICE Studio (art)",
    publication: "KakaoPage / Tapas · Ongoing",
    headline: "Infinite Mage Manhwa Guide: Magic Math System, Academy Arcs & Tapas Links",
    premise:
      "Born to humble hunters after being abandoned in the woods, self-taught commoner Shirone discovers a rare talent for visualizing mana formulas—winning entry to an elite royal magic academy where arrogant nobles try every dirty trick to keep commoners out.",
    editorialTake:
      "Instead of lazy instant-OP blasts, Shirone builds spells through clear optical/spatial principles (spirit zones, photon velocity, Photon Cannon timing), turning academy exams into genuinely clever tactical showcases. Early chapters take a bit of time establishing his childhood before Alpheas Academy heats up.",
    personalNote:
      "Reviewed by Mehak Iqbal: Watching Shirone unlock 'Immortal Function' during the graduation/beam showcase turns dry mana theory into electric shonen payoff.",
    arcs: [
      { name: "Creas Forest & Photon Awakening", chapters: "Ep. 1–28", note: "Shirone leaves his adoptive parents and learns spirit zones." },
      { name: "Alpheas Magic Academy & Amy", chapters: "Ep. 29–75", note: "Commoner-noble class rivalries and Immortal Function." },
      { name: "Kergo Ruins & Heaven's Island", chapters: "Ep. 76–Ongoing", note: "Field expeditions, Miro mysteries, and Archmage politics." },
    ],
    startHere:
      "Start at Episode 1 on Tapas; zero prior novel familiarity needed.",
    statusHistory:
      "Ongoing weekly in South Korea on KakaoPage and officially serialized in English on Tapas (Season 2 running with Aditi on art).",
    simulpubGuide:
      "Read licensed English chapters via Tapas (Wait-Until-Free unlocked daily).",
    ifYouLike: [
      { title: "The Beginning After the End", slug: "/manga/the-beginning-after-the-end-108341" },
      { title: "Where to Read Korean Manhwa Legally", slug: "/guides/where-to-legally-read-korean-manhwa-guide" },
      { title: "Tower of God", slug: "/manga/tower-of-god-85143" },
    ],
    metaDescription: "Infinite Mage manhwa guide: premise, review, academy arc map and where to read officially on Tapas.",
    shortBlurb: "A commoner with a rare gift for magic climbs through a world ruled by class and power.",
    tier: 3,
  },
  {
    slug: "im-the-max-level-newbie",
    displayTitle: "I'm the Max-Level Newbie",
    anilistIds: [137280],
    authorName: DEFAULT_AUTHOR,
    creators: "Maslow (novel), WAN.Z & swingbat / REDICE Studio (art)",
    publication: "LINE Webtoon / Tappytoon · Ongoing",
    headline: "I'm the Max-Level Newbie: Tower Mechanics, REDICE Art & WEBTOON Guide",
    premise:
      "When the notoriously brutal VR game Tower of Trials becomes real—threatening Earth with extinction unless players clear all floors—washed-up streamer Kang Jinhyuk realizes he is the sole person alive who actually beat every floor over 11 years.",
    editorialTake:
      "Pure pragmatic progression fantasy: Jinhyuk doesn't grind honestly—he exploits hidden NPC triggers, steals S-class artifacts before guilds notice, and turns impossible floor rules inside out with REDICE's crisp action paneling. Read it for clever gamer exploits; skip it if invincible leads bore you.",
    personalNote:
      "Reviewed by Mehak Iqbal: Jinhyuk's ruthless auction-style negotiations with Demon Kings and floor guardians make him way funnier than stoic regressor leads.",
    arcs: [
      { name: "Tutorial & Hidden Floor Exploits", chapters: "Ep. 1–45", note: "Jinhyuk claims the Eye of Truth and first unique artifacts." },
      { name: "Guild Wars & Vampire Territory", chapters: "Ep. 46–120", note: "Teresa joins and Jinhyuk outmaneuvers Demon Lord alliances." },
      { name: "Upper Floors & Celestial Clashes", chapters: "Ep. 121–Ongoing", note: "Higher-floor trials and inter-realm threats escalate." },
    ],
    startHere:
      "Start at Episode 1 on LINE Webtoon or Tappytoon.",
    statusHistory:
      "Ongoing weekly on Naver Webtoon (Fridays) and licensed in English on LINE Webtoon and Tappytoon.",
    simulpubGuide:
      "Read legally weekly on LINE Webtoon and Tappytoon (daily free passes + Fast Pass).",
    ifYouLike: [
      { title: "Solo Leveling", slug: "/manga/solo-leveling-105398" },
      { title: "Omniscient Reader", slug: "/manga/omniscient-reader-119257" },
      { title: "Where to Read Manhwa Legally", slug: "/guides/where-to-legally-read-korean-manhwa-guide" },
    ],
    metaDescription: "I'm the Max-Level Newbie manhwa guide: premise, review, floor arc map and official WEBTOON links.",
    shortBlurb: "A top-level player restarts at the beginning with an expert's knowledge.",
    tier: 3,
  },
  {
    slug: "tower-of-god",
    displayTitle: "Tower of God",
    anilistIds: [85143],
    authorName: DEFAULT_AUTHOR,
    creators: "SIU",
    publication: "LINE Webtoon · Season 3 Complete / Break Before Season 4",
    headline: "Tower of God: Floors 1–Season 3 Map, Season 2 Cutoff & Hiatus Status",
    premise:
      "Bam enters a mysterious Tower containing sprawling worlds on every floor simply to chase Rachel, the only friend he knew in the dark—forcing him through lethal Floor Administrator tests shaped by Ten Great Families politics.",
    editorialTake:
      "SIU's worldbuilding scope is unmatched in webtoons: each floor functions like an independent ecosystem with game-like rules and centuries-old betrayals. Early floors stay lean and tense, whereas late Season 3 wars sprawl across huge casts. Expect seasonal hiatuses—Season 3 wrapped in early 2025 ahead of Season 4.",
    personalNote:
      "Reviewed by Mehak Iqbal: The Hell Train and Floor of Death stretch (Season 2 Ch. 111–260) unlocks Bam's true lore and remains peak Tower of God.",
    arcs: [
      { name: "Season 1: Floor of Tests", chapters: "S1 Ep. 0–78", note: "Bam meets Khun and Rak through Rachel's betrayal." },
      { name: "Season 2: Workshop & Hell Train", chapters: "S2 Ep. 1–337", note: "Jue Viole Grace era, Name Hunt, and Hidden Floor." },
      { name: "Season 3: Nest & Sprout War", chapters: "S3 Ep. 1–235", note: "FUG alliance, Lo Po Bia vs. Po Bidau war, and S3 finale." },
    ],
    startHere:
      "Anime Season 2 adapts through Season 2 Episode 110; continue at Season 2 Episode 111 (Hell Train prelude).",
    statusHistory:
      "Season 3 concluded in February 2025; SIU shifted into the Urek Mazino spin-off and break preparation ahead of main Season 4.",
    simulpubGuide:
      "Read every Season 1–3 chapter free on LINE Webtoon; print graphic novels published by Wattpad WEBTOON Book Group.",
    ifYouLike: [
      { title: "Tower of God Complete Reading Order", slug: "/guides/tower-of-god-complete-reading-order-and-lore-guide" },
      { title: "Omniscient Reader", slug: "/manga/omniscient-reader-119257" },
      { title: "Hunter x Hunter", slug: "/manga/hunter-x-hunter-30026" },
    ],
    metaDescription: "Tower of God manhwa guide: premise, Season 2 cutoff (S2 Ep. 111), Season 3 break status and WEBTOON links.",
    shortBlurb: "A boy climbs a vast tower after the girl who was his whole world, one rule-bound floor at a time.",
    tier: 3,
  },
  {
    slug: "the-beginning-after-the-end",
    displayTitle: "The Beginning After the End",
    anilistIds: [108341],
    authorName: DEFAULT_AUTHOR,
    creators: "TurtleMe (novel), Fuyuki23 & later artists (webcomic)",
    publication: "Tapas · Ongoing",
    headline: "The Beginning After the End: Reincarnation Fantasy, Arc Map & Tapas Guide",
    premise:
      "Lonely former King Grey is reincarnated into a magic-filled world as Arthur Leywin—vowing to cherish loving parents and companions this time while hiding an adult warrior's instincts as continental war looms.",
    editorialTake:
      "What lifts TBATE over cookie-cutter isekai is genuine family warmth: Arthur's bond with Reynolds, Alice, and sister Ellie anchors the story before tournament and Alacryan war stakes hit. Polished color art and accessible magic progression make it a standout Tapas flagship.",
    personalNote:
      "Reviewed by Mehak Iqbal: Watching Xyrus Academy give way to Epheotus training raises the stakes drastically—avoid late-season spoilers before catching up on Tapas.",
    arcs: [
      { name: "Childhood & Adventurer Note", chapters: "Ep. 1–85", note: "Arthur learns quad-element magic and meets Tessia & Sylvia." },
      { name: "Xyrus Academy Crisis", chapters: "Ep. 86–138", note: "Academy attack and continental tension erupts." },
      { name: "Epheotus & Continental War", chapters: "Ep. 139–Ongoing", note: "Asura training and war against Vritra Scythes." },
    ],
    startHere:
      "Start at Episode 1 on Tapas (the anime adaptation covers only opening childhood chapters).",
    statusHistory:
      "Ongoing on Tapas following artist transitions and seasonal breaks between war arcs.",
    simulpubGuide:
      "Read licensed English chapters on Tapas; collected physical volumes published by Yen Press (Ize Press).",
    ifYouLike: [
      { title: "Infinite Mage", slug: "/manga/infinite-mage-161048" },
      { title: "Mushoku / Fantasy Manhwa Guide", slug: "/guides/where-to-legally-read-korean-manhwa-guide" },
      { title: "Solo Leveling", slug: "/manga/solo-leveling-105398" },
    ],
    metaDescription: "The Beginning After the End manhwa guide: premise, review, arc map and official Tapas reading links.",
    shortBlurb: "A lonely king is reborn in a magical world and tries to do better with a second chance.",
    tier: 3,
  },
  {
    slug: "horimiya",
    displayTitle: "Horimiya",
    anilistIds: [72451],
    authorName: DEFAULT_AUTHOR,
    creators: "HERO (story), Daisuke Hagiwara (art)",
    publication: "Monthly GFantasy · Concluded (125+ Chapters)",
    headline: "Horimiya Manga Guide: Complete Slice-of-Life Romance & Missing Anime Chapters",
    premise:
      "Popular high schooler Kyoko Hori secretly spends her afternoons cooking and babysitting her little brother, while quiet loner Izumi Miyamura hides tattoos and piercings under his uniform—until a chance accident exposes both secrets.",
    editorialTake:
      "A low-drama romance that actually cares about daily life after the confession instead of dragging out misunderstandings for 200 chapters. Hagiwara's clean character expressions keep both the main couple and side friendships comforting and funny. Skip it only if you need heavy angst.",
    personalNote:
      "Reviewed by Mehak Iqbal: Even if you watched Horimiya: The Missing Pieces, reading from Volume 1 catches small domestic chapters between Hori's family and Miyamura that still shine.",
    arcs: [
      { name: "Secret Identity & Confession", chapters: "Ch. 1–37", note: "Hori and Miyamura bond and start dating early." },
      { name: "Ensemble Friendships & Graduation", chapters: "Ch. 38–122", note: "Student council stories leading to high school graduation." },
    ],
    startHere:
      "Start at Chapter 1—Hagiwara's 16-volume run is short, complete, and skips zero charm.",
    statusHistory:
      "Concluded in Square Enix's Monthly GFantasy in March 2021 (16 main volumes + Vol. 17 bonus).",
    simulpubGuide:
      "Read legally via Manga UP! and collect physical/digital Volumes 1–17 from Yen Press.",
    ifYouLike: [
      { title: "Spy x Family", slug: "/manga/spy-x-family-108556" },
      { title: "Dandadan", slug: "/manga/dandadan-132029" },
      { title: "The Apothecary Diaries", slug: "/manga/the-apothecary-diaries-98529" },
    ],
    metaDescription: "Horimiya manga guide: premise, review, complete 16-volume arc map and official Yen Press links.",
    shortBlurb: "Two classmates with hidden sides discover each other in a gentle, patient romance.",
    tier: 3,
  },
  {
    slug: "the-promised-neverland",
    displayTitle: "The Promised Neverland",
    anilistIds: [87423],
    authorName: DEFAULT_AUTHOR,
    creators: "Kaiu Shirai (story), Posuka Demizu (art)",
    publication: "Weekly Shonen Jump · Concluded 2020 (181 Chapters)",
    headline: "The Promised Neverland: Complete 181-Chapter Guide & Why to Read Beyond Season 1",
    premise:
      "Orphans Emma, Norman, and Ray enjoy idyllic days inside Grace Field House under caring 'Mama' Isabella—until a forgotten toy reveals the terrifying truth behind the orphanage walls, sparking a desperate battle of wits to escape alive.",
    editorialTake:
      "Grace Field House is one of Weekly Shonen Jump's tautest escape thrillers, powered by psychological bluffs and Demizu's eerie storybook art. Later arcs shift toward action and rush toward the finale, yet reading Chapters 38+ still delivers Goldy Pond and the real ending skipped by Anime Season 2.",
    personalNote:
      "Reviewed by Mehak Iqbal: If Anime Season 2 disappointed you, pick up immediately at Chapter 38—Goldy Pond alone fixes why everyone fell in love with this series.",
    arcs: [
      { name: "Grace Field Escape", chapters: "Ch. 1–37", note: "Mind games against Mama Isabella inside the orphanage." },
      { name: "Promised Forest & Goldy Pond", chapters: "Ch. 38–96", note: "Hunting-ground survival completely cut from Season 2 anime." },
      { name: "Seven Walls & Demon Capital Finale", chapters: "Ch. 97–181", note: "Emma seeks a new promise to free all cattle children." },
    ],
    startHere:
      "Anime Season 1 ends at Chapter 37; ignore Season 2 and start directly at Chapter 38 (Volume 5).",
    statusHistory:
      "Concluded in Weekly Shonen Jump in June 2020 at 181 chapters (20 volumes).",
    simulpubGuide:
      "Complete archive readable via Viz Shonen Jump and MANGA Plus; complete 20-volume Box Set from Viz Media.",
    ifYouLike: [
      { title: "Attack on Titan", slug: "/manga/attack-on-titan-53390" },
      { title: "Monster", slug: "/manga/monster-30001" },
      { title: "Tokyo Ghoul", slug: "/manga/tokyo-ghoul-63327" },
    ],
    metaDescription: "The Promised Neverland manga guide: premise, Goldy Pond cutoff (Chapter 38), 181-chapter map and Viz links.",
    shortBlurb: "Orphans at a seemingly perfect home uncover its dark purpose and plan their escape.",
    tier: 3,
  },
  {
    slug: "goodnight-punpun",
    displayTitle: "Goodnight Punpun",
    anilistIds: [34632],
    authorName: DEFAULT_AUTHOR,
    creators: "Inio Asano",
    publication: "Weekly Young Sunday / Big Comic Spirits · Concluded (147 Chapters)",
    headline: "Goodnight Punpun: Literary Seinen Guide, Content Notes & Viz Omnibus Links",
    premise:
      "Drawn as a simple bird-shaped doodle inside hyper-detailed photographic Tokyo neighborhoods, Punpun Onodera grows from elementary school into bitter adulthood amid fractured family trauma, obsessive first love, and grinding existential dread.",
    editorialTake:
      "Inio Asano's visual contrast makes Punpun simultaneously absurd and painfully universal, capturing depression, shame, and codependency without easy redemption. It is uncompromising, brilliantly drawn literary seinen—and emotionally brutal. Content warning: graphic abuse, suicide themes, and psychological distress.",
    personalNote:
      "Reviewed by Mehak Iqbal: Read Punpun slowly and never treat it as casual escapism—the tonal realism from middle school into the Pegasus/Aiko stretch lingers long after the final volume.",
    arcs: [
      { name: "Elementary & Middle School", chapters: "Ch. 1–50", note: "Childhood innocence, family collapse, and Aiko promise." },
      { name: "High School & Early Twenties", chapters: "Ch. 51–95", note: "Isolation, Uncle Yuichi's shadow, and drifting adulthood." },
      { name: "Reunion & Final Collapse", chapters: "Ch. 96–147", note: "Punpun and Aiko's fateful flight across Japan." },
    ],
    startHere:
      "Start at Volume 1 (no anime exists; collected cleanly across 7 Viz Signature 2-in-1 omnibuses).",
    statusHistory:
      "Concluded in Shogakukan's Big Comic Spirits in 2013 at 147 chapters (13 Japanese volumes / 7 English omnibuses).",
    simulpubGuide:
      "Available in English via Crunchyroll Manga (US/Canada Dec 2026) and print 2-in-1 omnibuses from Viz Media.",
    ifYouLike: [
      { title: "Crunchyroll Manga Dec 2026 Expansion", slug: "/guides/crunchyroll-manga-december-2026-expansion-print-releases" },
      { title: "Monster", slug: "/manga/monster-30001" },
      { title: "Tokyo Ghoul", slug: "/manga/tokyo-ghoul-63327" },
    ],
    metaDescription: "Goodnight Punpun manga guide: premise, review, content warnings, 147-chapter map and Viz / Crunchyroll links.",
    shortBlurb: "A cartoon-bird boy grows up in a realistic world, in a heavy, honest coming-of-age story.",
    tier: 3,
  },

  // =========================================================================
  // ADDITIONAL CURATED ORIGINALS & EXISTING BESPOKE CATALOG PRESERVED
  // =========================================================================
  {
    slug: "gachiakuta",
    displayTitle: "Gachiakuta",
    anilistIds: [148421],
    authorName: DEFAULT_AUTHOR,
    creators: "Kei Urana (art & story), Hideyoshi Andou (graffiti design)",
    publication: "Weekly Shonen Magazine · Ongoing",
    headline: "Gachiakuta: Trash-Powered Vital Instruments, Street Art & Cleaner Arcs",
    premise:
      "Framed for his adoptive father's murder in a spotless floating city, slum-born Rudo is cast down into the toxic Abyss—discovering his knack for caring for discarded tools lets him awaken living weapons called Vital Instruments.",
    editorialTake:
      "Urana's chunky ink silhouettes and Andou's authentic street graffiti give Gachiakuta an electric visual identity rare in shonen. Turning discarded junk into treasured personal weapons backs up sharp themes about waste and class.",
    personalNote:
      "Reviewed by Mehak Iqbal: Rudo joining the Cleaners' headquarters and learning how treasured objects hold soul hooked me instantly.",
    arcs: [
      { name: "Sphere Exile & Cleaners Initiation", chapters: "Ch. 1–42", note: "Rudo learns his gloves' power and battles Trash Beasts." },
      { name: "Raider Infiltration & Canvas Town", chapters: "Ch. 43–100+", note: "Clashes with Zodyl's Raiders and Watchman Series secrets." },
    ],
    startHere: "Start at Chapter 1 on K Manga.",
    statusHistory: "Ongoing weekly in Kodansha's Weekly Shonen Magazine since February 2022.",
    simulpubGuide: "Read weekly on Kodansha K Manga; print volumes published by Kodansha USA.",
    ifYouLike: [
      { title: "Chainsaw Man", slug: "/manga/chainsaw-man-105778" },
      { title: "Four Knights of the Apocalypse", slug: "/manga/four-knights-of-the-apocalypse-130386" },
    ],
    metaDescription: "Gachiakuta manga guide: premise, review, Cleaners arc map and official K Manga reading links.",
    shortBlurb: "An exiled slum boy awakens trash-powered weapons in a gritty shonen battle series.",
    tier: 1,
  },
  {
    slug: "hero-eden",
    displayTitle: "Hero Eden",
    anilistIds: [900001],
    authorName: DEFAULT_AUTHOR,
    creators: "Rokeem",
    publication: "Authorized Webtoon Release · Ongoing",
    headline: "Hero Eden: Dystopian Rebellion and Superhero Awakenings",
    premise:
      "In the dystopian state of Panthera following nuclear fallout, cybernetic enforcers execute surviving superheroes. Quiet teen Eden wants a peaceful life—until a rare Soma Awakening unlocks his dormant powers.",
    editorialTake:
      "Rokeem pairs gritty urban atmosphere with kinetic fight choreography and sharp questions about heroism under authoritarian rule. Recommended for fans of fast underdog awakenings.",
    personalNote: "Reviewed by Mehak Iqbal: Eden's early Soma awakening battles showcase clean webtoon action pacing.",
    arcs: [{ name: "Panthera Awakening", chapters: "Ep. 1–Ongoing", note: "Eden enters the underground resistance." }],
    startHere: "Start at Episode 1 on authorized webtoon platforms.",
    statusHistory: "Ongoing authorized digital webtoon serialization.",
    simulpubGuide: "Available digitally on authorized webtoon platforms.",
    ifYouLike: [{ title: "Ordeal", slug: "/manga/ordeal-900005" }, { title: "Eleceed", slug: "/manga/eleceed-106929" }],
    metaDescription: "Hero Eden webtoon guide: premise, review and authorized digital reading details.",
    shortBlurb: "A sci-fi action webtoon about awakening dormant powers under cybernetic tyranny.",
    tier: 3,
  },
  {
    slug: "deor",
    displayTitle: "Deor",
    anilistIds: [900002],
    authorName: DEFAULT_AUTHOR,
    creators: "J.oori",
    publication: "LINE Webtoon · Concluded (116 Episodes)",
    headline: "Deor: Magicless Tactics Against Demonic Hordes",
    premise:
      "In a kingdom where every noble commands magius to fight demonic hordes, Prince Deor is born completely magicless—forcing him to outwit court sabotage and monsters through chemistry, traps, and tactical grit.",
    editorialTake:
      "J.oori delivers tense court intrigue and desperate battles where tactical brainpower outsmarts raw magic across a tightly concluded 116-episode run.",
    personalNote: "Reviewed by Mehak Iqbal: Watching Deor trap overwhelming mages using chemical prep makes every encounter tense.",
    arcs: [{ name: "Complete Dark Fantasy Saga", chapters: "Ep. 1–116", note: "Full completed 116-episode run." }],
    startHere: "Start at Episode 1 on LINE Webtoon.",
    statusHistory: "Concluded in full at 116 episodes.",
    simulpubGuide: "Complete series available legally on LINE Webtoon.",
    ifYouLike: [{ title: "Where to Read Korean Manhwa Legally", slug: "/guides/where-to-legally-read-korean-manhwa-guide" }],
    metaDescription: "Deor webtoon guide: premise, review, complete 116-episode run and WEBTOON links.",
    shortBlurb: "A magicless prince uses chemistry and tactics to outwit monsters and court rivals.",
    tier: 3,
  },
  {
    slug: "covenant",
    displayTitle: "Covenant",
    anilistIds: [900003],
    authorName: DEFAULT_AUTHOR,
    creators: "LySandra Vuong (explodikid)",
    publication: "LINE Webtoon / Oni Press · Ongoing",
    headline: "Covenant: Gunslinging Exorcists & Urban Demon Warfare",
    premise:
      "Deadly exorcist Ezra—chosen by the Archangel Gabriel despite harboring zero faith—is assigned to guard haunted college student Sunny against ancient demons and church conspiracies.",
    editorialTake:
      "Stylish character design, heavy firearms, and gothic exorcism folklore blend cleanly under Vuong's kinetic action paneling.",
    personalNote: "Reviewed by Mehak Iqbal: Ezra and Sunny's dry banter balances the dark church mystery smoothly.",
    arcs: [{ name: "Guardian Covenant", chapters: "Ep. 1–Ongoing", note: "Ezra protects Sunny while uncovering cathedral secrets." }],
    startHere: "Start at Episode 1 on LINE Webtoon or Oni Press print volumes.",
    statusHistory: "Serialized on WEBTOON Originals with print graphic novels by Oni Press.",
    simulpubGuide: "Read digitally on LINE Webtoon or physical editions via Oni Press.",
    ifYouLike: [{ title: "Chainsaw Man", slug: "/manga/chainsaw-man-105778" }],
    metaDescription: "Covenant webcomic guide: premise, review and official WEBTOON / Oni Press links.",
    shortBlurb: "A faithless, gunslinging exorcist guards a haunted college student against demonic conspiracies.",
    tier: 3,
  },
  {
    slug: "steel-covenant",
    displayTitle: "Steel Covenant",
    anilistIds: [900004],
    authorName: DEFAULT_AUTHOR,
    creators: "Lexiang Animation",
    publication: "Authorized Digital Manhua · Ongoing",
    headline: "Steel Covenant: Post-Apocalyptic Mecha Battles",
    premise:
      "Three centuries after civilization fell, debt-burdened cadet Qiao An accidentally synchronizes with multiple legendary combat armors, monetizing his overpowered mecha rigs across ruined wastelands.",
    editorialTake:
      "Pragmatic armor engineering and fast mecha clashes give Steel Covenant snappy progression fantasy pacing.",
    personalNote: "Reviewed by Mehak Iqbal: Qiao An treating legendary battle armor like debt-relief gear keeps the humor grounded.",
    arcs: [{ name: "Battle Armor Syncs", chapters: "Ch. 1–Ongoing", note: "Academy demotion to multi-rig mercenary battles." }],
    startHere: "Start at Chapter 1 on authorized digital manhua platforms.",
    statusHistory: "Ongoing authorized weekly digital manhua serialization.",
    simulpubGuide: "Available via authorized digital manhua distributors.",
    ifYouLike: [{ title: "Shangri-La Frontier", slug: "/manga/shangri-la-frontier-122063" }],
    metaDescription: "Steel Covenant manhua guide: premise, review and authorized digital release details.",
    shortBlurb: "A debt-ridden mecha cadet syncs with multiple legendary battle armors in a ruined world.",
    tier: 3,
  },
  {
    slug: "ordeal",
    displayTitle: "Ordeal",
    anilistIds: [900005],
    authorName: DEFAULT_AUTHOR,
    creators: "Brent Bristol",
    publication: "LINE Webtoon · Ongoing",
    headline: "Ordeal: Solar Talents & Kimyo Martial Arts Battles",
    premise:
      "In a world of superhuman Kimyos wielding 'Talents,' martial artist Che seeks vengeance after his mentor's brutal murder—inheriting the legendary solar Talent Ilios.",
    editorialTake:
      "Brent Bristol's expressive hand-drawn action, tropical Caribbean atmosphere, and escalating shonen martial arts tournaments make Ordeal one of WEBTOON's strongest battle originals.",
    personalNote: "Reviewed by Mehak Iqbal: Every Ilios solar flame spread hits like classic big-three shonen at peak hype.",
    arcs: [{ name: "Ilios Inheritance & Kimyo Underworld", chapters: "Ep. 1–Ongoing", note: "Che avenges his master and enters Kimyo wars." }],
    startHere: "Start at Episode 1 on LINE Webtoon.",
    statusHistory: "Ongoing weekly Fridays on WEBTOON Originals.",
    simulpubGuide: "Read official episodes weekly on LINE Webtoon.",
    ifYouLike: [{ title: "Eleceed", slug: "/manga/eleceed-106929" }, { title: "Hero Eden", slug: "/manga/hero-eden-900001" }],
    metaDescription: "Ordeal webtoon guide: Brent Bristol's action epic premise, review and WEBTOON links.",
    shortBlurb: "A martial artist inherits the god-tier solar Talent Ilios to fight the treacherous Kimyo underworld.",
    tier: 3,
  },
  ...CRAWLED_EDITORIAL_PART_1,
  ...CRAWLED_EDITORIAL_PART_2,
];

export const CURATED_BY_SLUG: Record<string, CuratedSeriesEntry> = Object.fromEntries(
  CURATED_SERIES_LIST.map((entry) => [entry.slug, entry])
);

export const CURATED_ID_TO_SLUG: Record<number, string> = (() => {
  const map: Record<number, string> = {};
  for (const entry of CURATED_SERIES_LIST) {
    for (const id of entry.anilistIds) {
      map[id] = entry.slug;
    }
  }
  return map;
})();

const SLUG_ALIASES: Record<string, string> = {
  "demon-slayer-kimetsu-no-yaiba": "demon-slayer",
  "jojos-bizarre-adventure-part-7steel-ball-run": "steel-ball-run",
  "jojos-bizarre-adventure-part-7-steel-ball-run": "steel-ball-run",
  "tokyo-ghoulre": "tokyo-ghoul",
  "tokyo-ghoul-re": "tokyo-ghoul",
  "omniscient-readers-viewpoint": "omniscient-reader",
  "frieren-beyond-journeys-end": "frieren",
  "fullmetal-alchemist-brotherhood": "fullmetal-alchemist",
  "the-library-needs-a-witch": "doseogwaneneun-manyeoga-piryohada",
  "my-youth-romantic-comedy-is-wrong-as-i-expected-monologue": "yahari-ore-no-seishun-love-come-wa-machigatteiru-monologue",
  "oregairu": "yahari-ore-no-seishun-love-come-wa-machigatteiru-monologue",
  "jujutsu-kaisen-0-tokyo-toritsu-jujutsu-koutou-senmon-gakkou": "jujutsu-kaisen-0",
  "dgrayman": "dgray-man",
};

export function findCuratedSeries(slugOrTitle?: string | null, id?: number | null): CuratedSeriesEntry | null {
  if (id && CURATED_ID_TO_SLUG[id]) {
    return CURATED_BY_SLUG[CURATED_ID_TO_SLUG[id]] || null;
  }
  if (!slugOrTitle) return null;
  const clean = slugOrTitle.toLowerCase().replace(/-\d+$/, "").trim();
  const resolvedSlug = SLUG_ALIASES[clean] || clean;
  if (CURATED_BY_SLUG[resolvedSlug]) return CURATED_BY_SLUG[resolvedSlug];
  const trailingId = slugOrTitle.match(/-(\d+)$/)?.[1];
  if (trailingId && CURATED_ID_TO_SLUG[Number(trailingId)]) {
    return CURATED_BY_SLUG[CURATED_ID_TO_SLUG[Number(trailingId)]] || null;
  }
  return null;
}
