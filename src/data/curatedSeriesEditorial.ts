import { CRAWLED_EDITORIAL_PART_1 } from "./crawledEditorialPart1";
import { CRAWLED_EDITORIAL_PART_2 } from "./crawledEditorialPart2";
import { CRAWLED_EDITORIAL_PART_3 } from "./crawledEditorialPart3";
import { CRAWLED_EDITORIAL_PART_4 } from "./crawledEditorialPart4";
import { CRAWLED_EDITORIAL_PART_5 } from "./crawledEditorialPart5";
import { CRAWLED_EDITORIAL_PART_6 } from "./crawledEditorialPart6";
import { CRAWLED_EDITORIAL_PART_7 } from "./crawledEditorialPart7";
import { CRAWLED_EDITORIAL_PART_8 } from "./crawledEditorialPart8";
import { CRAWLED_EDITORIAL_PART_9 } from "./crawledEditorialPart9";
import { CRAWLED_EDITORIAL_PART_10 } from "./crawledEditorialPart10";
import { CRAWLED_EDITORIAL_PART_11 } from "./crawledEditorialPart11";
import { CRAWLED_EDITORIAL_PART_12 } from "./crawledEditorialPart12";
import { CRAWLED_EDITORIAL_PART_13 } from "./crawledEditorialPart13";
import { CRAWLED_EDITORIAL_PART_14 } from "./crawledEditorialPart14";
import { CRAWLED_EDITORIAL_PART_15 } from "./crawledEditorialPart15";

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
  keywords?: string[]; // Targeted ranking keywords for <meta name="keywords"> and schema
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
    headline: "One Piece Manga Review: Worldbuilding Payoffs, Arc Map & Where to Read",
    premise:
      "Monkey D. Luffy sets sail from the sleepy East Blue in a small wooden dinghy, chasing the legendary One Piece left behind by executed Pirate King Gold Roger. Blessed—and cursed—with a rubber body after eating a Devil Fruit, Luffy recruits misfits, outcasts, and dreamers to form the Straw Hat Pirates.\n\nEach island they reach operates like its own miniature world with strange geography, corrupt rulers, and local tragedies. Beneath the slapstick brawls and goofy shipboard meals, however, lies a centuries-old conspiracy tied to the erased Void Century and the World Government's deepest secrets.",
    editorialTake:
      "Few long-running shonen survive past volume thirty without collapsing under retcons, yet Eiichiro Oda plays the longest game in comics. Throwaway jokes from early East Blue chapters—a whale's scar, a silhouette, an offhand name—quietly become load-bearing pillars twenty years later. When a flashback finally clicks into place, it feels earned rather than improvised.\n\nThat ambition comes with real friction, though. Mid-to-late arcs like Dressrosa and Wano sprawl across dozens of side characters, splitting the crew for years at a time. Modern pages are packed edge-to-edge with cramped reaction shots and tiny speech bubbles, and Oda's female character designs often lean heavily into exaggerated hourglass proportions.\n\nRead it if you want towering emotional payoffs, tear-jerking backstories, and a pirate adventure that genuinely gets stranger and richer over time. Skip it if you prefer lean, minimalist paneling or lose patience when a single island battle takes two real-world years to wrap up.",
    personalNote:
      "Water 7 and Enies Lobby (Chapters 322–441) is the stretch where I stopped reading One Piece casually and started guarding Sunday mornings. Watching the crew fracture over the Going Merry before standing together on the courthouse roof still hits harder on a reread, especially once Egghead's Void Century truths settle in.",
    arcs: [
      { name: "East Blue Saga", chapters: "Ch. 1–100", note: "The original five Straw Hats assemble across quirky island stops before crossing Reverse Mountain into the treacherous Grand Line." },
      { name: "Alabasta & Skypiea Sagas", chapters: "Ch. 101–302", note: "Luffy challenges his first Warlord in Alabasta before riding a knock-up stream toward sky islands holding Void Century clues." },
      { name: "Water 7 & Summit War", chapters: "Ch. 303–597", note: "A heartbreaking CP9 rescue mission, the devastating Sabaody split, and Luffy's desperate dash through Impel Down and Marineford." },
      { name: "Four Emperors (Wano)", chapters: "Ch. 654–1057", note: "Years of pirate-samurai alliance building boil over into the chaotic, multi-front night raid atop Kaido's Onigashima fortress." },
      { name: "Final Saga (Egghead & Elbaph)", chapters: "Ch. 1058–Ongoing", note: "Vegapunk's world-shaking broadcast flips global politics upside down as the Straw Hats finally land on the giant island of Elbaph." },
    ],
    startHere:
      "Start at Chapter 1—the early East Blue chapters fly by far faster than the anime's padded pacing. If you are wondering where to read past the anime after Egghead, jump straight into the Final Saga Elbaph chapters.",
    statusHistory:
      "Ongoing in Shueisha's Weekly Shonen Jump since July 1997 with over 1,200 chapters. Oda maintains an approximate three-weeks-on, one-week-off health schedule alongside standard magazine holiday breaks while deep inside the Final Saga.",
    simulpubGuide:
      "New chapters drop Sundays at 15:00 UTC free on MANGA Plus by Shueisha and Viz Media. Physical Box Sets 1–5 cover through Volume 111, bridging Wano directly into Egghead.",
    ifYouLike: [
      { title: "One Piece Final Saga Reading Guide", slug: "/guides/one-piece-final-saga-reading-guide" },
      { title: "Hunter x Hunter", slug: "/manga/hunter-x-hunter-30026" },
      { title: "Kingdom", slug: "/manga/kingdom-46765" },
    ],
    metaDescription: "One Piece manga review, arc map, and chapter guide by Eiichiro Oda. Find where to read legally on MANGA Plus and Viz, plus Final Saga start tips.",
    shortBlurb: "A rubber-bodied teen sails for the treasure that started the age of pirates, in a story built over decades.",
    keywords: [
      "One Piece manga",
      "One Piece manga review",
      "where to read One Piece legally",
      "Eiichiro Oda",
      "Weekly Shonen Jump",
      "One Piece Elbaph arc",
      "One Piece chapter guide",
      "MANGA Plus One Piece",
      "One Piece Final Saga",
      "Viz Media One Piece",
    ],
    tier: 1,
  },
  {
    slug: "kagurabachi",
    displayTitle: "Kagurabachi",
    anilistIds: [169355],
    authorName: DEFAULT_AUTHOR,
    creators: "Takeru Hokazono",
    publication: "Weekly Shonen Jump",
    headline: "Kagurabachi Manga Review: Enchanted Blades, Razor Panelling & Arc Guide",
    premise:
      "For years, master swordsmith Kunishige Rokuhira hid in the countryside with his teenage son Chihiro, forging everyday steel after creating seven enchanted katana that ended a brutal war. When the shadowy sorcerer syndicate Hishaku murders Kunishige and steals six of those blades, Chihiro refuses to let grief fade.\n\nArmed with Enten—the secret seventh enchanted sword forged in black goldfish ink—Chihiro steps into Japan's criminal underworld. Every duel pits lethal sorcery against devastating blade techniques as he hunts down the traitors and keeps his father's deadly legacy out of monsters' hands.",
    editorialTake:
      "Kagurabachi arrived carrying a mountain of pre-release memes, then shredded every joke within eighteen chapters. Takeru Hokazono directs action like an obsessive film editor: wide cinematic letterbox frames, pitch-black ink shadows, and sudden diagonal slashes that make quiet standoffs feel genuinely dangerous. You can follow the physical geography of every clash without squinting at messy speed lines.\n\nHonesty check: the early setup runs on familiar shonen revenge rails. Chihiro starts off deadpan and stoic to a fault, and the first few villains exist mostly to show off Enten's goldfish aura. Once allies like Hakuri and the Kamunabi brass enter the picture, though, the emotional stakes and messy moral compromises catch up fast to the gorgeous visual staging.\n\nRead it if you miss sharp, lethal sword choreography and moody urban fantasy with zero wasted pages. Skip it if you need bubbly slice-of-life warmth or dislike cold, tight-lipped protagonists who rarely crack a smile.",
    personalNote:
      "The rain-soaked duel against Genichi Sojo in Chapters 17–18 is the exact moment I stopped worrying about whether Kagurabachi had staying power. Hokazono stages twelve seconds of swordplay across silent, razor-sharp ink spreads that carry far more dread than entire twenty-chapter battle arcs in rival series.",
    arcs: [
      { name: "Vs. Sojo Arc", chapters: "Ch. 1–18", note: "Chihiro clashes with sadistic arms dealer Genichi Sojo over Cloud Gouger in a fierce test of his father's legacy." },
      { name: "Rakuzaichi Arc", chapters: "Ch. 19–44", note: "A high-stakes underground auction erupts into chaos as Chihiro and Hakuri try to stop the Shinuchi blade's sale." },
      { name: "Sword Bearer Assassination Arc", chapters: "Ch. 45–60", note: "The Hishaku launch coordinated strikes to murder the surviving sword bearers and break the enchanted blades' sealed contracts." },
      { name: "Kyoto & Kamunabi HQ Arcs", chapters: "Ch. 61–Ongoing", note: "Escalating defense battles at Kamunabi headquarters pit Chihiro's allies against the Hishaku leadership in relentless close-quarters sorcery." },
    ],
    startHere:
      "Start at Chapter 1—the series moves at a brisk, tight clip from the opening page. With the CygamesPictures / Cypic anime scheduled for April 2027, now is the best time to read ahead.",
    statusHistory:
      "Ongoing weekly in Weekly Shonen Jump since September 2023. Hokazono has maintained a remarkably steady release schedule with zero extended hiatuses outside standard magazine holidays.",
    simulpubGuide:
      "New English chapters release simultaneously every Sunday at 15:00 UTC free on MANGA Plus and Viz Media's Shonen Jump app, with print volumes from Viz.",
    ifYouLike: [
      { title: "Jump Festa 2027 Schedule & Stage Lineup", slug: "/guides/jump-festa-2027-schedule-stream-times" },
      { title: "Sakamoto Days", slug: "/manga/sakamoto-days-125828" },
      { title: "Chainsaw Man", slug: "/manga/chainsaw-man-105778" },
    ],
    metaDescription: "Kagurabachi manga review, chapter guide, and arc map by Takeru Hokazono. Check April 2027 anime updates and where to read weekly on MANGA Plus.",
    shortBlurb: "A swordsmith's son hunts the thieves who took his father's enchanted blades in a cold, cinematic revenge story.",
    keywords: [
      "Kagurabachi manga",
      "Kagurabachi manga review",
      "Takeru Hokazono",
      "where to read Kagurabachi",
      "Kagurabachi chapter guide",
      "Kagurabachi anime 2027",
      "Weekly Shonen Jump",
      "MANGA Plus Kagurabachi",
      "Kagurabachi arcs",
    ],
    tier: 1,
  },
  {
    slug: "dandadan",
    displayTitle: "Dandadan",
    anilistIds: [132029],
    authorName: DEFAULT_AUTHOR,
    creators: "Yukinobu Tatsu",
    publication: "Shonen Jump+",
    headline: "Dandadan Manga Review: Occult Chaos, Wild Double-Spreads & Anime Cutoff",
    premise:
      "Momo Ayase believes in ghosts but scoffs at UFOs; her nerdy classmate Ken 'Okarun' Takakura swears aliens exist while calling spirits fake. To settle their bet, each visits the other's haunted hotspot alone—and both end up terrifyingly right.\n\nMomo awakens dormant psychic powers during an alien abduction, while Okarun gets cursed by the foul-mouthed yokai Turbo Granny. Forced to team up alongside Momo's spirit-medium grandmother and a growing cast of weirdos, the pair spend every week fighting cryptids, curses, and cosmic invaders while awkwardly falling for each other.",
    editorialTake:
      "Yukinobu Tatsu draws like a man possessed. Having trained under Tatsuki Fujimoto and Yuji Kaku, Tatsu brings indie-horror energy to mainstream Weekly Shonen Jump action without losing genuine warmth. Few creators match his double-page monster spreads, swirling perspective warps, and sudden tonal pivots—one page looks like a gritty horror comic, the next like classic slapstick comedy, and both land effortlessly alongside Momo and Okarun's awkward teen crush.\n\nThat chaotic energy isn't for everyone. The opening chapters lean on crude anatomical jokes and uncomfortable abduction imagery that put off some readers before the cast settles in. Longer invasion sagas can also juggle too many side fighters at once when you just want Momo and Okarun talking over dinner at Seiko's house.\n\nRead it if you want fearless art, breakneck action-comedy, and unexpected emotional gut-punches between monster brawls. Skip it if loud visual chaos or juvenile early-chapter humor grates on your nerves.",
    personalNote:
      "The Acrobatic Silky flashback early in the run completely blindsided me—within ten pages, a story about missing body parts turns into a quiet, devastating portrait of a mother's grief. Later, the Space Globalists war proved Tatsu can sustain giant-scale sci-fi spectacle without losing that heart.",
    arcs: [
      { name: "Turbo Granny & Acro-Silky", chapters: "Ch. 1–17", note: "Momo unlocks psychic hands and Okarun battles Turbo Granny's curse before meeting the tragic spirit Acrobatic Silky." },
      { name: "Cursed House & Evil Eye", chapters: "Ch. 28–62", note: "Childhood friend Jiji brings the gang to a mountain village hiding a terrifying subterranean worm and the Evil Eye." },
      { name: "Kaiju & Space Globalists", chapters: "Ch. 63–120", note: "An armored alien armada descends on Earth, forcing the entire occult club into a sprawling multi-front mecha and yokai war." },
      { name: "Danmara & Later Sagas", chapters: "Ch. 121–Ongoing", note: "A cursed board-game trunk traps Momo inside a fairy-tale world while mysterious Count Saint-Germain begins collecting powers." },
    ],
    startHere:
      "Anime Season 1 ends around Chapters 33–34; pick up at Chapter 33 or 35 if you just finished watching, or start at Chapter 1 so you don't miss Tatsu's jaw-dropping double-page spreads.",
    statusHistory:
      "Ongoing weekly on Shueisha's Shonen Jump+ since April 2021, maintaining one of the cleanest, most reliable weekly schedules in digital manga ahead of Anime Season 3 in 2027.",
    simulpubGuide:
      "New chapters publish every Monday at 15:00 UTC free on MANGA Plus and Viz Media's Shonen Jump app, with English print volumes published by Viz Media.",
    ifYouLike: [
      { title: "Dandadan Full Arc & Simulpub Guide", slug: "/guides/dandadan-manga-guide-and-simulpub-timing" },
      { title: "Chainsaw Man", slug: "/manga/chainsaw-man-105778" },
      { title: "Kaiju No. 8", slug: "/manga/kaiju-no-8-120760" },
    ],
    metaDescription: "Dandadan manga review, anime cutoff (Chapter 33–35), and arc guide by Yukinobu Tatsu. Learn where to read free legally on MANGA Plus and Viz.",
    shortBlurb: "A ghost believer and an alien believer set out to prove each other wrong, and both turn out to be right.",
    keywords: [
      "Dandadan manga",
      "Dandadan manga review",
      "where to read Dandadan",
      "Yukinobu Tatsu",
      "Dandadan anime ends chapter",
      "Shonen Jump+",
      "MANGA Plus Dandadan",
      "Dandadan arc guide",
      "Dandadan Season 3",
    ],
    tier: 1,
  },
  {
    slug: "spy-x-family",
    displayTitle: "Spy x Family",
    anilistIds: [108556],
    authorName: DEFAULT_AUTHOR,
    creators: "Tatsuya Endo",
    publication: "Shonen Jump+",
    headline: "Spy x Family Manga Review: Found-Family Comedy, Arc Map & Season 3 Cutoff",
    premise:
      "To preserve a fragile peace between rival nations Westalis and Ostania, elite spy Twilight must infiltrate an exclusive academy and get close to reclusive warmonger Donovan Desmond. His impossible deadline forces him to assemble a fake household overnight.\n\nTwilight adopts six-year-old Anya—secretly a telepath who reads everyone's thoughts—and marries polite city-hall clerk Yor, unaware she moonlights as deadly assassin Thorn Princess. Only Anya knows both parents' double lives, scrambling through school exams and family dinners to keep her cozy new home from falling apart.",
    editorialTake:
      "Spy x Family runs on comic timing worthy of classic sitcoms. Tatsuya Endo builds whole chapters around simple everyday misunderstandings that spiral out of control purely because Anya hears what her parents are really thinking. Watching Yor panic over cooking dinner while Twilight treats grocery shopping like counter-espionage never stops being charming, and Endo shifts effortlessly from slapstick faces to crisp action when blades come out.\n\nThe flip side is pacing. If you come expecting a relentless thriller where Operation Strix marches toward an endgame every week, long stretches of school dodgeball, pet walks, and neighbor misunderstandings will test your patience. Major plot revelations arrive months apart, and Endo's bi-weekly schedule means smaller storylines can take a full season to wrap.\n\nRead it if you want comforting found-family warmth wrapped inside smart Cold War espionage comedy. Skip it if episodic slice-of-life detours frustrate you whenever an overarching plot stalls out.",
    personalNote:
      "The Cruise Adventure arc (Chapters 44–56) remains my favorite stretch in the entire manga. Giving Yor center stage to protect a mob mother and baby while Loid and Anya unknowingly wander the very same luxury ship hits every comedic and emotional note Spy x Family does best.",
    arcs: [
      { name: "Eden Admission & Stella Stars", chapters: "Ch. 1–29", note: "Operation Strix begins as Loid enrolls Anya at Eden Academy, sparks a rivalry with Damian, and adopts precognitive dog Bond." },
      { name: "Cruise Adventure Arc", chapters: "Ch. 44–56", note: "Yor guards an endangered mob family aboard a luxury liner while Loid and Anya juggle vacation hijinks downstairs." },
      { name: "Bus Hijacking & Mole Hunt", chapters: "Ch. 69–87", note: "Red Circus terrorists hijack an Eden school bus before Loid faces an intense counter-intelligence showdown in the Mole Hunt." },
      { name: "Post-Season 3 Chapters", chapters: "Ch. 88–Ongoing", note: "Life in Berlint settles back into school schemes, family secrets, and rising Cold War tension past Chapter 87." },
    ],
    startHere:
      "Anime Season 3 ends around Chapter 87; jump straight to Chapter 88 to read past the show, or start at Chapter 1 for Endo's extra comedy panels.",
    statusHistory:
      "Ongoing bi-weekly on Shueisha's Shonen Jump+ since March 2019 (releasing every other Sunday), with Anime Season 4 and a second feature film officially slated for 2027.",
    simulpubGuide:
      "Read the latest English chapters bi-weekly for free on MANGA Plus and Viz Media's Shonen Jump app, with physical paperback volumes published nationwide by Viz Media.",
    ifYouLike: [
      { title: "Spy x Family Complete Arc & Canon Guide", slug: "/guides/spy-x-family-complete-arc-roadmap-and-canon-timeline" },
      { title: "Sakamoto Days", slug: "/manga/sakamoto-days-125828" },
      { title: "The Apothecary Diaries", slug: "/manga/the-apothecary-diaries-98529" },
    ],
    metaDescription: "Spy x Family manga review, Season 3 cutoff (Chapter 88), and arc guide by Tatsuya Endo. Find where to read bi-weekly chapters legally on Viz.",
    shortBlurb: "A spy, an assassin and a mind-reading child pose as a family while each hides a secret from the others.",
    keywords: [
      "Spy x Family manga",
      "Spy x Family manga review",
      "where to read Spy x Family",
      "Tatsuya Endo",
      "Spy x Family Season 3 chapter",
      "Shonen Jump+",
      "MANGA Plus Spy x Family",
      "Spy x Family arc guide",
      "Operation Strix",
    ],
    tier: 1,
  },
  {
    slug: "akane-banashi",
    displayTitle: "Akane-banashi",
    anilistIds: [144866],
    authorName: DEFAULT_AUTHOR,
    creators: "Yuki Suenaga (story), Takamasa Moue (art)",
    publication: "Weekly Shonen Jump",
    headline: "Akane-banashi Manga Review: Rakugo Fire, Battle-Shonen Craft & Season 2 Guide",
    premise:
      "As a little girl, Akane Osaki watched her gentle father pour his soul into traditional comic storytelling—rakugo—only to be ruthlessly expelled from the Arakawa school during his crucial shin'uchi promotion test. Heartbroken yet defiant, Akane swears to master the art herself and prove her father's style belonged on the highest stage.\n\nYears later, she steps into the strict, centuries-old world of Japanese performance guilds. Armed only with a kimono, a folding fan, and sheer vocal presence, Akane battles rivals and skeptical masters one story at a time.",
    editorialTake:
      "Turning a single seated person speaking on a cushion into the emotional equivalent of a tournament arc sounds impossible until you read Akane-banashi. Takamasa Moue stages shifts in posture, eye contact, and vocal cadence with pure battle-manga ferocity—ink shadows bloom behind Akane as she slips effortlessly between rowdy merchants, foolish apprentices, and haunting ghosts inside classical Japanese tales.\n\nWriter Yuki Suenaga respects readers' intelligence, weaving rakugo history and strict guild politics smoothly into competition tension rather than dumping dry textbook notes. The catch is structural: if you bounce off dialogue-heavy theater drama or want fists flying across city blocks, watching characters dissect delivery nuances won't scratch that itch. Some mid-series backstage training stretches also move more methodically than flashier shonen rivals.\n\nRead it if you loved Haikyu!! or Bakuman and crave fierce artistic rivalry powered by genuine craft. Skip it if static stage performances feel too talky for your taste.",
    personalNote:
      "When Akane performs 'Jugemu' at a local bar and later commands the Karaku Cup stage, I was shocked how hard my heart was pounding for a comedy monologue. Watching her dissect how a master commands a silent room and wins over hostile judges is pure storytelling joy.",
    arcs: [
      { name: "Arakawa School & Karaku Cup", chapters: "Ch. 1–30", note: "Akane apprentices under master Shiguma and tests her father's lessons against young prodigies in the Karaku Cup." },
      { name: "Zenza Apprentice Training", chapters: "Ch. 31–65", note: "After graduating high school, Akane enters grueling backstage zenza duties while chasing her first public theater applause." },
      { name: "Rengokai & Futatsume Trials", chapters: "Ch. 66–Ongoing", note: "Guild politics heat up as Issho's scrutiny forces Akane through fierce Rengokai trials toward futatsume promotion." },
    ],
    startHere:
      "Anime Season 1 covers roughly the first 30 chapters. Continue reading at Chapter 30 or 31 (Volume 4) ahead of Season 2's January 9, 2027 premiere.",
    statusHistory:
      "Ongoing weekly in Shueisha's Weekly Shonen Jump since February 2022 with zero major hiatuses, building strong momentum alongside Anime Season 2 premiering in January 2027.",
    simulpubGuide:
      "Weekly English simulpub chapters drop every Sunday at 15:00 UTC free on MANGA Plus and Viz Media's Shonen Jump app, with print volumes published by Viz Media.",
    ifYouLike: [
      { title: "Winter 2027 Anime & Manga Start Guide", slug: "/guides/winter-2027-anime-release-dates-read-manga" },
      { title: "Blue Lock", slug: "/manga/blue-lock-106130" },
      { title: "The Apothecary Diaries", slug: "/manga/the-apothecary-diaries-98529" },
    ],
    metaDescription: "Akane-banashi manga review, Season 2 start guide (Ch. 30–31), and arc map by Suenaga & Moue. Read weekly on MANGA Plus and Viz Shonen Jump.",
    shortBlurb: "A young woman sets out to become a professional rakugo storyteller after her father's career was cut short.",
    keywords: [
      "Akane-banashi manga",
      "Akane-banashi manga review",
      "where to read Akane-banashi",
      "Yuki Suenaga",
      "Takamasa Moue",
      "Akane-banashi Season 2",
      "Weekly Shonen Jump",
      "MANGA Plus Akane-banashi",
      "rakugo manga",
    ],
    tier: 1,
  },
  {
    slug: "blue-lock",
    displayTitle: "Blue Lock",
    anilistIds: [106130],
    authorName: DEFAULT_AUTHOR,
    creators: "Muneyuki Kaneshiro (story), Yusuke Nomura (art)",
    publication: "Weekly Shonen Magazine",
    headline: "Blue Lock Manga Review: Egoist Football, Neo Egoist Arc & Season 2 Cutoff",
    premise:
      "After Japan crashes out of the World Cup once again, the football union hires eccentric coach Jinpachi Ego to do something unthinkable: lock 300 promising teenage forwards inside the high-tech Blue Lock compound and ruin anyone who fails.\n\nInstead of preaching polite teamwork, Ego demands pure, selfish hunger for goals. Mild-mannered striker Yoichi Isagi enters ranked near the bottom, forced to devour teammates' weapons, hijack passes, and reinvent how he reads the pitch just to avoid permanent banishment from Japan's national team.",
    editorialTake:
      "Blue Lock doesn't care about realistic FIFA rules—it treats football like a psychological death game, and that shameless commitment makes it wildly addictive. Muneyuki Kaneshiro frames every match around puzzle pieces clicking inside Isagi's head: blind spots, off-ball feints, and chemical reactions that turn bruised egos into lethal goals. Yusuke Nomura's art sells the obsession with wide, unhinged eyes, shattering glass metaphors, and jagged ink streaks.\n\nOf course, the formula wears thin in places. Characters shout about 'devouring' each other mid-dribble for chapters on end, actual defenders mostly vanish so strikers can hero-ball, and the Neo Egoist League stretches individual matches over dozens of weeks. If you can embrace its melodramatic theatricality, though, few modern sports manga deliver higher adrenaline.\n\nRead it if you want hyper-intense sports psychology and villain-energy rivalries that hit like battle shonen. Skip it if you prefer grounded, tactical realism or wholesome team-spirit high school sports stories.",
    personalNote:
      "You don't need to follow real-world soccer to get swept up in the Blue Lock Eleven vs. Japan U-20 match. Every goal lands like a heist payoff, and watching the live salary-bidding leaderboard shift after Neo Egoist League games makes weekly reading dangerously fun to follow.",
    arcs: [
      { name: "First & Second Selections", chapters: "Ch. 1–93", note: "Three hundred strikers fight through cramped elimination buildings and brutal 3v3/4v4 player-stealing matches to survive." },
      { name: "U-20 Match Arc", chapters: "Ch. 112–149", note: "Blue Lock's survivors clash against Japan's official U-20 squad in a packed stadium battle for the program's survival." },
      { name: "Neo Egoist League", chapters: "Ch. 152–302", note: "European pro clubs host Blue Lock strikers as live salary bids spike after every flashy goal and clash." },
      { name: "U-20 World Cup Saga", chapters: "Ch. 303–Ongoing", note: "Isagi and Japan's freshly forged 23-man squad step onto the global stage in the U-20 World Cup." },
    ],
    startHere:
      "Anime Season 2 concludes the U-20 match at Chapter 149 (with brief epilogue scenes in 150–151); start reading at Chapter 152 (Volume 18) for the Neo Egoist League.",
    statusHistory:
      "Ongoing weekly in Kodansha's Weekly Shonen Magazine since August 2018. English digital releases stay current while print volumes catch up (Volume 37 launches December 15, 2026).",
    simulpubGuide:
      "Read weekly official English chapters digitally on Kodansha's K Manga app, and collect physical paperback and digital ebook volumes published nationwide across stores by Kodansha USA.",
    ifYouLike: [
      { title: "Blue Lock Neo Egoist League Guide", slug: "/guides/blue-lock-neo-egoist-league-and-bidding-guide" },
      { title: "Crunchyroll Manga & Dec 2026 Print Drops", slug: "/guides/crunchyroll-manga-december-2026-expansion-print-releases" },
      { title: "Akane-banashi", slug: "/manga/akane-banashi-144866" },
    ],
    metaDescription: "Blue Lock manga review, Season 2 cutoff (Chapter 152), and Neo Egoist League guide by Kaneshiro & Nomura. Where to read legally on K Manga.",
    shortBlurb: "Three hundred young strikers compete to become the ego-driven forward who can win Japan a World Cup.",
    keywords: [
      "Blue Lock manga",
      "Blue Lock manga review",
      "where to read Blue Lock",
      "Blue Lock Season 2 ends chapter",
      "Muneyuki Kaneshiro",
      "Yusuke Nomura",
      "Blue Lock Neo Egoist League",
      "K Manga Blue Lock",
      "Kodansha USA",
    ],
    tier: 1,
  },
  {
    slug: "kingdom",
    displayTitle: "Kingdom",
    anilistIds: [46765],
    authorName: DEFAULT_AUTHOR,
    creators: "Yasuhisa Hara",
    publication: "Weekly Young Jump",
    headline: "Kingdom Manga Review: Warring States Tactics, Siege Epics & Season 5 Cutoff",
    premise:
      "Born a war orphan in China's blood-soaked Warring States era, slave boy Xin trains relentlessly with wooden swords alongside his closest friend Piao, dreaming of becoming a 'great general under heaven.' A sudden palace coup tears their shared dream apart, pushing Xin straight onto the path of young Qin ruler Ying Zheng.\n\nZheng intends to do what no monarch has managed in five hundred years: conquer and unify all seven rival kingdoms. Rising from ragged foot soldier to battle-scarred commander, Xin fights across dusty plains and mountain fortresses to turn a king's ruthless vision into reality.",
    editorialTake:
      "Kingdom hooks you because Yasuhisa Hara treats massive battles as puzzles of morale, high ground, supply lines, and sheer psychological bluffing rather than simple power-level math. Watching tens of thousands of cavalrymen wheel across wide two-page spreads stays remarkably legible—even when commanders are trading feints miles apart. Yet when a veteran general charges into an impossible flank just to spark courage in starving troops, few manga match that raw adrenaline.\n\nThe hurdles are real, though. Early artwork looks stiff and anatomically awkward before Hara finds his bold brush rhythm around Bayou, and major military campaigns regularly stretch past eighty or a hundred chapters. Court politics between Zheng and Prime Minister Lu Buwei also demand patience from readers expecting nonstop sword clashes.\n\nRead it if you crave grand historical warfare, fiercely charismatic generals, and slow-burn career progression from peasant infantryman up. Skip it if rough opening art or sprawling, multi-year siege campaigns wear you down.",
    personalNote:
      "Surviving the rough first volume pays off beyond words. The Coalition Invasion arc (Chapters 257–356)—especially the desperate, sleepless defense of Sai against Riboku's army—remains the greatest siege story I have ever read in manga, with every quiet night watch feeling heavier than the last chapter.",
    arcs: [
      { name: "Throne Reclamation & First Campaign", chapters: "Ch. 1–73", note: "Xin helps young King Zheng survive a palace coup before stepping onto his very first chaotic infantry battlefield." },
      { name: "Bayou & Sanyou Campaigns", chapters: "Ch. 108–242", note: "Legendary general Ouki takes the field at Bayou, teaching Xin the true weight of commanding thousands at Sanyou." },
      { name: "Coalition Invasion Arc", chapters: "Ch. 257–356", note: "Six rival states form an overwhelming coalition to wipe Qin off the map in a desperate multi-front siege." },
      { name: "Western Zhao Invasion & Beyond", chapters: "Ch. 495–Ongoing", note: "Qin launches an audacious, high-risk invasion deep into Zhao territory toward Gyou, triggering brutal multi-army unification warfare." },
    ],
    startHere:
      "Anime Season 5 ends around Chapter 489 (Kokuyou Hills); pick up at Chapter 490 to continue past the anime, or start at Chapter 1 to experience early arcs without the anime's awkward CGI.",
    statusHistory:
      "Ongoing weekly in Shueisha's Weekly Young Jump since January 2006, surpassing 800 chapters with regular short creator breaks as Hara charts the long unification campaigns.",
    simulpubGuide:
      "Follow official Japanese serialization weekly in Weekly Young Jump and Shueisha's Young Jump app while keeping watch on official English licensing updates through Viz Media.",
    ifYouLike: [
      { title: "Vinland Saga", slug: "/manga/vinland-saga-30642" },
      { title: "One Piece", slug: "/manga/one-piece-30013" },
      { title: "Berserk", slug: "/manga/berserk-30002" },
    ],
    metaDescription: "Kingdom manga review, Season 5 cutoff (Chapter 490), and arc guide by Yasuhisa Hara. Explore Warring States tactics and where to follow legally.",
    shortBlurb: "An orphan dreams of becoming a great general as the young king of Qin sets out to unify China.",
    keywords: [
      "Kingdom manga",
      "Kingdom manga review",
      "Yasuhisa Hara",
      "Kingdom Season 5 chapter",
      "where to read Kingdom manga",
      "Weekly Young Jump",
      "Kingdom Coalition Invasion",
      "Kingdom chapter guide",
      "historical manga",
    ],
    tier: 1,
  },
  {
    slug: "shangri-la-frontier",
    displayTitle: "Shangri-La Frontier",
    anilistIds: [122063],
    authorName: DEFAULT_AUTHOR,
    creators: "Katarina (story), Ryosuke Fuji (art)",
    publication: "Weekly Shonen Magazine",
    headline: "Shangri-La Frontier Manga Review: Trash-Game Instincts & Season 3 Cutoff",
    premise:
      "High schooler Rakuro Hizutome has a bizarre hobby: conquering broken, glitch-ridden 'trash games' through sheer stubbornness and bad-game intuition. Craving a palate cleanser after another buggy nightmare, he finally buys Shangri-La Frontier—a wildly polished full-dive VRMMORPG boasting thirty million active players.\n\nLogging in as shirtless, bird-masked wanderer Sunraku, Rakuro dumps everything into speed, luck, and dual-wielding glass-cannon stats. What follows isn't a cozy sightseeing tour: years of suffering through unfair bugs have turned his reflexes into a weapon that breaks secret boss quests wide open.",
    editorialTake:
      "Most VR-game manga slap a skill menu over standard fantasy and forget how games actually play. Shangri-La Frontier feels written by people who genuinely lose weekends to Soulsborne frame data and fighting-game neutral. Boss fights turn on stamina meters, aggro juggling, cooldown windows, and absurdly specific secret triggers rather than sudden friendship power-ups.\n\nRyosuke Fuji's clean linework renders towering colossi and frantic parry sequences without losing clarity. Katarina's pacing also indulges long equipment-crafting chats and raid briefings, though Sunraku's chaotic greed keeps every detour entertaining. Watching his trio with Pencilgon and Katzo turn cooperative raids into cutthroat comedy gives the cast effortless chemistry. On the downside, low real-world death stakes mean tension stays purely competitive rather than life-or-death, and mid-series pro-gaming detours briefly pull focus from the main VR world.\n\nRead it if you want joyful gamer-brain mechanics and crisp boss choreography. Skip it if you need dark, life-or-death isekai stakes.",
    personalNote:
      "The Wethermon the Tombguard raid is what locked me in for good. Rarely does an action manga respect game-design quirks—like memorizing boss attack timings through pure stubborn muscle memory and exploiting hidden phase rules—while somehow making a shirtless, goofy bird-mask hero look terrifyingly cool in action.",
    arcs: [
      { name: "Rabbits & Wethermon Raid", chapters: "Ch. 1–46", note: "Sunraku stumbles into hidden rabbit kingdom Rabituza before taking on Unique Monster Wethermon with Pencilgon and Katzo." },
      { name: "Ctarnidd of the Abyss", chapters: "Ch. 70–126", note: "An underwater expedition forces the party to solve Ctarnidd's inversion mechanics across shifting dungeon phases." },
      { name: "Galaxia Heroes: Chaos (GGC)", chapters: "Ch. 127–210+", note: "Sunraku enters a chaotic pro-gaming fighting tournament against top international players right where Anime Season 2 stops." },
    ],
    startHere:
      "Anime Season 2 wraps at Chapter 126; jump straight to Chapter 127 (Volume 14) ahead of Season 3's January 10, 2027 premiere, or start at Chapter 1.",
    statusHistory:
      "Ongoing weekly in Kodansha's Weekly Shonen Magazine since July 2020, surpassing 28 Japanese print volumes ahead of Anime Season 3's big Winter 2027 broadcast debut.",
    simulpubGuide:
      "Read official English simulpub chapters—including Chapter 127 onward—every single week on Kodansha's K Manga app, with print and digital ebook volumes released by Kodansha USA.",
    ifYouLike: [
      { title: "Winter 2027 Anime Watchlist & Manga Guide", slug: "/guides/winter-2027-anime-release-dates-read-manga" },
      { title: "Solo Leveling", slug: "/manga/solo-leveling-105398" },
      { title: "Omniscient Reader", slug: "/manga/omniscient-reader-119257" },
    ],
    metaDescription: "Shangri-La Frontier manga review, Season 3 cutoff (Chapter 127), and raid arc map. Check where to read weekly chapters legally on K Manga.",
    shortBlurb: "A collector of terrible games tries a huge VR RPG and cracks it open with bad-game instincts.",
    keywords: [
      "Shangri-La Frontier manga",
      "Shangri-La Frontier manga review",
      "where to read Shangri-La Frontier",
      "Shangri-La Frontier Season 3 chapter",
      "Katarina",
      "Ryosuke Fuji",
      "K Manga",
      "Weekly Shonen Magazine",
      "Shangri-La Frontier arcs",
    ],
    tier: 1,
  },
  {
    slug: "omniscient-reader",
    displayTitle: "Omniscient Reader",
    anilistIds: [119257],
    authorName: DEFAULT_AUTHOR,
    creators: "singNsong (original novel), Sleepy-C / REDICE Studio (art)",
    publication: "LINE Webtoon",
    headline: "Omniscient Reader's Viewpoint Review: Meta Survival, Scenarios & WEBTOON Guide",
    premise:
      "Ordinary office worker Kim Dokja spent a decade reading a 3,149-chapter web novel—until he became its sole remaining reader right as the final chapter posted. Moments later, on his evening subway commute, the novel's brutal apocalypse breaks into real life.\n\nSadistic floating spirits called Dokkaebi lock commuters inside lethal survival games while bored cosmic Constellations watch like livestream viewers. Armed only with his complete memory of the story's future twists, Dokja has to outsmart the original novel's ruthless regressor hero, Yoo Joonghyuk, to rewrite a doomed ending.",
    editorialTake:
      "Meta-fiction setups go stale quickly when a lead simply steamrolls every trap, yet Omniscient Reader turns foreknowledge into a high-wire mind game. Because Kim Dokja keeps changing events, the original timeline constantly warps around him—forcing him to bluff ancient gods, negotiate with monsters, and gamble on character motives he thought he understood.\n\nREDICE Studio and Sleepy-C translate singNsong's sprawling mythos into razor-sharp vertical scrolling, mixing icy blue skill windows with dramatic painted spreads. Still, the payoff when a forgotten early-chapter detail saves the group fifty episodes later makes every careful read deeply worthwhile. The trade-off is density: overlapping Star Stream modifiers, Korean historical figures, and Fable hierarchies can briefly overwhelm casual readers mid-scenario, and grim moral compromises leave little room for light escapism.\n\nRead it if you want razor-smart rule manipulation, myth-infused survival strategy, and an unforgettable reluctant-ally rivalry. Skip it if complex system lore or bleak apocalypse stakes feel exhausting over long runs.",
    personalNote:
      "Dokja's shifting dynamic with Yoo Joonghyuk—part bitter rivalry, part reluctant co-dependency, alongside the peanut-gallery Constellations cheering and tossing coins down from the star sky gives this huge adaptation real, beating heart. Once the Demon King Selection hits, the emotional weight completely matches the sweeping spectacle.",
    arcs: [
      { name: "Subway & Chungmuro Station", chapters: "Ep. 1–42", note: "Dokja survives the bloody subway carriage opening and exploits hidden scenarios around Chungmuro Station to build his team." },
      { name: "Peace Land & Dark Castle", chapters: "Ep. 105–185", note: "Constellation sponsors escalate the Star Stream stakes as Dokja navigates foreign realms and the brutal Dark Castle trials." },
      { name: "Demon King Selection & Gigantomachia", chapters: "Ep. 186–Ongoing", note: "Dokja competes for a Demon King throne and claims his own Fable among warring mythical Nebulae." },
    ],
    startHere:
      "Start at Episode 1 on LINE Webtoon to read the full adaptation from the beginning—no prior webnovel reading is required ahead of the announced anime.",
    statusHistory:
      "Ongoing weekly in English on LINE Webtoon alongside Naver Webtoon serialization in South Korea, steadily adapting singNsong's completed 551-chapter Korean webnovel into full-color vertical episodes.",
    simulpubGuide:
      "Official vertical-scroll episodes publish weekly on LINE Webtoon, while collected full-color English print volumes are published in bookstores nationwide by Yen Press's Ize Press imprint.",
    ifYouLike: [
      { title: "Omniscient Reader Webtoon vs. Webnovel Guide", slug: "/guides/omniscient-readers-viewpoint-webtoon-vs-webnovel-guide" },
      { title: "Solo Leveling", slug: "/manga/solo-leveling-105398" },
      { title: "Tower of God", slug: "/manga/tower-of-god-85143" },
    ],
    metaDescription: "Omniscient Reader's Viewpoint manhwa review, scenario arc guide, and reading tips. Find where to read weekly episodes legally on LINE Webtoon.",
    shortBlurb: "The only reader to finish a web novel watches it come true, and uses what he knows to survive.",
    keywords: [
      "Omniscient Reader manga",
      "Omniscient Reader's Viewpoint",
      "Omniscient Reader manhwa review",
      "where to read Omniscient Reader",
      "LINE Webtoon",
      "Kim Dokja",
      "REDICE Studio",
      "Ize Press",
      "Omniscient Reader arc guide",
    ],
    tier: 1,
  },
  {
    slug: "eleceed",
    displayTitle: "Eleceed",
    anilistIds: [106929],
    authorName: DEFAULT_AUTHOR,
    creators: "Jeho Son (story), ZHENA (art)",
    publication: "LINE Webtoon",
    headline: "Eleceed Manhwa Review: Lightning Speed, Cat Mentor Comedy & WEBTOON Guide",
    premise:
      "Kind-hearted teenager Jiwoo Seo secretly uses lightning-fast reflexes to rescue stray cats around Seoul while hiding his 'awakened' abilities from a cutthroat hidden society. His quiet routine explodes when he bandages an injured, remarkably plump orange tabby in an alley.\n\nInside that cat's body is Kayden Break—the most feared rogue awakened fighter on Earth, currently forced into feline form after surviving an ambush. Reluctantly staying under Jiwoo's roof, Kayden agrees to train the earnest boy against ruthless academies, assassins, and global syndicates.",
    editorialTake:
      "On paper, Eleceed checks standard progression-manhwa boxes: hidden mentor, academy duels, arrogant heirs getting humbled. What turns it into pure comfort reading is Jiwoo's unshakeable decency clashing daily with Kayden's colossal ego. Jiwoo refuses to grow cruel just because his enemies do, and watching proud superhumans slowly fall for his politeness—and his rescued cats—never gets old.\n\nZHENA's artwork balances bright, kinetic lightning clashes against absurdly expressive comedy faces. Still, honest critique: fight structures repeat often. Nearly every major confrontation ends with a dramatic rescue or Kayden stepping out of the shadows once enemies break the rules, which can flatten long-term tension over 300 episodes. Supporting rivals also blur together between major faction wars when arcs focus purely on sparring matches.\n\nRead it if you want an upbeat, funny battle webtoon with found-family warmth and crisp speed action. Skip it if repetitive tournament rescues or light moral stakes leave you bored.",
    personalNote:
      "Kayden, Kartein, and Pluton bickering inside Jiwoo's small living room turns every quiet recovery episode into my favorite stretch of the week. Even between massive World Awakened Academy battles, that ridiculous household comedy keeps Eleceed genuinely warm instead of feeling like just another power ladder.",
    arcs: [
      { name: "Kayden & Korean Academy", chapters: "Ep. 1–90", note: "Jiwoo learns lightning force control from Kayden while surviving early rogue kidnappings and Korean Academy sparring." },
      { name: "World Awakened Academy", chapters: "Ep. 135–195", note: "Young Korean rookies face arrogant international prodigies in bruising academy exhibition matches that put Jiwoo on global radars." },
      { name: "Frame & Top 10 Clashes", chapters: "Ep. 196–Ongoing", note: "Global Frame assassins and Top 10 world rankers move directly against Kayden's disciples, raising stakes across borders." },
    ],
    startHere:
      "Start at Episode 1 on LINE Webtoon; Eleceed settles quickly into its signature rhythm of grumpy-cat comedy and high-speed duels within the opening ten episodes.",
    statusHistory:
      "Ongoing weekly on LINE Webtoon and Naver Webtoon since 2018, surpassing 300 episodes while maintaining one of the most reliable weekly release schedules in action manhwa.",
    simulpubGuide:
      "Read official English episodes weekly for free on LINE Webtoon, with full back-catalog binge access and optional Fast Pass early unlocks for the newest chapters.",
    ifYouLike: [
      { title: "Where to Read Korean Manhwa Legally", slug: "/guides/where-to-legally-read-korean-manhwa-guide" },
      { title: "Solo Leveling", slug: "/manga/solo-leveling-105398" },
      { title: "My Hero Academia", slug: "/manga/my-hero-academia-85486" },
    ],
    metaDescription: "Eleceed manhwa review, arc guide, and reading tips by Jeho Son & ZHENA. Find where to read weekly episodes free and legally on LINE Webtoon.",
    shortBlurb: "A kind, fast teenager and a secretly powerful cat team up in a warm action series.",
    keywords: [
      "Eleceed manhwa",
      "Eleceed review",
      "where to read Eleceed",
      "Jeho Son",
      "ZHENA",
      "LINE Webtoon Eleceed",
      "Kayden Eleceed",
      "Eleceed arc guide",
      "action manhwa",
    ],
    tier: 1,
  },
  {
    slug: "lookism",
    displayTitle: "Lookism",
    anilistIds: [86848, 86377],
    authorName: DEFAULT_AUTHOR,
    creators: "Park Tae-jun",
    publication: "LINE Webtoon",
    headline: "Lookism Manhwa Review: Double-Body Drama to Gang Warfare & WEBTOON Guide",
    premise:
      "Relentlessly bullied at school for his weight and appearance, impoverished teen Daniel Park transfers to Seoul hoping for a fresh start—only to wake up inside a tall, striking, effortlessly athletic second body while his original body lies asleep.\n\nSplitting every twenty-four hours between two opposite lives exposes how differently strangers treat him based purely on looks. What begins as sharp high school social satire gradually expands into a massive criminal underworld conspiracy centered on Seoul's Four Major Crews and the mystery behind his two bodies.",
    editorialTake:
      "Almost no webtoon mutates as dramatically as Lookism. Its first hundred-plus chapters dissect beauty privilege, stalkers, streaming culture, and poverty with biting, uncomfortable realism—making Daniel's hard-won empathy feel genuine because he still spends half his life trapped inside his battered original body.\n\nSomewhere around Episode 200, Park Tae-jun pivots hard into an enormous martial-arts gang epic. Those later crew wars deliver swaggering villains, brutal choreography, and gut-punching tragedies like Eli Jang's Hostel past, while his character art sharpens from awkward early caricatures into sleek, high-fashion action spreads. Yet cast bloat, shifting power tiers, and escalating superhuman feats can leave the original premise feeling buried underneath endless syndicate rivalries. Content warning: depicts heavy bullying, extortion, and graphic street violence.\n\nRead it if you enjoy gritty delinquent dramas that grow into sprawling gang sagas. Skip it if you want a tight social-commentary high school story that stays firmly grounded in everyday reality.",
    personalNote:
      "Around Episode 200+, Lookism transforms into a full-blown martial arts universe. Even when later Workers power scaling gets completely absurd, the Hostel and Big Deal flashbacks still stand out to me as some of the hardest-hitting, genuinely moving delinquent drama anywhere on LINE Webtoon today.",
    arcs: [
      { name: "High School Double Life", chapters: "Ep. 1–150", note: "Daniel navigates J High friendships, viral streaming fame, and painful beauty-standard prejudice across two alternating bodies." },
      { name: "God Dog & Hostel Saga", chapters: "Ep. 190–285", note: "Seoul's underground Four Major Crews take center stage as God Dog and Hostel expose gritty street tragedies." },
      { name: "Workers & First Generation Kings", chapters: "Ep. 286–Ongoing", note: "Corporate syndicates collide with legendary First Generation Kings while deeper clues about Daniel's second body emerge." },
    ],
    startHere:
      "Start at Episode 1 on LINE Webtoon. The Netflix anime adapts only the earliest opening chapters (~Episodes 1–27), barely scratching the surface of the saga.",
    statusHistory:
      "Ongoing weekly in English on LINE Webtoon since 2014, surpassing 500 episodes while maintaining one of the longest unbroken weekly streaks across the entire platform.",
    simulpubGuide:
      "Official English episodes publish weekly for free on LINE Webtoon with complete back-catalog binge reading and optional Fast Pass early unlocks for the latest chapters.",
    ifYouLike: [
      { title: "Where to Read Korean Manhwa Legally", slug: "/guides/where-to-legally-read-korean-manhwa-guide" },
      { title: "Eleceed", slug: "/manga/eleceed-106929" },
      { title: "Sakamoto Days", slug: "/manga/sakamoto-days-125828" },
    ],
    metaDescription: "Lookism manhwa review, Four Crews arc map, and content notes by Park Tae-jun. Find where to read over 500 episodes legally on LINE Webtoon.",
    shortBlurb: "A bullied teen wakes up in a second, handsome body and starts living two lives.",
    keywords: [
      "Lookism manhwa",
      "Lookism review",
      "where to read Lookism",
      "Park Tae-jun",
      "LINE Webtoon Lookism",
      "Lookism Four Crews",
      "Lookism anime chapter",
      "gang action manhwa",
      "PTJ universe",
    ],
    tier: 1,
  },
  {
    slug: "the-apothecary-diaries",
    displayTitle: "The Apothecary Diaries",
    anilistIds: [98529],
    authorName: DEFAULT_AUTHOR,
    creators: "Natsu Hyūga (light novels), Itsuki Nanao & Nekokurage / Minoji Kurata (manga)",
    publication: "Monthly Big Gangan / Monthly Sunday Gene-X",
    headline: "The Apothecary Diaries Review: Palace Poisons, Two Manga Versions & Cutoff",
    premise:
      "Raised in the red-light pleasure district by an eccentric apothecary father, seventeen-year-old Maomao cares about two things: exotic herbs and testing poisons on her own arm. That quiet life ends abruptly when kidnappers sell her as a low-ranking servant inside the emperor's sprawling rear palace.\n\nMaomao tries to keep her head down until her conscience forces her to solve a 'curse' sickening imperial infants. Her blunt medical deduction catches the eye of dangerously charming palace official Jinshi, dragging her into court conspiracies she never asked to join.",
    editorialTake:
      "The Apothecary Diaries sparkles because Maomao isn't a wide-eyed heroine chasing royal romance—she is a fiercely practical gremlin who lights up like a kid in a candy shop whenever rare toxins appear. Watching isolated medical puzzles like poisoned face powder, suspiciously sweet meals, and forged wills lock together into deeper succession intrigue makes every volume brisk, smart, and genuinely rewarding.\n\nHer slow-burn banter with Jinshi provides endless comedy as he tries dazzling someone who stares at him like an inconvenient specimen. One practical quirk to watch out for: two separate manga adapt Natsu Hyūga's light novels concurrently. Nekokurage's Monthly Big Gangan version features lush, expressive art closely echoed by the anime, while Minoji Kurata's Sunday Gene-X version moves slightly faster through procedural mystery detail.\n\nRead it if you love sharp historical mysteries, layered court intrigue, and pragmatic heroines. Skip it if you want fast romance payoffs or nonstop battle action.",
    personalNote:
      "Maomao cheerfully testing poison on her own forearm never stops being funny, yet watching tiny, seemingly disposable early palace anecdotes quietly click into one sweeping royal conspiracy is what hooked me completely. Nekokurage's expressive cat-eared Maomao panels capture the story's dry wit every single time.",
    arcs: [
      { name: "Rear Palace Cases", chapters: "Ch. 1–21", note: "Maomao solves 'cursed' concubine illnesses, takes up food-tasting duties, and catches Jinshi's sharp investigative eye." },
      { name: "Outer Court & Hunt Conspiracies", chapters: "Ch. 22–65", note: "Caravan smuggling plots, Shi clan secrets, and hidden imperial bloodlines raise court stakes far beyond petty gossip." },
      { name: "Later Imperial Investigations", chapters: "Ch. 66–Ongoing", note: "Regional plagues, foreign envoys, and shifting imperial succession factions draw Maomao and Jinshi deeper into court politics." },
    ],
    startHere:
      "Anime Season 1 ends around Chapters 39–40 in Nekokurage's Square Enix manga; jump in at Chapter 40 after the anime, or start at Chapter 1 to compare adaptations.",
    statusHistory:
      "Both official Japanese manga adaptations continue monthly in print—Nekokurage's Monthly Big Gangan version releases around the 25th while Minoji Kurata's Sunday Gene-X adaptation runs right alongside it.",
    simulpubGuide:
      "Read licensed English chapters on Square Enix's Manga UP! app, and collect physical and digital volumes from Square Enix Manga & Books or Viz Media.",
    ifYouLike: [
      { title: "Spy x Family", slug: "/manga/spy-x-family-108556" },
      { title: "Frieren", slug: "/manga/frieren-118586" },
      { title: "Monster", slug: "/manga/monster-30001" },
    ],
    metaDescription: "The Apothecary Diaries manga review, two versions explained, and Season 1 cutoff (Chapter 40). Find where to read legally on Manga UP! and Viz.",
    shortBlurb: "An apothecary's daughter in the imperial rear palace can't resist solving a poisoning mystery.",
    keywords: [
      "The Apothecary Diaries manga",
      "Apothecary Diaries manga review",
      "where to read Apothecary Diaries",
      "Apothecary Diaries Season 1 chapter",
      "Maomao manga",
      "Nekokurage",
      "Minoji Kurata",
      "Manga UP!",
      "Natsu Hyuga",
    ],
    tier: 1,
  },
  {
    slug: "boruto-two-blue-vortex",
    displayTitle: "Boruto: Two Blue Vortex",
    anilistIds: [166442],
    authorName: DEFAULT_AUTHOR,
    creators: "Masashi Kishimoto (supervision), Mikio Ikemoto (story & art)",
    publication: "V Jump",
    headline: "Boruto: Two Blue Vortex Review: Time-Skip Intensity, Monthly Schedule & Arcs",
    premise:
      "Three years after reality-rewriting Omnipotence turned the shinobi world against him, Boruto Uzumaki returns to Konoha not as the loud brat fans remember, but as a quiet, hunted rogue ninja carrying Sasuke's sword and hard-earned resolve.\n\nWhile Naruto remains sealed away and Kawaki guards a lie built on stolen memories, an even deadlier danger steps out of the shadows: sentient Shinju Divine Trees led by Jura, each hunting key villagers with cold precision. Caught between former friends who want him dead and monsters evolving by the hour, Boruto has to save a village that forgot his name.",
    editorialTake:
      "If Part 1 of Boruto tested your patience with sluggish monthly pacing and meandering setup, Two Blue Vortex flips the switch from page one. Stripping away slice-of-life detours lets Mikio Ikemoto lean into tighter, nastier high-stakes skirmishes where Boruto arrives cool-headed, drastically stronger, and unwilling to waste words. Supporting players like Shikamaru, Sarada, and Himawari finally carry meaningful agency rather than standing around watching gods trade punches.\n\nThat said, the flaws haven't vanished completely. Ikemoto's fashion-magazine character poses, belt-heavy outfits, and sparse white-space backgrounds still look starkly different from Masashi Kishimoto's classic ink dynamism, and monthly waits make tactical exchanges feel slow between plot bombshells. You also cannot jump in cold—without Naruto and Boruto Part 1, the emotional weight of Omnipotence falls flat.\n\nRead it if you grew up on Naruto and want a sharper, darker continuation after the time skip. Skip it if you disliked Part 1's alien-clan lore or want a standalone story.",
    personalNote:
      "Chapter 1's cold entrance—Boruto stepping straight onto Code's face without a hint of hesitation—instantly reset how I felt about this sequel. Seeing him wield Flying Raijin and Rasengan Uzuhiko with quiet desperation rather than brash teenage noise makes every monthly V Jump drop worth checking.",
    arcs: [
      { name: "Return to Konoha & Shinju Awakening", chapters: "Ch. 1–12", note: "Boruto returns to Konoha after three years in exile, unveils Rasengan Uzuhiko, and confronts the terrifying birth of Jura's Shinju." },
      { name: "Sand Village & Shinju Hunts", chapters: "Ch. 13–Ongoing", note: "Shikamaru covertly coordinates with Boruto as Sand Village shinobi clash against sentient Divine Trees Ryu and Matsuri." },
    ],
    startHere:
      "Finish Naruto and Boruto: Naruto Next Generations through Chapter 80 before jumping directly into Two Blue Vortex at Chapter 1—Part 1's finale sets up every memory swap.",
    statusHistory:
      "Ongoing monthly in Shueisha's V Jump since August 2023, publishing reliably around the 20th of every month at 15:00 UTC following Part 1's 80-chapter conclusion.",
    simulpubGuide:
      "Read every new chapter free at launch on MANGA Plus by Shueisha and Viz Media's Shonen Jump app, with physical English volumes published by Viz Media.",
    ifYouLike: [
      { title: "Jujutsu Kaisen", slug: "/manga/jujutsu-kaisen-101517" },
      { title: "Kagurabachi", slug: "/manga/kagurabachi-169355" },
      { title: "Legal Manga Simulpub Guide", slug: "/guides/official-manga-simulpub-guide-2026" },
    ],
    metaDescription: "Boruto: Two Blue Vortex manga review, monthly release schedule, and arc guide by Kishimoto & Ikemoto. Where to read legally on MANGA Plus and Viz.",
    shortBlurb: "The post-time-skip sequel to Boruto, darker and tighter than the first series.",
    keywords: [
      "Boruto Two Blue Vortex manga",
      "Boruto Two Blue Vortex review",
      "where to read Boruto Two Blue Vortex",
      "Mikio Ikemoto",
      "Masashi Kishimoto",
      "V Jump",
      "MANGA Plus Boruto",
      "Boruto time skip",
      "Boruto chapter guide",
    ],
    tier: 1,
  },
  {
    slug: "frieren",
    displayTitle: "Frieren: Beyond Journey's End",
    anilistIds: [118586],
    authorName: DEFAULT_AUTHOR,
    creators: "Kanehito Yamada (story), Tsukasa Abe (art)",
    publication: "Weekly Shonen Sunday",
    headline: "Frieren: Beyond Journey's End Review: Quiet Fantasy, Hiatus Status & Cutoff",
    premise:
      "Most fantasy stories end when the Demon King falls. For thousand-year-old elf mage Frieren, that ten-year quest barely registered as a blink—until she attends hero Himmel's funeral fifty years later and breaks down realizing how little she bothered knowing him.\n\nDetermined to understand fleeting human lives, Frieren retraces her old party's northern route alongside sharp-tongued apprentice Fern and timid warrior Stark. Between collecting silly folk-magic spells and clearing lingering demonic threats, every village stop quietly forces her to reckon with time, grief, and memory.",
    editorialTake:
      "Frieren succeeds by refusing to rush. Where loud shonen drag out power-ups across ten chapters, Kanehito Yamada resolves dangerous clashes in swift, surgical bursts of spell theory and timing—saving the real emotional weight for quiet meals, dusty graves, and half-remembered remarks from Himmel decades prior. Tsukasa Abe's clean, delicate ink lines give snowy valleys and small glances room to breathe.\n\nHonesty time: that deliberate stillness can feel sleepy if you read week to week, and Frieren's deadpan poker face occasionally keeps tension muted during exam arcs. Even so, major arcs like El Dorado prove Yamada can write chilling, complex antagonists when the story tightens its grip. The manga has also entered a creator-health hiatus after Chapter 147, meaning new readers hit a pause inside an intriguing political arc.\n\nRead it if you want melancholic, deeply comforting fantasy about memory and growing older. Skip it if you need high-energy comedy or continuous weekly battle hype.",
    personalNote:
      "The Golden Land arc (Chapters 81–104) is where Frieren leaped from soothing travelogue to all-time favorite for me. Macht of El Dorado is one of modern fantasy's sharpest, most unsettling antagonists, turning a dry ethical thought experiment about human guilt into genuinely haunting, unforgettable tragedy.",
    arcs: [
      { name: "Aureole Journey & First-Class Exam", chapters: "Ch. 1–60", note: "Frieren recruits Fern and Stark along the northern highway before tackling the fiercely competitive First-Class Mage Exam." },
      { name: "Divine Revolte & Golden Land", chapters: "Ch. 61–104", note: "Battles across the Northern Plateau build toward the haunting Golden Land saga starring Seven Sage Macht of El Dorado." },
      { name: "Imperial Capital / Shadow Warriors", chapters: "Ch. 118–147", note: "Imperial conspiracy and ruthless Shadow Warriors target Great Mage Serie across Volume 15 before the late-2025 break." },
    ],
    startHere:
      "Anime Season 1 ends at Chapter 60 (pick up at Chapter 61 / Volume 7); Season 2 covers through Chapter 80 (continue at Chapter 81). English Volume 15 dropped Dec 8, 2026.",
    statusHistory:
      "Currently on hiatus since October 2025 after Chapter 147 in Weekly Shonen Sunday for creators' health, with Shogakukan confirming a 2027 return alongside a Dec 2026 short spinoff.",
    simulpubGuide:
      "Read digitally via the official Viz Manga app (regional availability applies) and collect physical print and digital ebook Volumes 1–15 officially published by Viz Media.",
    ifYouLike: [
      { title: "Crunchyroll Manga & Frieren Vol. 15 News", slug: "/guides/crunchyroll-manga-december-2026-expansion-print-releases" },
      { title: "The Apothecary Diaries", slug: "/manga/the-apothecary-diaries-98529" },
      { title: "Vinland Saga", slug: "/manga/vinland-saga-30642" },
    ],
    metaDescription: "Frieren: Beyond Journey's End manga review, 2027 hiatus status, and anime Season 1–2 cutoffs (Ch. 61/81). Find where to read legally on Viz Media.",
    shortBlurb: "A thousand-year-old elf mage retraces her old party's journey to understand the friend she never really knew.",
    keywords: [
      "Frieren manga",
      "Frieren Beyond Journey's End review",
      "where to read Frieren",
      "Frieren anime ends chapter",
      "Frieren hiatus 2027",
      "Kanehito Yamada",
      "Tsukasa Abe",
      "Viz Media Frieren",
      "Frieren El Dorado",
    ],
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
    headline: "Sakamoto Days Manga Review: Complete 284-Chapter Action Craft & Anime Cutoff",
    premise:
      "Once the underworld's most feared hitman, Taro Sakamoto fell in love, got married, put on fifty happy pounds, and traded sniper rifles for apron strings at a sleepy neighborhood convenience store. All he wants is peaceful family dinners and decent store margins.\n\nNaturally, the assassin underworld refuses to let its living legend retire quietly. When a huge bounty drags ruthless killers straight to his storefront—alongside psychic rookie Shin—Sakamoto has to protect his family using mop handles, price tags, and split-second reflexes without ever breaking his strict no-kill rule.",
    editorialTake:
      "Nobody in modern Weekly Shonen Jump stages physical space quite like Yuto Suzuki. Sakamoto Days takes everyday environments—moving trains, museum galleries, cramped checkout aisles—and turns them into acrobatic playgrounds where characters bounce bullets off cutlery and dismantle rifles mid-air. Watching a chubby dad casually dismantle elite assassins using shopping baskets feels endlessly inventive, and even minor killers carry goofy, memorable fighting quirks.\n\nIf there is a weak spot, it shows up in the back half: when the story pivots into relentless boss gauntlets against Slur's Order-level threats, Suzuki's breezy slice-of-life warmth thins out and villain motivations turn slightly repetitive across consecutive ambushes. Still, with the manga cleanly wrapped at 284 chapters, none of the fights overstay their welcome for too long.\n\nRead it if you want elite John Wick-style fight choreography paired with deadpan comedy. Skip it if you need heavy philosophical drama or grounded emotional realism across long battle arcs.",
    personalNote:
      "The JCC Transfer Exam and Bangkok Museum stretches show Suzuki operating at peak visual clarity—that single panel of Takamura slicing a skyscraper support stays burned into my brain. Now that Chapter 284 wrapped the whole run cleanly, it makes for an electric, thrilling weekend binge.",
    arcs: [
      { name: "Lab & Death Row Prisoners", chapters: "Ch. 1–54", note: "Psychic ex-assassin Shin joins Sakamoto's shop just as Slur releases sadistic death-row killers across Tokyo." },
      { name: "JCC Transfer Exam & Flashback", chapters: "Ch. 55–120", note: "A tense flashback to Sakamoto's Order youth gives way to an undercover infiltration inside Japan's assassin academy." },
      { name: "Century Exhibition & Finale Saga", chapters: "Ch. 133–284", note: "The Century Exhibition ignites an all-out war between the Order and Slur through the decisive Chapter 284 series finale." },
    ],
    startHere:
      "Anime Season 1 covers roughly Chapters 1–75; continue at Chapter 76–78 after Season 1 (ahead of Season 2's Jan 18, 2027 premiere) or start at Chapter 1 for Suzuki's superior paneling.",
    statusHistory:
      "Officially concluded in Shueisha's Weekly Shonen Jump at Chapter 284 ('See You Tomorrow'). No ongoing chapter countdown remains while Anime Season 2 premieres January 18, 2027.",
    simulpubGuide:
      "Binge the complete 284-chapter series digitally through Viz Media's Shonen Jump vault and MANGA Plus, or collect physical paperback volumes published worldwide by Viz Media.",
    ifYouLike: [
      { title: "Kagurabachi", slug: "/manga/kagurabachi-169355" },
      { title: "Spy x Family", slug: "/manga/spy-x-family-108556" },
      { title: "Dandadan", slug: "/manga/dandadan-132029" },
    ],
    metaDescription: "Sakamoto Days manga review, complete 284-chapter arc map, and Season 1 cutoff (Ch. 76–78). Find where to read Yuto Suzuki's hitman series legally.",
    shortBlurb: "A feared hitman retires to run a convenience store, until his past comes looking for him.",
    keywords: [
      "Sakamoto Days manga",
      "Sakamoto Days manga review",
      "where to read Sakamoto Days",
      "Sakamoto Days chapter 284",
      "Yuto Suzuki",
      "Sakamoto Days anime cutoff",
      "Viz Shonen Jump",
      "MANGA Plus Sakamoto Days",
      "Sakamoto Days ending",
    ],
    tier: 2,
  },
  {
    slug: "kaiju-no-8",
    displayTitle: "Kaiju No. 8",
    anilistIds: [120760],
    authorName: DEFAULT_AUTHOR,
    creators: "Naoya Matsumoto",
    publication: "Shonen Jump+ · Concluded (129 Chapters)",
    headline: "Kaiju No. 8 Manga Review: 129-Chapter Binge, Season 1 Cutoff & Arc Map",
    premise:
      "At thirty-two years old, Kafka Hibino spends his days scrubbing giant monster guts off Tokyo streets—miles away from the promise he made childhood friend Mina Ashiro to stand beside her in Japan's elite Defense Force.\n\nJust when Kafka gives up for good, a tiny parasitic kaiju flies down his throat and turns him into a humanoid monster capable of leveling skyscrapers with one punch. Dubbed 'Kaiju No. 8' by authorities, he clears the Defense Force entrance exam anyway, hiding his lethal secret inside the very squad sworn to exterminate him.",
    editorialTake:
      "Starting a shonen action story with an out-of-shape thirty-two-year-old janitor immediately earns goodwill. Kafka isn't a chosen-one teenager; he is tired, insecure, and winning comrades over through hard-won cleanup knowledge and sheer grit. Naoya Matsumoto frames giant-monster collisions across sweeping, uncluttered spreads that feel huge and effortless to read in one sitting.\n\nThat brisk readability comes with noticeable trade-offs once the opening exam wraps. After Kafka's secret shakes up his unit, the plot narrows quickly into standard wave-after-wave boss brawls against Kaiju No. 9, leaving Mina and early worldbuilding weirdly sidelined for long stretches. Later chapters also rely heavily on massive single-panel poses that fly by in seconds. Still, because it wraps cleanly at 129 chapters instead of dragging past 400, the momentum rarely stalls out completely.\n\nRead it if you want punchy giant-monster spectacle, likable squad banter, and a fast completed binge. Skip it if you crave intricate political plotting.",
    personalNote:
      "Kafka's big-brother banter with prodigy Kikoru Shinomiya and dual-blade Vice-Captain Hoshina gives the First Division stretch real warmth and comedic spark. Best of all, at 129 completed chapters, you can knock out the entire manga over one lazy weekend without ever feeling burnt out inside.",
    arcs: [
      { name: "Defense Force Exam & Sagamihara", chapters: "Ch. 1–38", note: "Kafka passes the brutal Defense Force exam alongside Kikoru before transforming openly to save Sagamihara from a surprise attack." },
      { name: "First Division & No. 9 Catastrophe", chapters: "Ch. 39–100", note: "Transferred under Captain Narumi, Kafka trains beside elite fighters as Kaiju No. 9 unleashes coordinated nationwide assaults." },
      { name: "Final Defense Battle", chapters: "Ch. 101–129", note: "Japan's exhausted Defense Force makes its final stand against Kaiju No. 9's colossal fusion through the series finale." },
    ],
    startHere:
      "Anime Season 1 ends cleanly at Chapter 38 (Volume 5); jump directly into Chapter 39 to continue past the anime, or start at Chapter 1 for a fast read.",
    statusHistory:
      "Officially concluded on Shueisha's Shonen Jump+ in July 2025 at exactly 129 chapters, leaving a tight, finished catalog with zero ongoing release countdowns left to track.",
    simulpubGuide:
      "Read every single chapter from start to finish on Viz Media's Shonen Jump app and MANGA Plus, with physical English volumes published by Viz Media.",
    ifYouLike: [
      { title: "Attack on Titan", slug: "/manga/attack-on-titan-53390" },
      { title: "Dandadan", slug: "/manga/dandadan-132029" },
      { title: "Chainsaw Man", slug: "/manga/chainsaw-man-105778" },
    ],
    metaDescription: "Kaiju No. 8 manga review, complete 129-chapter arc map, and Season 1 cutoff (Chapter 39) by Naoya Matsumoto. Find where to read legally on Viz.",
    shortBlurb: "A 32-year-old cleanup worker gains kaiju powers and hides them inside the force that hunts monsters.",
    keywords: [
      "Kaiju No. 8 manga",
      "Kaiju No. 8 manga review",
      "where to read Kaiju No. 8",
      "Kaiju No. 8 Chapter 129",
      "Kaiju No. 8 Season 1 ends chapter",
      "Naoya Matsumoto",
      "Shonen Jump+",
      "Viz Media Kaiju No. 8",
      "Kaiju No. 8 arcs",
    ],
    tier: 2,
  },
  {
    slug: "chainsaw-man",
    displayTitle: "Chainsaw Man",
    anilistIds: [105778],
    authorName: DEFAULT_AUTHOR,
    creators: "Tatsuki Fujimoto",
    publication: "Weekly Shonen Jump / Shonen Jump+ · 232 Chapters",
    headline: "Chainsaw Man Manga Review: Part 1 vs. Part 2, Reze Cutoff (Ch. 53) & Guide",
    premise:
      "Starving, orphaned, and crushed by his dead father's yakuza debt, teenage Denji survives by chopping up minor devils alongside his adorable chainsaw-dog Pochita—dreaming only of jam on toast and holding a girl's hand. When mobsters ambush and butcher him, Pochita merges with Denji's heart to turn him into Chainsaw Man.\n\nDrafted on a leash by chilling Public Safety handler Makima, Denji gets real meals and wild devil-hunting partners in Aki and Power. What looks like edgy gore-comedy quickly mutates into a devastating tragedy about manipulation, loneliness, and the cost of simple wishes.",
    editorialTake:
      "Tatsuki Fujimoto edits manga panels like an avant-garde film director. Instead of explaining every punch, he cuts straight across silent hallways, absurd punchlines, and sudden explosions of carnage—letting quiet moments like drinking coffee on a porch hit harder than skyscraper battles. Part 1 (Chapters 1–97) is an astonishingly tight modern shonen classic.\n\nPart 2 shifts gears dramatically onto high schooler Asa Mitaka and the War Devil Yoru. The humor grows bleaker, page art turns rougher under Jump+ deadlines, and the spiraling Chainsaw Man Church chaos tests readers expecting non-stop Part 1 adrenaline. Still, Asa's painfully awkward interior voice makes Part 2 gripping on its own terms. Its abrupt pacing shifts and deadpan cruelty won't please everyone, yet nothing else in mainstream manga reads remotely like it. Content warning: graphic gore and psychological abuse.\n\nRead it if you want fearless storytelling that refuses shonen plot armor. Skip it if bleak endings or messy Part 2 pacing frustrate you.",
    personalNote:
      "Part 1 Chapters 53 through 97—running nonstop from International Assassins straight into the devastating Control Devil climax—remain the wildest emotional sprint I have ever read in shonen manga. If you just walked out of the Reze Arc movie, jump straight into Chapter 53 right away.",
    arcs: [
      { name: "Public Safety: Katana Man & Reze", chapters: "Ch. 1–52", note: "Denji joins Aki and Power in Public Safety, surviving Katana Man's ambush and the bittersweet Bomb Girl Reze." },
      { name: "International Assassins & Gun/Control", chapters: "Ch. 53–97", note: "Global hitmen descend on Tokyo before the Gun Devil and Makima shatter everything Denji built in Part 1's finale." },
      { name: "Part 2: School & War Devil Saga", chapters: "Ch. 98–232", note: "Shy outcast Asa Mitaka shares a body with War Devil Yoru while Tokyo fractures around the Chainsaw Man Church." },
    ],
    startHere:
      "After Anime Season 1, pick up at Chapter 39; after The Reze Arc film (Chapters 40–52), jump directly to Chapter 53 to start the International Assassins arc.",
    statusHistory:
      "Part 1 serialized in Weekly Shonen Jump (Chapters 1–97) before Part 2 moved to Shonen Jump+, wrapping at Chapter 232 in our verified schedule catalog.",
    simulpubGuide:
      "Read legally on MANGA Plus by Shueisha and Viz Media's Shonen Jump app, or pick up the Part 1 Box Set and individual volumes from Viz Media.",
    ifYouLike: [
      { title: "Chainsaw Man Complete Reading Order", slug: "/guides/chainsaw-man-reading-order-and-release-guide" },
      { title: "Jujutsu Kaisen", slug: "/manga/jujutsu-kaisen-101517" },
      { title: "Dandadan", slug: "/manga/dandadan-132029" },
    ],
    metaDescription: "Chainsaw Man manga review, Part 1 vs. Part 2 breakdown, and Reze movie cutoff (Chapter 53) by Tatsuki Fujimoto. Where to read legally on Viz.",
    shortBlurb: "A broke devil hunter merges with a chainsaw devil in a fast, cruel, strangely tender action horror.",
    keywords: [
      "Chainsaw Man manga",
      "Chainsaw Man manga review",
      "where to read Chainsaw Man",
      "Chainsaw Man Reze movie chapter",
      "Tatsuki Fujimoto",
      "Chainsaw Man Part 2",
      "MANGA Plus Chainsaw Man",
      "Viz Shonen Jump",
      "Chainsaw Man arcs",
    ],
    tier: 2,
  },
  {
    slug: "jujutsu-kaisen",
    displayTitle: "Jujutsu Kaisen",
    anilistIds: [101517],
    authorName: DEFAULT_AUTHOR,
    creators: "Gege Akutami",
    publication: "Weekly Shonen Jump · Concluded 2024 (271 Chapters)",
    headline: "Jujutsu Kaisen Manga Review: Shibuya, Culling Game Cutoff & 271-Chapter Map",
    premise:
      "High school track prodigy Yuji Itadori wants an ordinary life—until a cursed talisman unravels at his school and he swallows the rotted finger of Ryomen Sukuna, history's deadliest King of Curses, to save his friends. Miraculously keeping control of his body, Yuji is sentenced to deferred execution.\n\nEnrolled at Tokyo Jujutsu High under eccentric powerhouse Satoru Gojo, Yuji teams with Megumi Fushiguro and Nobara Kugisaki to hunt down Sukuna's remaining nineteen fingers before curses and ruthless jujutsu elders decide his fate for him.",
    editorialTake:
      "Gege Akutami builds one of battle shonen's sharpest combat engines: Domain Expansions, Binding Vows, and cursed energy rules that let clever underdogs outthink stronger monsters through spatial tricks rather than raw rage. Akutami's sketchy, ferocious ink brushwork during peak clashes gives every Black Flash visceral weight, and when the Shibuya Incident hits, Jujutsu Kaisen drops every safe school-tournament comfort blanket immediately.\n\nThat intensity eventually strains under its own rules. Once the Culling Game and Shinjuku Showdown arrive, sprawling casts of reincarnated sorcerers, hyper-technical narration boxes, and nonstop back-to-back boss gauntlets leave major characters underdeveloped. The Chapter 271 finale also left loose lore threads hanging and split fans cleanly down the middle. Still, as an adrenaline-soaked dark fantasy sprint, its finest peaks remain genuinely electrifying.\n\nRead it if you want tactical supernatural brawls and bold villain turns. Skip it if dense power-system exposition or abrupt late-series character exits irritate you over time.",
    personalNote:
      "The Shibuya Incident (Chapters 79–136) is still the exact moment Jujutsu Kaisen shattered its own training-school shell wide open. Reading Satoru Gojo's tragic Hidden Inventory flashback right before Shibuya hits like watching dominoes tip in agonizing slow motion toward one catastrophic Halloween night across Tokyo.",
    arcs: [
      { name: "Cursed Training & Kyoto Goodwill", chapters: "Ch. 1–64", note: "Yuji learns cursed energy basics, faces shapeshifter Mahito, and clashes with Kyoto rivals during a chaotic goodwill event." },
      { name: "Hidden Inventory & Shibuya", chapters: "Ch. 65–136", note: "Satoru Gojo's tragic teenage mission leads straight into October 31's devastating trap inside Shibuya Station." },
      { name: "Culling Game Arc", chapters: "Ch. 137–221", note: "Kenjaku triggers a nationwide colony death game forcing surviving sorcerers to fight resurrected ancient players for points." },
      { name: "Shinjuku Showdown", chapters: "Ch. 222–271", note: "The monumental showdown between Gojo and Sukuna kicks off an exhausting final gauntlet through Chapter 271." },
    ],
    startHere:
      "Anime Season 2 wraps at Chapter 136 (start at Chapter 137 / Volume 16); fans continuing past Season 3 (Culling Game Part 1) jump into late Culling Game battles toward Shinjuku.",
    statusHistory:
      "Concluded in Shueisha's Weekly Shonen Jump in September 2024 at 271 chapters across 30 volumes, with Anime Season 4 (Culling Game Part 2) officially announced.",
    simulpubGuide:
      "Read the complete 271-chapter digital archive via Viz Media's Shonen Jump app and MANGA Plus, with full English paperback volumes published worldwide by Viz Media.",
    ifYouLike: [
      { title: "Jujutsu Kaisen Manga Continuation Guide", slug: "/guides/jujutsu-kaisen-manga-continuation-and-culling-game-guide" },
      { title: "Chainsaw Man", slug: "/manga/chainsaw-man-105778" },
      { title: "Hunter x Hunter", slug: "/manga/hunter-x-hunter-30026" },
    ],
    metaDescription: "Jujutsu Kaisen manga review, complete 271-chapter arc map, and Season 2–3 cutoffs by Gege Akutami. Where to read the finished series on Viz.",
    shortBlurb: "A high schooler hosts the strongest curse in history and gets pulled into a world of sorcerers.",
    keywords: [
      "Jujutsu Kaisen manga",
      "Jujutsu Kaisen manga review",
      "where to read Jujutsu Kaisen",
      "Gege Akutami",
      "Jujutsu Kaisen Season 2 chapter",
      "Culling Game arc",
      "Shinjuku Showdown",
      "Viz Shonen Jump",
      "Jujutsu Kaisen ending",
    ],
    tier: 2,
  },
  {
    slug: "hunter-x-hunter",
    displayTitle: "Hunter x Hunter",
    anilistIds: [30026],
    authorName: DEFAULT_AUTHOR,
    creators: "Yoshihiro Togashi",
    publication: "Weekly Shonen Jump · Irregular Serialization",
    headline: "Hunter x Hunter Manga Review: Nen Strategy, Chapter 340 Cutoff & Hiatus Guide",
    premise:
      "Twelve-year-old Gon Freecss grows up on quiet Whale Island believing his parents died long ago—until he learns his father Ging is alive and one of the world's rarest elite Hunters. Determined to find out why someone would abandon family for that title, Gon sets off to pass the notoriously lethal Hunter Exam.\n\nAlong the way he bonds with sheltered assassin heir Killua Zoldyck, clan-survivor Kurapika, and aspiring doctor Leorio. What begins as an upbeat adventure quickly morphs into ruthless underworld crime, mind-game duels, and existential war.",
    editorialTake:
      "Yoshihiro Togashi refuses to repeat himself for even two arcs in a row. One stretch is a bright tournament exam, the next a noir mafia heist, a collectible-card RPG, and then a devastating philosophical war against humanity's predators. Binding it all together is Nen—still shonen's sharpest power system, where custom restrictions, clever contracts, and psychological reads beat raw muscle every time.\n\nBe warned before diving in, though. Togashi's chronic back pain means years-long hiatuses hang over every cliffhanger, early Greed Island chapters can feel mechanically bogged down, and the ongoing Succession Contest runs as dense with political prose boxes as a sprawling crime novel. Art polish also swings wildly between sketchy magazine pages and gorgeous volume redraws.\n\nRead it if you want smart, genre-shifting storytelling and unforgettable villain arcs like Yorknew and Chimera Ant. Skip it if multi-year hiatuses or text-heavy political intrigue wear out your patience over long stretches.",
    personalNote:
      "Yorknew City (Chapters 64–119) remains my favorite piece of crime-thriller pacing in Weekly Shonen Jump—watching Kurapika corner the Phantom Troupe across darkened hotel lobbies is breathless. Then Chimera Ant arrives, slows time down to seconds per chapter, and pushes the emotional ceiling twice as high.",
    arcs: [
      { name: "Hunter Exam & Heavens Arena", chapters: "Ch. 1–63", note: "Gon forms his core quartet during the deadly Hunter Exam before unlocking Nen inside Heavens Arena." },
      { name: "Yorknew City & Greed Island", chapters: "Ch. 64–185", note: "Kurapika hunts the Phantom Troupe through Yorknew auctions while Gon and Killua clear Ging's custom RPG." },
      { name: "Chimera Ant & Election", chapters: "Ch. 186–339", note: "King Meruem forces humanity to confront monstrous evolution before Hunters clash over a chaotic chairman election." },
      { name: "Succession Contest Arc", chapters: "Ch. 340–Ongoing", note: "Kurapika navigates lethal Kakin royal succession politics aboard the massive Black Whale voyage toward the Dark Continent." },
    ],
    startHere:
      "The 2011 anime adaptation wraps cleanly at Chapter 339 (Volume 32); jump straight to Chapter 340 to enter the ongoing Succession Contest aboard the Black Whale.",
    statusHistory:
      "Serialized irregularly in Shueisha's Weekly Shonen Jump since March 1998, publishing in periodic ten-chapter batches separated by multi-year health hiatuses for manga creator Yoshihiro Togashi.",
    simulpubGuide:
      "Read official English chapters digitally through Viz Media's Shonen Jump app and MANGA Plus, with complete physical paperback volume editions published nationwide by Viz Media.",
    ifYouLike: [
      { title: "Hunter x Hunter Succession Contest Guide", slug: "/guides/hunter-x-hunter-succession-contest-arc-guide" },
      { title: "Jujutsu Kaisen", slug: "/manga/jujutsu-kaisen-101517" },
      { title: "One Piece", slug: "/manga/one-piece-30013" },
    ],
    metaDescription: "Hunter x Hunter manga review, Chapter 340 anime cutoff, and Nen arc map by Yoshihiro Togashi. Check hiatus history and where to read on Viz.",
    shortBlurb: "A boy becomes a Hunter to find his father, and runs into one of shonen's smartest power systems.",
    keywords: [
      "Hunter x Hunter manga",
      "Hunter x Hunter review",
      "where to read Hunter x Hunter",
      "Hunter x Hunter anime ends chapter",
      "Yoshihiro Togashi",
      "Hunter x Hunter hiatus",
      "Succession Contest arc",
      "Viz Shonen Jump",
      "MANGA Plus Hunter x Hunter",
    ],
    tier: 2,
  },
  {
    slug: "my-hero-academia",
    displayTitle: "My Hero Academia",
    anilistIds: [85486],
    authorName: DEFAULT_AUTHOR,
    creators: "Kohei Horikoshi",
    publication: "Weekly Shonen Jump · Concluded 2024 (430 Chapters)",
    headline: "My Hero Academia Manga Review: Complete 430-Chapter Run, Highs & Where to Read",
    premise:
      "In a world where eighty percent of humanity manifests superpowers called Quirks, Quirkless middle-schooler Izuku 'Deku' Midoriya scribbles hero battle notes in tattered notebooks while refusing to abandon his impossible dream. Everything changes after a desperate street rescue catches the eye of weakened top hero All Might.\n\nInherited with the stockpiling power One For All, Deku enters elite U.A. High School alongside explosive rival Bakugo and classmates fighting to earn hero licenses—even as Tomura Shigaraki and the League of Villains quietly prepare to tear hero society apart.",
    editorialTake:
      "Kohei Horikoshi draws superhero comics with unmistakable joy. Early arcs nail that underdog school-festival warmth while twisting comic tropes into clever, tactile battles—watching Deku break his own fingers just to squeeze out one shockwave makes every early win hurt. When Horikoshi switches into shadowed horror linework for villains like Shigaraki and Dabi, his ink hatching looks genuinely chilling.\n\nThe back half struggles to stay as focused. Once the Paranormal Liberation War erupts, cast bloat explodes—dozens of pro heroes and Class 1-A students fight for tiny scraps of panel time while Dark Deku and Final War pacing lurches between emotional peaks and stretched skirmishes. The Chapter 430 finale also sparked fierce debate over Deku's quiet epilogue, though the completed run feels much smoother when read in bulk.\n\nRead it if you want heartfelt superhero ideals, slick ink art, and explosive early arcs. Skip it if late-series war sprawl puts you off completely.",
    personalNote:
      "My Villain Academia (Chapters 218–240) remains my favorite pivot in the entire manga. Handing the spotlight straight to Shigaraki, Twice, and Toga for twenty chapters turned flat comic rogues into tragic outcasts—and made every later clash against U.A. students sting twice as hard emotionally today.",
    arcs: [
      { name: "U.A. Beginnings & Stain", chapters: "Ch. 1–69", note: "Deku enters U.A. High, clashes fiercely at the Sports Festival, and confronts Hero Killer Stain alongside Iida and Todoroki." },
      { name: "Kamino to Overhaul", chapters: "Ch. 70–162", note: "All Might burns out his final embers at Kamino before Deku fights Overhaul to save young Eri." },
      { name: "Paranormal Liberation War", chapters: "Ch. 253–306", note: "An all-out war shatters Japan's faith in heroes, driving a battered Deku into lonely street vigilantism." },
      { name: "Final War & Epilogue", chapters: "Ch. 343–430", note: "Exhausted students and pro heroes unite against Shigaraki and All For One through the decisive Chapter 430 epilogue." },
    ],
    startHere:
      "Start at Chapter 1 to savor Horikoshi's expressive ink textures, or jump into the closing Final War stretch around Chapter 398+ past Anime Season 7 to read the complete ending.",
    statusHistory:
      "Officially concluded in Shueisha's Weekly Shonen Jump in August 2024 after 430 chapters across 42 volumes, including bonus epilogue pages collected in the final volume.",
    simulpubGuide:
      "Read all 430 chapters digitally on Viz Media's Shonen Jump app and MANGA Plus, or collect box sets and paperback volumes published by Viz Media.",
    ifYouLike: [
      { title: "One-Punch Man", slug: "/manga/one-punch-man-74347" },
      { title: "Black Clover & Legal Simulpubs", slug: "/guides/official-manga-simulpub-guide-2026" },
      { title: "Jujutsu Kaisen", slug: "/manga/jujutsu-kaisen-101517" },
    ],
    metaDescription: "My Hero Academia manga review, complete 430-chapter arc map, and ending notes by Kohei Horikoshi. Find where to read legally on Viz and MANGA Plus.",
    shortBlurb: "A boy born without a Quirk inherits a legend's power and trains to become a hero.",
    keywords: [
      "My Hero Academia manga",
      "My Hero Academia review",
      "where to read My Hero Academia",
      "Kohei Horikoshi",
      "My Hero Academia Chapter 430",
      "My Villain Academia",
      "Viz Shonen Jump",
      "MANGA Plus My Hero Academia",
      "MHA arc guide",
    ],
    tier: 2,
  },
  {
    slug: "demon-slayer",
    displayTitle: "Demon Slayer: Kimetsu no Yaiba",
    anilistIds: [87216],
    authorName: DEFAULT_AUTHOR,
    creators: "Koyoharu Gotouge",
    publication: "Weekly Shonen Jump · Concluded 2020 (205 Chapters)",
    headline: "Demon Slayer Manga Review: Infinity Castle Cutoff (Ch. 140) & 205-Chapter Binge",
    premise:
      "Kind-hearted charcoal seller Tanjiro Kamado treks down a snowy mountain home only to find his family slaughtered by a demon—leaving solely his younger sister Nezuko clinging to life, newly transformed into a demon herself. Miraculously, Nezuko resists attacking humans.\n\nGuided by scarred swordsman Giyu Tomioka, Tanjiro undergoes grueling sword training to join the secretive Demon Slayer Corps. Traveling Taisho-era Japan alongside cowardly lightning user Zenitsu and boar-headed wildling Inosuke, he hunts the Twelve Kizuki seeking a cure for Nezuko and revenge against demon progenitor Muzan Kibutsuji.",
    editorialTake:
      "Demon Slayer's secret weapon isn't intricate lore—it is restraint. At 205 chapters and 23 volumes, Koyoharu Gotouge tells a lean, urgent story that never meanders into bloated filler tournaments. Each Upper Rank battle carries ferocious emotional weight, and Gotouge refuses to let villains off the hook even while showing the lonely human tragedies that broke them before becoming monsters.\n\nHonesty check: if you come straight from ufotable's jaw-dropping anime, the manga's rough early linework and stiff comedic doodles can feel jarring at first. Combat structures also follow a predictable rhythm—find demon, lose ground, unlock Breathing mark flashback, decapitate—and Muzan's final battle relies heavily on relentless endurance brawling rather than clever tactics. By Infinity Castle, though, Gotouge's scrappy ink energy fits the desperation perfectly.\n\nRead it if you want a brisk, heartfelt dark-fantasy binge with zero padding and tearful farewells. Skip it if flashy visual polish matters more to you than punchy pacing.",
    personalNote:
      "Entertainment District straight through Infinity Castle moves so fast that even anime-first readers usually tear through the remaining chapters in two late evenings. Watching every surviving Hashira throw their lives into one shifting wooden fortress gives the closing stretch relentless, deeply moving, heart-wrenching emotional momentum.",
    arcs: [
      { name: "Mount Natagumo & Mugen Train", chapters: "Ch. 1–66", note: "Tanjiro masters Water Breathing, teams with Zenitsu and Inosuke, and fights alongside Flame Hashira Rengoku aboard the Mugen Train." },
      { name: "Entertainment District & Swordsmith", chapters: "Ch. 67–127", note: "Brutal battles in Yoshiwara's Entertainment District and the hidden Swordsmith Village deliver the Corps' first Upper Rank victories." },
      { name: "Hashira Training Arc", chapters: "Ch. 128–139", note: "Surviving Demon Slayers endure brutal Hashira conditioning right before Muzan launches his surprise raid on Ubuyashiki." },
      { name: "Infinity Castle & Sunrise", chapters: "Ch. 140–205", note: "Everyone plunges into Nakime's shifting Infinity Castle for desperate final duels against the remaining Upper Moons and Muzan." },
    ],
    startHere:
      "Anime viewers caught up through Hashira Training should jump right into the Infinity Castle climax at Chapter 140 (Volume 16), or binge all 205 chapters from Chapter 1.",
    statusHistory:
      "Officially concluded in Shueisha's Weekly Shonen Jump in May 2020 at 205 chapters across 23 volumes, making it one of modern shonen's cleanest complete binges.",
    simulpubGuide:
      "Read the entire 205-chapter digital series on Viz Media's Shonen Jump app or MANGA Plus, or pick up the Complete 23-Volume Box Set from Viz Media.",
    ifYouLike: [
      { title: "Kagurabachi", slug: "/manga/kagurabachi-169355" },
      { title: "Jujutsu Kaisen", slug: "/manga/jujutsu-kaisen-101517" },
      { title: "Fullmetal Alchemist", slug: "/manga/fullmetal-alchemist-30025" },
    ],
    metaDescription: "Demon Slayer manga review, Infinity Castle cutoff (Chapter 140), and 205-chapter arc map by Koyoharu Gotouge. Where to read legally on Viz Media.",
    shortBlurb: "A boy joins the Demon Slayer Corps to cure his sister and avenge his family.",
    keywords: [
      "Demon Slayer manga",
      "Kimetsu no Yaiba manga review",
      "where to read Demon Slayer",
      "Demon Slayer Infinity Castle chapter",
      "Koyoharu Gotouge",
      "Demon Slayer Chapter 140",
      "Viz Shonen Jump",
      "Demon Slayer Box Set",
      "Demon Slayer arcs",
    ],
    tier: 2,
  },
  {
    slug: "attack-on-titan",
    displayTitle: "Attack on Titan",
    anilistIds: [53390, 30130],
    authorName: DEFAULT_AUTHOR,
    creators: "Hajime Isayama",
    publication: "Bessatsu Shonen Magazine · Concluded 2021 (139 Chapters)",
    headline: "Attack on Titan Manga Review: Basement Reveals, 139-Chapter Saga & Where to Read",
    premise:
      "For a century, humanity survived inside three towering concentric walls built to keep out grotesque, man-eating Titans. Teenager Eren Yeager dreams of joining the daring Survey Corps to explore the outside world alongside fiercely protective Mikasa Ackerman and strategist Armin Arlert.\n\nThat fragile illusion shatters when a colossal skinless Titan kicks open Wall Maria's outer gate, sending horrors pouring through Shiganshina. Joining the military to wipe every Titan off the earth, Eren soon uncovers buried royal secrets inside his own father's locked basement that rewrite everything humanity believes.",
    editorialTake:
      "Hajime Isayama pulled off one of manga's boldest tonal pivots. What opens as claustrophobic survival horror gradually strips away its walls to become a bleak political war drama about propaganda, generational trauma, and cyclical hatred. Re-reading Volumes 1 through 22 after learning the basement truth feels uncanny: tiny background glances and throwaway dialogue from Chapter 2 suddenly snap into devastating focus.\n\nGetting there takes tolerance for rough edges. Isayama's early pencil anatomy is famously clunky—faces look stiff and proportions wobble noticeably in early chapters—before his brushwork sharpens into genuinely haunting spectacle. The Chapter 139 ending remains one of manga's most divisive finales, squeezing massive thematic knots into hurried closing pages, yet its brutal thematic ironies hit like few other series.\n\nRead it if you want gripping mystery-box payoffs and ruthless moral ambiguity where heroes turn unrecognizable. Skip it if bleak wartime cynicism or a polarizing finale ruins a long journey for you.",
    personalNote:
      "Return to Shiganshina (Chapters 73–90) is still one of the cleanest narrative payoffs I have ever read in manga. Watching Erwin's desperate cavalry charge give way to Grisha Yeager's locked basement instantly alters the genre of every single volume sitting behind it on your shelf.",
    arcs: [
      { name: "Fall of Shiganshina & Trost", chapters: "Ch. 1–34", note: "The Colossal Titan breaches Wall Maria, forcing Eren's rookie class into bloody urban survival and Shifter betrayals." },
      { name: "Uprising & Return to Shiganshina", chapters: "Ch. 51–90", note: "The Survey Corps overthrows a corrupt royal regime inside the walls before fighting desperately to reach Eren's basement." },
      { name: "Marley & War for Paradis", chapters: "Ch. 91–139", note: "Perspective flips across the sea to Marley, sparking a global war over Paradis Island and the Rumbling finale." },
    ],
    startHere:
      "Start right at Chapter 1 because the manga trims early anime padding, restores key Uprising political scenes, and rewards close attention to subtle early dialogue cues.",
    statusHistory:
      "Officially concluded in Kodansha's Bessatsu Shonen Magazine in April 2021 at 139 chapters across 34 volumes, standing complete with extra bonus finale pages now included.",
    simulpubGuide:
      "Read digitally on Kodansha's K Manga app and Crunchyroll Manga, or collect complete box sets and oversized hardcover Colossal Editions published nationwide by Kodansha USA.",
    ifYouLike: [
      { title: "Vinland Saga", slug: "/manga/vinland-saga-30642" },
      { title: "Fullmetal Alchemist", slug: "/manga/fullmetal-alchemist-30025" },
      { title: "The Promised Neverland", slug: "/manga/the-promised-neverland-87423" },
    ],
    metaDescription: "Attack on Titan manga review, complete 139-chapter arc map, and basement guide by Hajime Isayama. Where to read legally on K Manga and Kodansha.",
    shortBlurb: "Humanity hides behind walls from man-eating giants, until the walls fall.",
    keywords: [
      "Attack on Titan manga",
      "Attack on Titan manga review",
      "where to read Attack on Titan",
      "Hajime Isayama",
      "Attack on Titan Chapter 139",
      "Bessatsu Shonen Magazine",
      "K Manga Attack on Titan",
      "Kodansha USA",
      "Attack on Titan arcs",
    ],
    tier: 2,
  },
  {
    slug: "tokyo-ghoul",
    displayTitle: "Tokyo Ghoul",
    anilistIds: [63327, 85611],
    authorName: DEFAULT_AUTHOR,
    creators: "Sui Ishida",
    publication: "Weekly Young Jump · Concluded (143 + 179 Chapters)",
    headline: "Tokyo Ghoul & :re Manga Review: Reading Order, Anime Fixes & Legal Links",
    premise:
      "Bookish Tokyo college student Ken Kaneki barely notices the hidden war between ordinary citizens and flesh-eating ghouls lurking in city alleys—until a fateful date goes horrifically wrong. Waking up in a hospital bed with transplanted ghoul organs, Kaneki discovers human food tastes like ash and his own hunger wants meat.\n\nTaken in by the compassionate ghoul-run café Anteiku, he tries clinging to his humanity while avoiding CCG investigators. Captured, broken, and forced to pick sides, Kaneki tumbles into an escalating tragedy spanning both Tokyo Ghoul and its sequel, :re.",
    editorialTake:
      "Sui Ishida draws psychological collapse better than almost anyone in modern seinen. When Kaneki cracks under torture, the ink splatters, scribbled calligraphy, and fragmented black-and-white double spreads don't just depict horror—they put you inside his splintering head. Part 1 (143 chapters) moves like a tight, suffocating tragedy where café warmth clashes sharply against underground cannibalism.\n\nSequel Tokyo Ghoul:re widens the lens onto CCG investigator Haise Sasaki and his Quinx squad. While the fresh perspective sparks brilliant dramatic irony, :re later clogs up with dozens of nearly interchangeable investigators, muddy monochrome battle layouts, and a final Dragon arc that sprints too fast toward closure. Still, compared to the butchered anime—especially Root A's alternate route—the manga is in another league entirely. Content warning: graphic torture, body horror, and gore.\n\nRead it if you want haunting identity horror and raw painterly art. Skip it if sprawling late-series casts or bleak violence overwhelm you.",
    personalNote:
      "Never skip straight into Tokyo Ghoul:re after finishing the anime. Anime Season 2 (Root A) rewrote Part 1's entire second half, erasing Kaneki's own investigation and key Anteiku café backstories, leaving anime-only fans totally lost on the major plot revelations that drive :re forward cleanly.",
    arcs: [
      { name: "Anteiku & Aogiri Tree (Part 1)", chapters: "Ch. 1–79", note: "Kaneki learns to survive at Anteiku before surviving Jason's brutal torture and embracing his monstrous ghoul side." },
      { name: "Owl Suppression Finale (Part 1)", chapters: "Ch. 80–143", note: "Kaneki investigates Aogiri Tree's origins right before the CCG launches a devastating snowy raid on Anteiku." },
      { name: "Quinx & Cochlea/Dragon (:re)", chapters: "Ch. 1–179 (:re)", note: "Amnesiac investigator Haise Sasaki leads the Quinx squad through Cochlea, Rue Island, and Tokyo's true Dragon finale." },
    ],
    startHere:
      "Always start at Tokyo Ghoul Chapter 1 rather than jumping in from the anime, and move straight into Tokyo Ghoul:re Chapter 1 after Chapter 143.",
    statusHistory:
      "Both Tokyo Ghoul (143 chapters) and sequel Tokyo Ghoul:re (179 chapters) are complete in Weekly Young Jump, while creator Sui Ishida now serializes Choujin X.",
    simulpubGuide:
      "Read the complete digital catalog on Viz Media's Shonen Jump app, or pick up the complete physical box sets for both series from Viz Media.",
    ifYouLike: [
      { title: "Tokyo Ghoul & :re Complete Reading Order", slug: "/guides/tokyo-ghoul-and-tokyo-ghoul-re-complete-reading-guide" },
      { title: "Choujin X", slug: "/manga/choujin-x-126693" },
      { title: "Chainsaw Man", slug: "/manga/chainsaw-man-105778" },
    ],
    metaDescription: "Tokyo Ghoul & :re manga review, reading order, and anime Root A differences by Sui Ishida. Find where to read legally via Viz Media box sets.",
    shortBlurb: "A shy student becomes half ghoul and has to live between two worlds.",
    keywords: [
      "Tokyo Ghoul manga",
      "Tokyo Ghoul manga review",
      "Tokyo Ghoul reading order",
      "Tokyo Ghoul re",
      "Sui Ishida",
      "where to read Tokyo Ghoul",
      "Tokyo Ghoul Root A differences",
      "Viz Media Tokyo Ghoul",
      "Weekly Young Jump",
    ],
    tier: 2,
  },
  {
    slug: "berserk",
    displayTitle: "Berserk",
    anilistIds: [30002],
    authorName: DEFAULT_AUTHOR,
    creators: "Kentaro Miura (1989–2021), Studio Gaga & Kouji Mori (2022–Present)",
    publication: "Young Animal",
    headline: "Berserk Manga Review: Golden Age, Studio Gaga Continuation & Deluxe Guide",
    premise:
      "Known only as the Black Swordsman, scarred mercenary Guts wanders a cursed medieval world hauling an impossibly massive slab of iron called the Dragonslayer. Marked on his neck with a bleeding Brand of Sacrifice, he draws hungry demons every night—and hunts the demonic God Hand out of raw spite.\n\nBehind his rage lies the Golden Age: years spent fighting beside charismatic mercenary captain Griffith and fierce warrior Casca inside the Band of the Hawk, before ambition, love, and cosmic betrayal shattered everything in a single blood-red Eclipse.",
    editorialTake:
      "Kentaro Miura's draftsmanship sits in rarefied air. From tattered cloak folds and rusted armor rivets to impossible demonic cathedrals built out of bone and shadow, single pages look like museum engravings. Yet Berserk isn't grimdark shock value for its own sake—its true core is whether a man hollowed out by trauma can still let himself protect other people rather than swinging his sword alone forever.\n\nThe Golden Age flashback remains one of comics' richest character tragedies, though later Conviction and Fantasia arcs slow down into long sea voyages and sprawling fantasy party banter. Following Miura's passing in May 2021, lifelong friend Kouji Mori and Miura's assistants at Studio Gaga have carefully continued the story from his final outlines—faithful in spirit, though understandably quieter in line density. Content warning: extreme violence, gore, and graphic sexual assault.\n\nRead it if you want unforgettable dark fantasy and hard-won resilience. Skip it if severe trauma triggers or an uncertain continuation pace bother you.",
    personalNote:
      "Skip the awkward 2016 CGI anime completely and read from Volume 1 inside Dark Horse's oversized Deluxe Hardcovers. Seeing Miura's sweeping double-page spreads, especially the Berserker Armor's eruption and Falconia's uncanny skyline, printed at full scale makes every crosshatched shadow hit twice as hard on paper.",
    arcs: [
      { name: "Black Swordsman Arc", chapters: "Ch. 0A–0P (Vol. 1–3)", note: "Demon-hunted Guts meets cheeky elf Puck and introduces his bitter hatred toward Griffith and the God Hand." },
      { name: "Golden Age Arc", chapters: "Ch. 0I–94 (Vol. 3–14)", note: "Young Guts rises with Griffith's Band of the Hawk and Casca until the catastrophic Eclipse shatters their lives." },
      { name: "Conviction & Falcon of Millennium", chapters: "Ch. 95–307", note: "Guts battles Inquisitor zealots, dons the punishing Berserker Armor, and watches Griffith erect mythic kingdom Falconia." },
      { name: "Fantasia & Kushan / Studio Gaga", chapters: "Ch. 308–Ongoing", note: "Guts reaches fairy island Elfhelm before Kouji Mori and Studio Gaga pick up the Kushan-bound continuation past Chapter 365." },
    ],
    startHere:
      "Start right at Volume 1 (Chapter 0A, Black Swordsman) in original release order; the classic 1997 TV anime adapts only the Golden Age flashback arc.",
    statusHistory:
      "Irregular serialization in Hakusensha's Young Animal magazine continues carefully under Studio Gaga and Kouji Mori following creator Kentaro Miura's tragic passing back in May 2021.",
    simulpubGuide:
      "Officially published in English through oversized hardcover Deluxe Editions, standard paperback volumes, and authorized digital storefront editions licensed nationwide across stores by Dark Horse Comics.",
    ifYouLike: [
      { title: "Berserk Chronology & Arc Order Guide", slug: "/guides/berserk-reading-order-and-arc-chronology-guide" },
      { title: "Vinland Saga", slug: "/manga/vinland-saga-30642" },
      { title: "Vagabond", slug: "/manga/vagabond-30656" },
    ],
    metaDescription: "Berserk manga review, reading order, content notes, and Studio Gaga status by Kentaro Miura. Find where to buy Dark Horse Deluxe Editions legally.",
    shortBlurb: "A lone swordsman with a giant blade is hunted by demons, and by his past with the Band of the Hawk.",
    keywords: [
      "Berserk manga",
      "Berserk manga review",
      "Berserk reading order",
      "Kentaro Miura",
      "Studio Gaga Berserk",
      "Kouji Mori",
      "Dark Horse Berserk",
      "Golden Age arc",
      "where to read Berserk",
    ],
    tier: 2,
  },
  {
    slug: "vagabond",
    displayTitle: "Vagabond",
    anilistIds: [30656],
    authorName: DEFAULT_AUTHOR,
    creators: "Takehiko Inoue (based on Eiji Yoshikawa's Musashi)",
    publication: "Weekly Morning · On Hiatus Since 2015 (327 Chapters)",
    headline: "Vagabond Manga Review: Brush Artistry, 327 Chapters & 2015 Hiatus Guide",
    premise:
      "Surviving the brutal aftermath of the Battle of Sekigahara, hot-blooded seventeen-year-old Shinmen Takezo crawls home to Miyamoto Village branded a murderous outcast. Pursued by bounty hunters and haunted by his own violent rage, he accepts a monk's advice to cast off his old name and step onto the road as Miyamoto Musashi.\n\nLoosely adapted from Eiji Yoshikawa's classic novel, Vagabond tracks Musashi across early Edo Japan—testing his wooden and steel blades against proud dojo masters while quietly discovering what 'invincible under the heavens' actually means.",
    editorialTake:
      "Takehiko Inoue—already famous for Slam Dunk—transformed his entire drawing style for Vagabond, trading crisp sports pens for expressive sumi-e ink brushes. Sunlight dappling across forest leaves, sweat freezing on scarred knuckles, and ten-page stretches of total silence carry more dramatic tension than most dialogue-heavy epics. Watching Musashi soften from a feral animal into someone capable of planting rice and regretting bloodshed feels deeply earned.\n\nThat very evolution makes the series' greatest heartbreak unavoidable: Vagabond has sat on indefinite hiatus at Chapter 327 since May 2015, leaving Musashi's fateful duel with deaf swordsman Sasaki Kojiro unresolved. Earlier violent streaks can also test readers who prefer tighter plotting over meditative detours. Still, Inoue's 2008 Exhibition epilogue chapter offers a quiet closing glimpse for longtime readers.\n\nRead it if you appreciate jaw-dropping brush artistry and philosophical character growth, even unfinished. Skip it if an open-ended cliffhanger from 2015 is a dealbreaker for you.",
    personalNote:
      "Even knowing the story stops at Chapter 327, the seventy-man Yoshioka showdown followed straight by the quiet Farming Arc makes Vagabond mandatory reading. Watching Musashi fail repeatedly at tilling dry earth and soil hits me far harder emotionally than half the sword duels anywhere in comics.",
    arcs: [
      { name: "Takezo & Hozoin Arcs", chapters: "Ch. 1–75", note: "Takezo sheds his violent name to become Musashi, clashing early with the terrifying spear masters of Hozoin temple." },
      { name: "Yoshioka School Arc", chapters: "Ch. 180–242", note: "Musashi challenges Kyoto's prestigious Yoshioka dojo in an exhausting, unforgettable solo clash against seventy swordsmen." },
      { name: "Farming & Post-Yoshioka", chapters: "Ch. 301–327", note: "Exhausted and limping, Musashi struggles to feed a starving village through rice farming right before the 2015 hiatus." },
    ],
    startHere:
      "Start right at Chapter 1 because no anime adaptation exists, and Viz Media's oversized VizBig 3-in-1 paperbacks or Definitive Editions showcase Inoue's sumi-e brushwork cleanly.",
    statusHistory:
      "On indefinite hiatus from Kodansha's Weekly Morning magazine since May 2015 at Chapter 327 across 37 volumes, with no official return or continuation date yet announced.",
    simulpubGuide:
      "Officially published in English physical print editions, including VizBig 3-in-1 paperbacks and oversized hardcover Definitive Editions, by Viz Media with no legal digital edition available.",
    ifYouLike: [
      { title: "Vinland Saga", slug: "/manga/vinland-saga-30642" },
      { title: "Berserk", slug: "/manga/berserk-30002" },
      { title: "Kingdom", slug: "/manga/kingdom-46765" },
    ],
    metaDescription: "Vagabond manga review, 2015 hiatus context, and Musashi arc map by Takehiko Inoue. Find where to buy official VizBig and Definitive Editions.",
    shortBlurb: "A violent young man slowly becomes Japan's most famous swordsman in a quiet, ink-drawn epic.",
    keywords: [
      "Vagabond manga",
      "Vagabond manga review",
      "Takehiko Inoue",
      "Vagabond hiatus",
      "where to read Vagabond",
      "Vagabond Chapter 327",
      "VizBig Vagabond",
      "Miyamoto Musashi manga",
      "seinen manga",
    ],
    tier: 2,
  },
  {
    slug: "vinland-saga",
    displayTitle: "Vinland Saga",
    anilistIds: [30642],
    authorName: DEFAULT_AUTHOR,
    creators: "Makoto Yukimura",
    publication: "Monthly Afternoon · Concluded 2025 (220 Chapters)",
    headline: "Vinland Saga Manga Review: 220-Chapter Finale, Season 2 Cutoff & Arc Map",
    premise:
      "Raised on Viking tales of a lush western paradise called Vinland, young Icelander Thorfinn loses his peaceful childhood the day cunning mercenary captain Askeladd murders his honorable father, Thors. Blinded by hatred, Thorfinn tags along behind Askeladd's warband across eleventh-century England, fighting blood-soaked skirmishes solely to win one fair duel.\n\nWhen history rips vengeance straight out of his grasp, Thorfinn wakes up hollowed out and enslaved—forced to rebuild a soul from scratch and ask whether a warrior can build a land free of swords.",
    editorialTake:
      "Makoto Yukimura splits Vinland Saga into two daringly opposed halves, and both are remarkable. The opening Prologue delivers ferocious Viking raids, cunning court maneuvering by Prince Canute, and one of manga's greatest complex antagonists in Askeladd. Then, right at the peak of battle hype, Yukimura sends Thorfinn to a quiet Danish farm for forty chapters of clearing trees and reckoning with every ghost he murdered.\n\nThat sharp pivot loses impatient readers looking for non-stop axe fights, and later Baltic Sea and Vinland settlement stretches occasionally feel lighter on tension or lean into broad slapstick comedy. Yet watching Thorfinn earn 'I have no enemies' not as naive pacifism, but through agony and stubborn courage, pays off beautifully in the July 2025 Chapter 220 finale.\n\nRead it if you want gripping historical drama with rare emotional maturity. Skip it if a slow, introspective second act after a violent opening turns you off.",
    personalNote:
      "Ketil's Farm (Chapters 55–100) proved to me that 'I have no enemies' isn't soft idealism. Watching a broken Thorfinn stand motionless taking brutal blows while refusing to draw blood gave me real chills, and finishing his long voyage at Chapter 220 brings rare, earned emotional closure.",
    arcs: [
      { name: "War in England (Prologue)", chapters: "Ch. 1–54", note: "Boyhood vengeance binds Thorfinn to Askeladd's warband during King Sweyn's brutal Danish invasion of England." },
      { name: "Ketil's Farm (Slave Arc)", chapters: "Ch. 55–100", note: "Sold into slavery on Ketil's farm, Thorfinn slowly climbs out of numbness alongside fellow slave Einar." },
      { name: "Eastern Expedition (Baltic)", chapters: "Ch. 101–166", note: "Thorfinn sails east toward Greece while confronting Jomsviking politics, Thorkell, and hunter Hild's unforgiving crosshairs." },
      { name: "Vinland Expedition Finale", chapters: "Ch. 167–220", note: "Thorfinn leads settlers to North America in an earnest attempt to build a sword-free society through Chapter 220." },
    ],
    startHere:
      "Anime Season 2 wraps neatly around Chapter 100 (Volume 14); pick up at Chapter 101 to dive straight into the Eastern Expedition and complete Vinland ending.",
    statusHistory:
      "Officially concluded in Kodansha's Monthly Afternoon magazine in July 2025 at Chapter 220, cleanly wrapping up Makoto Yukimura's twenty-year historical epic with zero dangling hiatuses.",
    simulpubGuide:
      "Read the official digital series legally on Kodansha's K Manga app, or collect sturdy 2-in-1 hardcovers and oversized Deluxe Editions published worldwide by Kodansha USA.",
    ifYouLike: [
      { title: "Vinland Saga Four Major Sagas Guide", slug: "/guides/vinland-saga-reading-guide-the-four-major-sagas" },
      { title: "Berserk", slug: "/manga/berserk-30002" },
      { title: "Vagabond", slug: "/manga/vagabond-30656" },
    ],
    metaDescription: "Vinland Saga manga review, Season 2 cutoff (Chapter 101), and 220-chapter saga map by Makoto Yukimura. Read legally on K Manga and Kodansha USA.",
    shortBlurb: "A Viking boy follows his father's killer to war, then has to decide what violence is worth.",
    keywords: [
      "Vinland Saga manga",
      "Vinland Saga manga review",
      "where to read Vinland Saga",
      "Vinland Saga Season 2 chapter",
      "Makoto Yukimura",
      "Vinland Saga ending Chapter 220",
      "K Manga Vinland Saga",
      "Kodansha USA",
      "Farmland Saga",
    ],
    tier: 2,
  },
  {
    slug: "fullmetal-alchemist",
    displayTitle: "Fullmetal Alchemist",
    anilistIds: [30025],
    authorName: DEFAULT_AUTHOR,
    creators: "Hiromu Arakawa",
    publication: "Monthly Shonen Gangan · Concluded 2010 (108 Chapters)",
    headline: "Fullmetal Alchemist Manga Review: Tight 108-Chapter Plot & Where to Read",
    premise:
      "Desperate to resurrect their late mother, brilliant young brothers Edward and Alphonse Elric commit alchemy's ultimate taboo: human transmutation. The ritual backfires horrifically, costing Edward his left leg and right arm—and stripping Alphonse of his entire body, forcing Ed to bind Al's soul onto an empty suit of steel armor.\n\nJoining the Amestrian military as 'Fullmetal Alchemist,' Edward travels the country with Alphonse chasing the mythical Philosopher's Stone to restore what they lost. Instead, every dusty mining town and ruined laboratory points straight toward a nationwide conspiracy.",
    editorialTake:
      "Hiromu Arakawa pulled off something wildly rare in shonen: a twenty-seven-volume mystery where almost zero chapters feel wasted. Every seemingly minor soldier, border skirmish, and alchemical rule introduced back in Volume 2 snaps cleanly into play during the Promised Day finale like clockwork. Because monthly serialization gave Arakawa room to breathe, her cast grows organically across years without sudden power bloat.\n\nIf there is any drawback, it's that Brotherhood already adapted the manga remarkably closely, so anime viewers won't encounter huge plot surprises, and Arakawa's bouncy slapstick gags about Edward's height occasionally pop up right beside grim war flashbacks. Even so, her crisp panel timing and subtle emotional beats around the Ishval civil war hit cleaner on paper.\n\nRead it if you want tight structural plotting, unforgettable ensemble warmth, and zero filler. Skip it only if you recently rewatched Brotherhood and crave totally fresh, unexpected major story twists you haven't seen.",
    personalNote:
      "Even after watching Brotherhood twice, reading the manga straight through caught poignant Ishval war flashbacks and snappy comedic panels that were trimmed for TV pacing. Arakawa's closing chapters wrap every supporting soldier, chimera, and alchemist thread cleanly without rushing a single quiet, subtle emotional beat.",
    arcs: [
      { name: "Philosopher's Stone & Lab 5", chapters: "Ch. 1–25", note: "Ed and Al chase Philosopher's Stone leads from Liore to Lab 5 while encountering ruthless Homunculi." },
      { name: "Briggs & Ishval Conspiracy", chapters: "Ch. 52–83", note: "At snowy Fort Briggs, the brothers unravel General Armstrong's secrets, Scar's tragic past, and Amestris's bloody origins." },
      { name: "The Promised Day Finale", chapters: "Ch. 84–108", note: "Rebels, soldiers, and alchemists converge beneath Central City in a coordinated coup against Father's Eclipse ritual." },
    ],
    startHere:
      "Start right at Chapter 1 (or Fullmetal Edition Volume 1); at just 108 tight monthly chapters across 27 volumes, every single scene feeds the finale.",
    statusHistory:
      "Officially concluded in Square Enix's Monthly Shonen Gangan in June 2010 at 108 chapters across 27 tankōbon volumes, later reprinted in 18 handsome Fullmetal Editions.",
    simulpubGuide:
      "Read digitally via Square Enix's Manga UP! app, or collect embossed hardcover Fullmetal Editions and the Complete 27-Volume Box Set published nationwide by Viz Media.",
    ifYouLike: [
      { title: "Attack on Titan", slug: "/manga/attack-on-titan-53390" },
      { title: "Demon Slayer", slug: "/manga/demon-slayer-kimetsu-no-yaiba-87216" },
      { title: "Hunter x Hunter", slug: "/manga/hunter-x-hunter-30026" },
    ],
    metaDescription: "Fullmetal Alchemist manga review, complete 108-chapter arc map, and Brotherhood differences by Hiromu Arakawa. Find where to read legally on Viz.",
    shortBlurb: "Two brothers pay a terrible price for alchemy and search for a way to get their bodies back.",
    keywords: [
      "Fullmetal Alchemist manga",
      "Fullmetal Alchemist review",
      "where to read Fullmetal Alchemist",
      "Hiromu Arakawa",
      "Fullmetal Edition Viz",
      "Manga UP Fullmetal Alchemist",
      "Fullmetal Alchemist chapters",
      "Complete Box Set",
      "shonen classic",
    ],
    tier: 2,
  },
  {
    slug: "steel-ball-run",
    displayTitle: "JoJo's Bizarre Adventure Part 7: Steel Ball Run",
    anilistIds: [31706],
    authorName: DEFAULT_AUTHOR,
    creators: "Hirohiko Araki",
    publication: "Weekly Shonen Jump / Ultra Jump · Concluded (95 Chapters)",
    headline: "JoJo Part 7: Steel Ball Run Review: 1890 Race, Reboot Entry & 95-Chapter Map",
    premise:
      "Set in an alternate 1890 America, the transcontinental Steel Ball Run horse race promises fifty million dollars to whoever rides first from San Diego's beaches to New York City. Among thousands of desperate jockeys, bandits, and gunslingers rides Johnny Joestar—a bitter, paralyzed former racing prodigy who momentarily stands again after touching eccentric Italian executioner Gyro Zeppeli's spinning steel balls.\n\nDesperate to learn the secret of the Spin, Johnny chases Gyro across deserts, blizzards, and ambush-filled canyons—only to stumble into President Funny Valentine's ruthless hunt for scattered holy relics.",
    editorialTake:
      "Rebooting JoJo into a brand-new continuity gave Hirohiko Araki total creative freedom, and Steel Ball Run is arguably his finest synthesis of wild imagination and focused storytelling. One clear goal—riding across America to Manhattan—keeps tension locked tight across twenty-four volumes, while Johnny and Gyro grow into the franchise's warmest, funniest, and most flawed duo. Switching midway to Ultra Jump's monthly schedule also unleashed Araki's most detailed, painterly ink crosshatching ever.\n\nBattles revolve around momentum, gravity, golden rectangles, and bizarre Stand traps rather than punching harder, though Araki's penchant for eccentric high-fashion posing and sudden pseudo-science explanations still takes adjustment if you are totally new to JoJo. Early desert stages also move briskly before President Valentine's darker conspiracy kicks in.\n\nRead it if you want inventive mind-game westerns and an unforgettable buddy journey, even without reading Parts 1–6. Skip it if flamboyant surrealism and weird anatomical poses put you off completely.",
    personalNote:
      "Once the shift to monthly Ultra Jump chapters kicks in around Chapter 24, Araki's ink detail explodes across wide western horizons. Watching Johnny's selfish survival drive rub up against Gyro's absurd songs and quiet honor makes every campfire conversation hit just as hard as the Stand duels.",
    arcs: [
      { name: "Stage 1–2: San Diego to Arizona", chapters: "Ch. 1–23", note: "Johnny learns the basics of Gyro's Spin across desert checkpoints while stumbling onto the mysterious Saint's Corpse." },
      { name: "True Man's World & Sugar Mountain", chapters: "Ch. 24–62", note: "Time-looping gunfighter Ringo Roadagain forces both heroes to evolve as Valentine's deadly assassins close in." },
      { name: "D4C & Final Manhattan Stretch", chapters: "Ch. 63–95", note: "High-speed train chases and dimensional D4C clashes pit Johnny and Gyro directly against President Funny Valentine." },
    ],
    startHere:
      "Jump right in at Chapter 1 because Steel Ball Run launches a clean alternate continuity requiring zero prior JoJo homework, though Parts 1–6 reward eagle-eyed fans.",
    statusHistory:
      "Concluded in Shueisha's Ultra Jump in April 2011 at 95 monthly chapters across 24 volumes, with an official Steel Ball Run anime adaptation in production.",
    simulpubGuide:
      "Official English hardcover collector editions are actively rolling out in bookstores from Viz Media, paired with digital releases via Viz Media's Shonen Jump digital subscription platform.",
    ifYouLike: [
      { title: "Berserk", slug: "/manga/berserk-30002" },
      { title: "Vinland Saga", slug: "/manga/vinland-saga-30642" },
      { title: "Hunter x Hunter", slug: "/manga/hunter-x-hunter-30026" },
    ],
    metaDescription: "JoJo Part 7: Steel Ball Run manga review, 95-chapter arc map, and why newcomers can start here by Hirohiko Araki. Official Viz release guide.",
    shortBlurb: "An 1890 horse race across America pairs a paralyzed jockey with a mysterious traveler.",
    keywords: [
      "Steel Ball Run manga",
      "JoJo Part 7 review",
      "where to read Steel Ball Run",
      "Hirohiko Araki",
      "Johnny Joestar",
      "Gyro Zeppeli",
      "Viz Media Steel Ball Run",
      "Ultra Jump",
      "Steel Ball Run anime",
    ],
    tier: 2,
  },
  {
    slug: "solo-leveling",
    displayTitle: "Solo Leveling",
    anilistIds: [105398],
    authorName: DEFAULT_AUTHOR,
    creators: "Chugong (novel), DUBU / REDICE Studio (art)",
    publication: "KakaoPage / Tapas / Tappytoon · Concluded (179 + 21 Epilogue)",
    headline: "Solo Leveling Manhwa Review: 200-Chapter Binge, Season 2 Cutoff & Ragnarok",
    premise:
      "Ten years after glowing interdimensional Gates poured monsters onto Earth, hunters fight inside dungeons for fortune and survival—except Sung Jinwoo, mocked worldwide as 'Humanity's Weakest Weapon' for barely surviving E-rank scrapes just to pay his mother's mounting hospital bills.\n\nLeft bleeding inside a horrifying hidden Double Dungeon, Jinwoo accepts a cryptic pop-up prompt seconds before death. He wakes up as the sole 'Player' granted a private video-game System capable of grinding stats without limits and raising slain bosses into an army of loyal Shadow Soldiers.",
    editorialTake:
      "Solo Leveling doesn't pretend to be subtle character literature; it is pure power-fantasy cinema drawn at blockbuster speed. Late artist DUBU and REDICE Studio compose vertical spreads that practically vibrate off phone screens—electric violet shadow armies erupting out of darkness, glowing dagger arcs, and towering stone statues grinning helplessly above terrified hunters.\n\nRead critically, the cracks show clearly past the halfway mark. Once Jinwoo rockets past S-rank hunters, almost every human ally turns into cheering background spectators while villains exist mainly to underestimate him before getting flattened. Emotional depth stays thin compared to ensembles like Omniscient Reader. Yet as a sleek, zero-friction progression rush that respects your time across 179 main chapters plus 21 side stories, nothing else scratches that adrenaline itch cleaner.\n\nRead it if you want unmatched shadow-army hype and slick color art. Skip it if invincible protagonists, predictable boss wins, or sidelined supporting casts quickly bore you.",
    personalNote:
      "Even if Anime Season 2 blew you away with Jeju Island, don't stop there—reading Chapter 111 onward plus all twenty-one epilogue side chapters is essential. Those quiet post-war stories give Jinwoo and his young son Suho real heart right before Solo Leveling: Ragnarok kicks off.",
    arcs: [
      { name: "Double Dungeon & Job Change", chapters: "Ch. 1–45", note: "Jinwoo survives the Cartenon Double Dungeon, unlocks daily quests, and wins his necromancer Job Change." },
      { name: "Red Gate to Jeju Island Raid", chapters: "Ch. 46–110", note: "Freshly minted as an S-rank powerhouse, Jinwoo storms Jeju Island to face monstrous ant king Beru." },
      { name: "Monarchs War & Epilogue", chapters: "Ch. 111–200", note: "Ancient Monarchs descend on Earth as Jinwoo uncovers the Shadow Monarch's truth through 21 bonus epilogue chapters." },
    ],
    startHere:
      "Anime Season 2 wraps around Chapter 110 after Jeju Island; pick up around Chapters 111–120 for the Monarchs War and never skip Epilogue Chapters 180–200.",
    statusHistory:
      "Original manhwa concluded cleanly at 179 main chapters plus 21 epilogue side stories (200 total), paving the way for the ongoing sequel manhwa Solo Leveling: Ragnarok.",
    simulpubGuide:
      "Read the complete official English manhwa legally on Tapas, Tappytoon, and Pocket Comics, or collect full-color physical paperback volumes published by Ize Press (Yen Press).",
    ifYouLike: [
      { title: "Solo Leveling to Ragnarok Complete Order", slug: "/guides/solo-leveling-to-ragnarok-sequel-reading-guide" },
      { title: "Omniscient Reader", slug: "/manga/omniscient-reader-119257" },
      { title: "I'm the Max-Level Newbie", slug: "/manga/im-the-max-level-newbie-137280" },
    ],
    metaDescription: "Solo Leveling manhwa review, Season 2 cutoff (Chapter 111), and 200-chapter arc map. Find where to read legally on Tapas, Tappytoon, and Ize Press.",
    shortBlurb: "The weakest hunter in the world gets a private system that lets him level up like a game character.",
    keywords: [
      "Solo Leveling manhwa",
      "Solo Leveling review",
      "where to read Solo Leveling",
      "Solo Leveling Season 2 chapter",
      "Sung Jinwoo",
      "DUBU REDICE Studio",
      "Tapas Solo Leveling",
      "Tappytoon",
      "Solo Leveling Ragnarok",
    ],
    tier: 2,
  },
  {
    slug: "monster",
    displayTitle: "Monster",
    anilistIds: [30001],
    authorName: DEFAULT_AUTHOR,
    creators: "Naoki Urasawa",
    publication: "Big Comic Original · Concluded 2001 (162 Chapters)",
    headline: "Monster Manga Review: Naoki Urasawa's 162-Chapter Thriller & Perfect Editions",
    premise:
      "In 1986 Düsseldorf, brilliant young Japanese neurosurgeon Kenzo Tenma bucks his hospital director's orders to operate on a wounded orphaned boy named Johan Liebert ahead of the city's mayor. Tenma saves the boy's life—and quietly ruins his own career in the process.\n\nNine years later, a string of uncanny murders clears Tenma's superiors, and grown-up Johan walks back into the rainy night as a chillingly polite, charismatic sociopath. Framed for crimes he didn't commit, Tenma flees across Germany to erase the monster he once saved.",
    editorialTake:
      "Naoki Urasawa writes suspense like a master European novelist who happens to draw impeccably expressive faces. Monster packs zero magic swords or secret powers—only human memory, Cold War archives, guilt, and one unforgettable antagonist whose smile turns ordinary living rooms cold. What makes the 162-chapter chase mesmerizing isn't just Johan's mystery; it is how Urasawa lingers on weary detectives, grieving foster parents, and ruined small-town bakers before knitting every single stray encounter back into Kinderheim 511.\n\nPacing is deliberately measured. If you read manga for fast kinetic action, Monster's long train rides, library interviews, and quiet moral dilemmas will feel unhurried. A few late-series coincidences also stretch credibility slightly, and the sprawling European cast rewards close attention. Yet by the time rain lashes Ruhenheim, the dread feels completely suffocating.\n\nRead it if you want prestige psychological crime fiction that treats adults like adults. Skip it if slow-burn investigative tension without combat hooks puts you to sleep.",
    personalNote:
      "The Munich Library and Ruhenheim stretches transform Monster from a tense fugitive chase into something genuinely haunting. Even minor bystanders who appear for just two brief chapters stay stuck in my head because Urasawa draws ordinary, weathered faces with such rare human dignity and warmth.",
    arcs: [
      { name: "Düsseldorf & Fugitive Chase", chapters: "Ch. 1–42", note: "Tenma saves young Johan, gets framed nine years later, and goes on the run uncovering Nina Fortner's past." },
      { name: "Munich Library & Prague", chapters: "Ch. 43–115", note: "Detectives and Tenma dig through Munich archives and Cold War Prague to expose Kinderheim 511's horrifying experiments." },
      { name: "Ruhenheim Finale", chapters: "Ch. 116–162", note: "Every surviving thread converges inside storm-trapped German town Ruhenheim for Johan's chilling, unforgettable final reckoning." },
    ],
    startHere:
      "Start right at Chapter 1 (or Perfect Edition Volume 1) because Urasawa's 162-chapter thriller and Madhouse's classic 74-episode anime track remarkably closely beat for beat.",
    statusHistory:
      "Concluded completely in Shogakukan's Big Comic Original magazine in December 2001 at 162 chapters across 18 Japanese volumes, collected cleanly in 9 English Perfect Editions.",
    simulpubGuide:
      "Officially published in English through high-quality 2-in-1 Perfect Edition paperbacks and digital ebook volumes licensed across major online stores worldwide across print retailers by Viz Media.",
    ifYouLike: [
      { title: "Goodnight Punpun", slug: "/manga/goodnight-punpun-34632" },
      { title: "Attack on Titan", slug: "/manga/attack-on-titan-53390" },
      { title: "The Apothecary Diaries", slug: "/manga/the-apothecary-diaries-98529" },
    ],
    metaDescription: "Monster manga review, 162-chapter psychological thriller map, and Perfect Edition guide by Naoki Urasawa. Find where to buy legally from Viz Media.",
    shortBlurb: "A surgeon saves a boy's life, then spends years hunting the killer he becomes.",
    keywords: [
      "Monster manga",
      "Monster manga review",
      "Naoki Urasawa",
      "where to read Monster manga",
      "Johan Liebert",
      "Monster Perfect Edition",
      "Viz Media Monster",
      "psychological thriller manga",
      "seinen classic",
    ],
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
    headline: "One-Punch Man Manga Review: Murata's Spreads, Garou & Season 2 Cutoff (Ch. 85)",
    premise:
      "Unemployed office-hunter Saitama trained so relentlessly—100 push-ups, 100 sit-ups, 100 squats, and a 10-kilometer run every single day—that all his hair fell out and every monster on Earth now explodes from a single casual punch. Instead of glory, absolute power leaves him chronically bored and chasing grocery coupons.\n\nDrafted into the bureaucratic Hero Association at the lowest rank alongside eager cyborg disciple Genos, Saitama keeps accidentally saving humanity while arrogant S-Class celebrities steal credit and villains like martial artist Garou hunt for worthy foes.",
    editorialTake:
      "One-Punch Man works on two completely contradictory levels at once. Writer ONE skewers superhero bloat and self-important ranking charts with razor-dry comedy, while illustrator Yusuke Murata draws monstrous centipedes, sliced moons, and martial arts collisions with jaw-dropping technical fireworks. Flipping quickly through Murata's sequence spreads feels almost like watching hand-drawn animation right on paper.\n\nThe snag is Murata's relentless perfectionism. Frequent multi-chapter redraws—especially around Monster Association and Ninja Village arcs—confuse casual followers trying to keep track of canon, while irregular release gaps slow momentum once Saitama leaves center stage for dozens of S-Class fights. Even so, Garou's desperate gauntlet against the S-Class squad delivers nonstop spectacle once the dust finally clears.\n\nRead it if you want side-splitting superhero parody backed by some of the wildest action spreads in manga. Skip it if chronic chapter redraws and an absent main hero during long side battles irritate you over months of reading.",
    personalNote:
      "Anime-only fans who bounced off Season 2's flat production miss out massively on Murata's actual pages. Watching Garou tear through the S-Class heroes deep inside the Monster Association raid proves why nobody draws kinetic weight, shattered concrete, and impact lines quite like Yusuke Murata today.",
    arcs: [
      { name: "Hero Association & Boros", chapters: "Ch. 1–37", note: "Saitama reluctantly joins the Hero Association with cyborg disciple Genos before casually annihilating alien conqueror Boros." },
      { name: "Hero Hunter Garou & Tournament", chapters: "Ch. 38–84", note: "Hero Hunter Garou dismantles top fighters across town as Saitama enters a chaotic martial arts tournament." },
      { name: "Monster Association Raid & Neo Heroes", chapters: "Ch. 85–Ongoing", note: "S-Class heroes invade an underground monster fortress before Neo Heroes politics shake up the Hero Association." },
    ],
    startHere:
      "Anime Season 2 wraps at Chapter 84; jump in at Chapter 85 to enter the Monster Association raid, or start at Chapter 38 to see Murata's vastly cleaner fight choreography.",
    statusHistory:
      "Ongoing digitally on Shueisha's Tonari no Young Jump since 2012, publishing on an irregular bi-weekly release cadence alongside occasional chapter redraws for collected print volumes.",
    simulpubGuide:
      "Read official English chapters digitally via Viz Media's Shonen Jump app, or collect high-quality physical paperback and digital volumes published across stores by Viz Media.",
    ifYouLike: [
      { title: "My Hero Academia", slug: "/manga/my-hero-academia-85486" },
      { title: "Dandadan", slug: "/manga/dandadan-132029" },
      { title: "Winter 2027 Anime Watchlist (Mashle S3)", slug: "/guides/winter-2027-anime-release-dates-read-manga" },
    ],
    metaDescription: "One-Punch Man manga review, Season 2 cutoff (Chapter 85), and redraw context by ONE & Yusuke Murata. Find where to read legally via Viz Media.",
    shortBlurb: "A hero who ends every fight in one punch is bored, in a superhero satire with remarkable detail.",
    keywords: [
      "One-Punch Man manga",
      "One-Punch Man manga review",
      "where to read One-Punch Man",
      "Yusuke Murata",
      "ONE manga",
      "One-Punch Man Season 2 chapter",
      "Garou arc",
      "Viz Shonen Jump",
      "Tonari no Young Jump",
    ],
    tier: 3,
  },
  {
    slug: "four-knights-of-the-apocalypse",
    displayTitle: "Four Knights of the Apocalypse",
    anilistIds: [129117],
    authorName: DEFAULT_AUTHOR,
    creators: "Nakaba Suzuki",
    publication: "Weekly Shonen Magazine · Ongoing",
    headline: "Four Knights of the Apocalypse Review: Sequel Hook, Arc Map & K Manga Guide",
    premise:
      "Growing up peacefully atop an isolated spire called God's Finger with his loving grandfather, cheerful sixteen-year-old Percival knows nothing of Britannia's bloody wars—until a ruthless Camelot knight shatters their sanctuary and forces the boy out into the world alone.\n\nSoon discovering that King Arthur's army hunts him down out of fear of an ancient prophecy, Percival teams with talking fox Sin and a ragtag caravan to seek out the legendary Four Knights of the Apocalypse destined to save—or shatter—the realm.",
    editorialTake:
      "Seven Deadly Sins burned plenty of goodwill with chaotic late-series power scaling, which makes Nakaba Suzuki's fresh start with Percival such a pleasant surprise. Early chapters play like a breezy, earnest fantasy road trip—think campfire meals, quirky village perils, and genuinely playful inkwork—giving newcomers room to breathe before heavy Arthurian lore arrives.\n\nSuzuki still leans on his familiar character silhouettes and occasional cheeky comedy beats, and longtime Sins readers clearly get bigger chills when returning legends step back onto the board around Liones. Tristan and Lancelot bring welcome moral friction whenever Arthur's twisted vision of Camelot closes in. Once the time skip hits and Annwfyn's tournament heats up, Percival's crew stands firmly on its own feet with crisp magic-system clashes and genuine stakes.\n\nRead it if you miss colorful classic-adventure shonen and crisp fantasy panelling. Skip it if heavy callbacks to The Seven Deadly Sins or lighthearted early travel pacing bore you.",
    personalNote:
      "Liones' chaotic reunion with Tristan and Lancelot around Chapters 50–70 is where this sequel stops feeling like a gentle spin-off and locks into genuine Arthurian stakes. Watching Percival stay stubbornly hopeful against King Arthur's ruthless tyranny gives the whole road trip real, lasting emotional charm.",
    arcs: [
      { name: "Echo Gorge & Sistana Journey", chapters: "Ch. 1–46", note: "Optimistic Percival departs God's Finger with talking fox Sin, gathering allies along the road toward Liones." },
      { name: "Kingdom of Liones & Demon Realm", chapters: "Ch. 47–128", note: "The prophecy's Four Knights unite in Liones before venturing into Camelot and the Demon Realm against Chaos knights." },
      { name: "Time Skip & Annwfyn Arena", chapters: "Ch. 129–Ongoing", note: "A dramatic two-year leap alters the squad as Annwfyn's deadly tournament pits Percival against Arthur's champions." },
    ],
    startHere:
      "Start at Chapter 1 on K Manga (or continue around Chapters 77–128 after Anime Seasons 1–2); reading The Seven Deadly Sins helps but isn't required.",
    statusHistory:
      "Ongoing weekly in Kodansha's Weekly Shonen Magazine since January 2021, surpassing 200 chapters with dependable weekly updates alongside its ongoing multi-season TV anime adaptation series.",
    simulpubGuide:
      "Read weekly official English simulpub chapters on Kodansha's K Manga app, and collect physical paperback and digital ebook volumes published nationwide across stores by Kodansha USA.",
    ifYouLike: [
      { title: "Shangri-La Frontier", slug: "/manga/shangri-la-frontier-122063" },
      { title: "One Piece", slug: "/manga/one-piece-30013" },
      { title: "Legal Manga Simulpub Guide", slug: "/guides/official-manga-simulpub-guide-2026" },
    ],
    metaDescription: "Four Knights of the Apocalypse manga review, arc map, and Seven Deadly Sins ties by Nakaba Suzuki. Where to read weekly chapters on K Manga.",
    shortBlurb: "A sequel to The Seven Deadly Sins following Percival and a prophecy about four knights.",
    keywords: [
      "Four Knights of the Apocalypse manga",
      "Four Knights of the Apocalypse review",
      "where to read Four Knights of the Apocalypse",
      "Nakaba Suzuki",
      "Percival manga",
      "K Manga",
      "Weekly Shonen Magazine",
      "Seven Deadly Sins sequel",
      "Kodansha USA",
    ],
    tier: 3,
  },
  {
    slug: "choujin-x",
    displayTitle: "Choujin X",
    anilistIds: [126693],
    authorName: DEFAULT_AUTHOR,
    creators: "Sui Ishida",
    publication: "Tonari no Young Jump · Ongoing (Irregular)",
    headline: "Choujin X Manga Review: Sui Ishida's Unfiltered Return & MANGA Plus Guide",
    premise:
      "In a fractured alternate Japan ravaged by superhuman mutants known as Choujin, meek high schooler Tokio Kurohara coasts quietly in the shadow of his fiercely righteous best friend Azuma. One night, cornered by a violent mutant, both boys inject an emergency Choujin serum out of desperation.\n\nTokio wakes up sprouting grotesque vulture wings and a bizarre beak mask while Azuma wrestles with dark insecurities of his own. Drawn into the keeper organization Yamato Mori, Tokio gets swept into prophecy, drug syndicates, and an escalating war over who rules next.",
    editorialTake:
      "Free from Weekly Shonen Jump's brutal weekly grind, Sui Ishida draws Choujin X at whatever speed his inspiration strikes, and you can feel that creative oxygen on every page. Brushstrokes whip effortlessly from goofy slapstick birds and rubbery comedic faces into terrifying, surreal body-horror spreads that easily rival Tokyo Ghoul's finest moments.\n\nBetter yet, Tokio isn't a Kaneki carbon copy. Watching an aimless, quietly anxious kid grow into someone dependable while Azuma's brittle heroism curdles into jealousy gives their friendship jagged psychological tension. Even minor villains feel wonderfully eccentric rather than disposable stepping stones. The obvious downside is release unpredictability: chapters vary wildly in length and drop whenever Ishida finishes them, meaning weeks can pass quietly before a sixty-page feast lands.\n\nRead it if you want expressive painterly horror, weird mutant powers, and messy character psychology. Skip it if irregular release schedules frustrate your weekly reading routine too much overall.",
    personalNote:
      "The Beast Island training stretch and Tower of Mourning raid show Ishida drawing with more sheer creative freedom than ever before. When Zora's grotesque, nightmare-inducing prophecy collides directly with Tokio's awkward compassion, the tonal contrast lands like nothing else running on MANGA Plus right now.",
    arcs: [
      { name: "Yamato Awakening & Sink Arc", chapters: "Ch. 1–24", note: "Tokio adjusts to his chaotic Vulture Choujin form at Yamato Mori while confronting the monstrous Moon Beast." },
      { name: "Tower of Mourning & Opium War", chapters: "Ch. 25–42", note: "Three factions collide inside the Tower of Mourning over Choujin X candidate prophecies and opium smuggling." },
      { name: "Iwato Time Skip & Tower Assault", chapters: "Ch. 43–Ongoing", note: "After a formative Iwato time skip, a hardened Tokio leads allies into an all-out assault against Zora." },
    ],
    startHere:
      "Start right at Chapter 1 on MANGA Plus because Choujin X has no anime adaptation yet and tells a completely standalone story separate from Tokyo Ghoul.",
    statusHistory:
      "Ongoing digitally on Shueisha's Tonari no Young Jump since May 2021, releasing at creator Sui Ishida's flexible irregular release schedule free from strict weekly deadlines.",
    simulpubGuide:
      "Read official English chapters free upon release on MANGA Plus and Viz Media's Shonen Jump app, with physical English paperbacks published worldwide by Viz Media.",
    ifYouLike: [
      { title: "Tokyo Ghoul", slug: "/manga/tokyo-ghoul-63327" },
      { title: "Chainsaw Man", slug: "/manga/chainsaw-man-105778" },
      { title: "Jujutsu Kaisen", slug: "/manga/jujutsu-kaisen-101517" },
    ],
    metaDescription: "Choujin X manga review, arc map, and release schedule guide by Tokyo Ghoul creator Sui Ishida. Read official chapters free on MANGA Plus and Viz.",
    shortBlurb: "From the creator of Tokyo Ghoul, a story of extraordinary people called Choujin in modern Tokyo.",
    keywords: [
      "Choujin X manga",
      "Choujin X review",
      "where to read Choujin X",
      "Sui Ishida",
      "Tonari no Young Jump",
      "MANGA Plus Choujin X",
      "Viz Media Choujin X",
      "Tokio Kurohara",
      "Choujin X arcs",
    ],
    tier: 3,
  },
  {
    slug: "infinite-mage",
    displayTitle: "Infinite Mage",
    anilistIds: [159930],
    authorName: DEFAULT_AUTHOR,
    creators: "Kim Chi-woo (novel), Kiraz (story), Themis & Aditi / REDICE Studio (art)",
    publication: "KakaoPage / Tapas · Ongoing",
    headline: "Infinite Mage Manhwa Review: Magic Math System, Academy Arcs & Tapas Guide",
    premise:
      "Abandoned in the woods as an infant and raised by loving commoner hunters, young Shirone possesses no noble crest or family tutor—only an obsessive, almost photographic mind for spatial patterns. Stumbling upon magic books in town, he unlocks a breathtaking gift for visualizing Spirit Zones and mana formulas from scratch.\n\nEarning entry into the prestigious Alpheas Magic Academy, Shirone collides head-first with snobbish aristocrats determined to keep commoners out—forging fierce friendships and dangerous rivalries while unlocking spells nobody thought possible.",
    editorialTake:
      "In a sea of manhwa where magic equals shouting louder and blasting bigger beams, Infinite Mage wins points simply for making spells feel tactile and earned. Watching Shirone calculate photon velocity, refraction angles, and Spirit Zone geometry turns academy exams into thrilling intellectual breakthroughs rather than lazy instant power-ups.\n\nHonesty check: the opening twenty episodes spend plenty of time in Creas Forest before academy politics kick in, and aristocratic bullying clichés play out pretty traditionally once Shirone arrives on campus. Season 2's artist switch to Aditi also slightly shifts character facial shading compared to early chapters, though the action readability stays sharp. Amy's sharp evolution from prickly rival to loyal ally adds welcome emotional texture whenever high-stakes duels heat up across the campus.\n\nRead it if you love nerdy magic systems, underdog academy rivalries, and crisp fantasy art. Skip it if slow childhood prologues or classic noble-vs-commoner drama feels worn out.",
    personalNote:
      "Watching Shirone push his brain past pure exhaustion to unlock 'Immortal Function' during the academy showcase completely sold me on this series. Turning math-flavored mana theory into genuine shonen chills is much harder than it looks, and Infinite Mage pulls it off remarkably cleanly every week.",
    arcs: [
      { name: "Creas Forest & Photon Awakening", chapters: "Ep. 1–28", note: "Adopted commoner Shirone teaches himself Spirit Zone principles in Creas Forest before chasing magic inside the capital." },
      { name: "Alpheas Magic Academy & Amy", chapters: "Ep. 29–75", note: "Shirone clashes with proud noble heiress Amy at Alpheas Academy while pushing his Photon Cannon toward Immortal Function." },
      { name: "Kergo Ruins & Heaven's Island", chapters: "Ep. 76–Ongoing", note: "Deadly expeditions to Kergo Ruins and Heaven's Island entangle Shirone in ancient Miro mysteries and Archmage politics." },
    ],
    startHere:
      "Start at Episode 1 on Tapas; the color webcomic explains every optical mana concept cleanly from Shirone's childhood onward with zero prior novel reading needed.",
    statusHistory:
      "Ongoing weekly in South Korea on KakaoPage and officially serialized in English on Tapas, currently running deep into Season 2 with Aditi handling webcomic art.",
    simulpubGuide:
      "Read licensed English episodes legally on Tapas, which offers daily Wait-Until-Free episode unlocks across the back catalog alongside Ink pass unlocks for brand-new weekly drops.",
    ifYouLike: [
      { title: "The Beginning After the End", slug: "/manga/the-beginning-after-the-end-108341" },
      { title: "Where to Read Korean Manhwa Legally", slug: "/guides/where-to-legally-read-korean-manhwa-guide" },
      { title: "Tower of God", slug: "/manga/tower-of-god-85143" },
    ],
    metaDescription: "Infinite Mage manhwa review, academy arc map, and magic-system breakdown by Kim Chi-woo & Kiraz. Find where to read legally on Tapas.",
    shortBlurb: "A commoner with a rare gift for magic climbs through a world ruled by class and power.",
    keywords: [
      "Infinite Mage manhwa",
      "Infinite Mage review",
      "where to read Infinite Mage",
      "Tapas Infinite Mage",
      "Shirone Infinite Mage",
      "magic academy manhwa",
      "KakaoPage",
      "Infinite Mage arcs",
      "fantasy webtoon",
    ],
    tier: 3,
  },
  {
    slug: "im-the-max-level-newbie",
    displayTitle: "I'm the Max-Level Newbie",
    anilistIds: [137280],
    authorName: DEFAULT_AUTHOR,
    creators: "Maslow (novel), WAN.Z & swingbat / REDICE Studio (art)",
    publication: "LINE Webtoon / Tappytoon · Ongoing",
    headline: "I'm the Max-Level Newbie Review: Tower Exploits, REDICE Polish & WEBTOON",
    premise:
      "For eleven grueling years, struggling gaming streamer Kang Jinhyuk obsessed over Tower of Trials—a brutally unfair VR game everybody else quit—until he became the only player on Earth to clear every single floor. Just as his channel tanks, the impossible happens: the Tower materializes in the real sky.\n\nHumanity is given ninety days to conquer Floor 1 or face extinction. Armed with eleven years of hidden exploit knowledge, Jinhyuk skips honest grinding altogether—hijacking secret triggers, robbing S-class relics early, and bullying Demon Lords with a smirk.",
    editorialTake:
      "If you want humble, noble heroes struggling through moral angst, walk away now. Kang Jinhyuk is gloriously petty, manipulative, and shameless—and watching a con artist treat terrifying cosmic monsters like speedrun glitches gives I'm the Max-Level Newbie addictive momentum. REDICE Studio's bright, jagged fight panels sell every flashy sword slash and smug villain grin cleanly.\n\nThe flip side of an all-knowing protagonist is predictable tension. Because Jinhyuk almost always holds the exact counter-item up his sleeve before enemies even reveal their trump cards, genuine fear for his survival rarely lasts past half an episode. Supporting allies like vampire heiress Teresa shine mostly when bouncing off his crooked schemes rather than driving plots alone. Still, whenever he turns an unfair boss mechanic upside down, it lands with pure arcade satisfaction.\n\nRead it if you want clever gamer speedrun exploits, cheeky antihero humor, and slick REDICE action. Skip it if invincible leads who never truly sweat kill the stakes for you.",
    personalNote:
      "Jinhyuk's ruthless auction-style shakedowns against literal Demon Kings and pompous floor guardians make him way funnier than brooding, stone-faced regressor leads. Whenever he triggers some obscure tutorial exploit nobody else noticed, his unapologetic smug grin does half the heavy lifting in every single new chapter.",
    arcs: [
      { name: "Tutorial & Hidden Floor Exploits", chapters: "Ep. 1–45", note: "Jinhyuk clears the lethal Tutorial, claims the Eye of Truth, and hoards hidden S-class relics ahead of rival guilds." },
      { name: "Guild Wars & Vampire Territory", chapters: "Ep. 46–120", note: "Vampire noble Teresa joins the party as Jinhyuk plays rival guilds and Demon Lord factions against each other." },
      { name: "Upper Floors & Celestial Clashes", chapters: "Ep. 121–Ongoing", note: "Higher Tower floors raise inter-realm stakes as celestial watchers and ancient guardians finally test Jinhyuk's preparation." },
    ],
    startHere:
      "Start right at Episode 1 on LINE Webtoon or Tappytoon; the brisk tutorial opening shows right away whether Jinhyuk's ruthless speedrun comedy clicks for you.",
    statusHistory:
      "Ongoing weekly in South Korea on Naver Webtoon every Friday, while official English episodes release steadily across both LINE Webtoon and Tappytoon official digital platforms.",
    simulpubGuide:
      "Read legally every week on LINE Webtoon and Tappytoon, using free regular episode unlocks or optional Fast Pass and points for advance early new chapters.",
    ifYouLike: [
      { title: "Solo Leveling", slug: "/manga/solo-leveling-105398" },
      { title: "Omniscient Reader", slug: "/manga/omniscient-reader-119257" },
      { title: "Where to Read Manhwa Legally", slug: "/guides/where-to-legally-read-korean-manhwa-guide" },
    ],
    metaDescription: "I'm the Max-Level Newbie manhwa review, tower arc map, and gamer-exploit guide. Find where to read official weekly episodes on WEBTOON and Tappytoon.",
    shortBlurb: "A top-level player restarts at the beginning with an expert's knowledge.",
    keywords: [
      "I'm the Max-Level Newbie manhwa",
      "Max-Level Newbie review",
      "where to read I'm the Max-Level Newbie",
      "LINE Webtoon",
      "Tappytoon",
      "Kang Jinhyuk",
      "REDICE Studio",
      "tower climbing manhwa",
      "progression fantasy",
    ],
    tier: 3,
  },
  {
    slug: "tower-of-god",
    displayTitle: "Tower of God",
    anilistIds: [85143],
    authorName: DEFAULT_AUTHOR,
    creators: "SIU",
    publication: "LINE Webtoon · Season 3 Complete / Break Before Season 4",
    headline: "Tower of God Manhwa Review: Floor Lore, Season 2 Cutoff & Season 4 Status",
    premise:
      "Having spent his whole life trapped inside pitch-black caves alongside only one friend—a girl named Rachel—young Twenty-Fifth Bam throws himself through the massive doors of the Tower the moment Rachel vanishes inside chasing the stars.\n\nEach floor of the Tower spans a continent-sized ecosystem ruled by eccentric Rankers, scheming Ten Great Families, and capricious Administrators. Alongside sharp blue-haired strategist Khun Aguero Agnis and loud alligator warrior Rak, Bam fights through lethal floor tests while realizing every step upward hides darker truths about who he really is.",
    editorialTake:
      "SIU built one of webtoon history's grandest fantasy worlds. Early Season 1 hits with razor-tight psychological mind games—every test carries weird victory conditions, sudden alliances, and a gut-punch finale that launched a thousand cliffhangers. Watching Bam grow alongside Khun and Rak gives the long climb unmistakable emotional warmth.\n\nBy late Season 3, though, that intimacy stretches thin under sheer scale. Battles swell into sprawling faction wars packed with dozens of side Rankers, glowing shinsu laser beams covering entire screens, and dense family-head lore that leaves non-stop readers squinting to recall minor characters. SIU has also taken multiple well-earned wrist-health breaks—wrapping Season 3 in February 2025 before pivoting to a spin-off ahead of Season 4. Even so, major lore reveals keep pulling longtime climbers straight back upward.\n\nRead it if you want vast worldbuilding, clever rule-bending tests, and long-game mystery payoffs. Skip it if late-series laser spectacle and massive casts wear you out.",
    personalNote:
      "The Hell Train through Floor of Death stretch (Season 2 Episodes 111–260) unlocks Bam's real origins and remains peak Tower of God for me. After enduring Rachel's scheming and Slayer White's cruelty, watching Bam finally step onto the Hidden Floor feels genuinely monumental to read.",
    arcs: [
      { name: "Season 1: Floor of Tests", chapters: "S1 Ep. 0–78", note: "Bam enters the Floor of Tests, forms an unlikely trio with Khun and Rak, and suffers Rachel's unforgettable betrayal." },
      { name: "Season 2: Workshop & Hell Train", chapters: "S2 Ep. 1–337", note: "Forced to climb as FUG slayer candidate Jue Viole Grace, Bam survives the Workshop Battle, Hell Train, and Hidden Floor." },
      { name: "Season 3: Nest & Sprout War", chapters: "S3 Ep. 1–235", note: "Bam rallies allies to rescue Jinsung Ha at the Nest before Lo Po Bia and Po Bidau ignite full-scale war." },
    ],
    startHere:
      "Anime Season 2 wraps around Season 2 Episode 110; pick up right at Season 2 Episode 111 to enter the Hell Train prelude, or start at Season 1 Episode 0.",
    statusHistory:
      "Main Season 3 concluded in February 2025 after 235 chapters, with creator SIU launching the Urek Mazino spin-off during a planned break before Season 4.",
    simulpubGuide:
      "Read every Season 1–3 episode free digitally on LINE Webtoon, or collect physical hardcover and paperback graphic novels published nationwide by Wattpad WEBTOON Book Group.",
    ifYouLike: [
      { title: "Tower of God Complete Reading Order", slug: "/guides/tower-of-god-complete-reading-order-and-lore-guide" },
      { title: "Omniscient Reader", slug: "/manga/omniscient-reader-119257" },
      { title: "Hunter x Hunter", slug: "/manga/hunter-x-hunter-30026" },
    ],
    metaDescription: "Tower of God manhwa review, Season 2 anime cutoff (S2 Ep. 111), and Season 4 hiatus status by SIU. Where to read Seasons 1–3 free on LINE Webtoon.",
    shortBlurb: "A boy climbs a vast tower after the girl who was his whole world, one rule-bound floor at a time.",
    keywords: [
      "Tower of God manhwa",
      "Tower of God review",
      "where to read Tower of God",
      "Tower of God Season 2 chapter",
      "SIU Tower of God",
      "Tower of God Season 4",
      "LINE Webtoon Tower of God",
      "Hell Train arc",
      "Bam Tower of God",
    ],
    tier: 3,
  },
  {
    slug: "the-beginning-after-the-end",
    displayTitle: "The Beginning After the End",
    anilistIds: [108341],
    authorName: DEFAULT_AUTHOR,
    creators: "TurtleMe (novel), Fuyuki23 & later artists (webcomic)",
    publication: "Tapas · Ongoing",
    headline: "The Beginning After the End Review: Reincarnation Arcs, Art Shifts & Tapas",
    premise:
      "In a cold sci-fi world where kings settle wars in ritual duels, lonely monarch King Grey dies empty despite supreme power—only to wake up crying in a cradle as Arthur Leywin on the magical continent of Dicathen. Gifted a doting mother, a rugged adventurer father, and a vibrant baby sister, he vows not to waste his second chance.\n\nRetaining a veteran warrior's instincts alongside rare quad-element mana talent, Arthur trains quietly with dragons and elves before rising continental war threatens every person he swore to protect.",
    editorialTake:
      "Reincarnation fantasy falls apart fast when the hero stays an emotionless robot collecting overpowered buffs. What makes The Beginning After the End click early is genuine family warmth: Arthur's tenderness toward Reynolds, Alice, and little sister Ellie gives his swordsman instincts real stakes once peaceful childhood gives way to Xyrus Academy bloodshed and continental war against Vritra's Scythes. Its opening chapters also breeze cleanly past typical generic tutorial tropes.\n\nReaders should go in aware of one bumpy real-world wrinkle, though. Following original artist Fuyuki23's departure over contract disputes, the webcomic cycled through hiatuses and artist changes—leaving noticeable tonal shifts in character proportions and coloring around late academy and Epheotus chapters. Even with those visual hiccups, TurtleMe's darker war turns and high-stakes magic duels keep pulling you forward.\n\nRead it if you want heartfelt second-chance reincarnation that matures into high-stakes continent-wide war. Skip it if abrupt mid-series art-style changes pull you out of immersion.",
    personalNote:
      "Watching cozy Xyrus Academy school episodes fracture abruptly into Epheotus training and brutal war casualties gave me real tonal whiplash, in the best possible way. If you are only starting out now on Tapas, dodge late-season social spoilers carefully until you completely catch up online.",
    arcs: [
      { name: "Childhood & Adventurer Note", chapters: "Ep. 1–85", note: "Arthur awakens quad-element mana, bonds with dragon Sylvia, and protects Tessia across early childhood adventures." },
      { name: "Xyrus Academy Crisis", chapters: "Ep. 86–138", note: "Campus life at Xyrus Academy shatters violently under a sudden ambush as continental war tensions erupt." },
      { name: "Epheotus & Continental War", chapters: "Ep. 139–Ongoing", note: "Training with ancient Asuras in Epheotus prepares Arthur for brutal front-line clashes against Vritra's deadly Scythes." },
    ],
    startHere:
      "Start right at Episode 1 on Tapas because the anime adaptation covers only Arthur's opening childhood chapters, leaving almost the entire saga ahead in print.",
    statusHistory:
      "Ongoing on Tapas following earlier artist transitions and seasonal breaks between war arcs, steadily adapting TurtleMe's completed hit fantasy webnovel into official full-color webcomic episodes.",
    simulpubGuide:
      "Read licensed English chapters digitally on Tapas, or collect glossy full-color physical paperback editions published across English bookstores nationwide by Yen Press's Ize Press imprint.",
    ifYouLike: [
      { title: "Infinite Mage", slug: "/manga/infinite-mage-159930" },
      { title: "Mushoku / Fantasy Manhwa Guide", slug: "/guides/where-to-legally-read-korean-manhwa-guide" },
      { title: "Solo Leveling", slug: "/manga/solo-leveling-105398" },
    ],
    metaDescription: "The Beginning After the End manhwa review, arc map, and artist-change notes by TurtleMe. Find where to read legally on Tapas and Ize Press.",
    shortBlurb: "A lonely king is reborn in a magical world and tries to do better with a second chance.",
    keywords: [
      "The Beginning After the End manhwa",
      "TBATE review",
      "where to read The Beginning After the End",
      "TurtleMe",
      "Tapas TBATE",
      "Arthur Leywin",
      "Ize Press",
      "reincarnation manhwa",
      "TBATE arcs",
    ],
    tier: 3,
  },
  {
    slug: "horimiya",
    displayTitle: "Horimiya",
    anilistIds: [72451],
    authorName: DEFAULT_AUTHOR,
    creators: "HERO (story), Daisuke Hagiwara (art)",
    publication: "Monthly GFantasy · Concluded (125+ Chapters)",
    headline: "Horimiya Manga Review: Post-Confession Warmth, Missing Chapters & Legal Links",
    premise:
      "At school, bright and popular Kyoko Hori seems like an effortless social butterfly, and nobody guesses she rushes straight home every afternoon without makeup to cook dinner, scrub floors, and care for her little brother. Meanwhile, quiet, gloomy classmate Izumi Miyamura hides nine piercings and sprawling tattoos under heavy winter uniforms.\n\nWhen an accidental bump outside school blows both secrets wide open, the pair start hanging out over everyday errands—sparking a tender, hilariously unpretentious romance that reshapes their entire friend group.",
    editorialTake:
      "So many high school rom-coms drag out three hundred chapters of interrupted confessions only to roll credits the instant two characters hold hands. Horimiya skips that torture completely. Hori and Miyamura become a genuine couple relatively early, turning the bulk of the sixteen-volume run into warm, funny observations about sleepy Sunday mornings, awkward parental dinners, and jealous high school friends trying to figure themselves out.\n\nDaisuke Hagiwara's clean line art—built off HERO's original webcomic—nails tiny facial shifts, from Miyamura's shy haircuts to Hori's delightfully petty tantrums. Honesty check: because the central couple locks down fast, back-half chapters meander across ensemble vignettes where student-council side stories take over and romantic tension fades into cozy routine. A few slapstick gags around Hori's weird quirks also feel slightly dated compared to the quieter emotional beats.\n\nRead it if you want a low-angst, genuinely funny romance that cares about daily life after dating. Skip it if you thrive on dramatic love-triangle friction.",
    personalNote:
      "Even if you already watched both seasons of the anime including The Missing Pieces, reading from Volume 1 catches dozens of small domestic vignettes, especially Hori's goofy dad hanging around the kitchen with Miyamura, that give this entire cast effortless, deeply comforting everyday warmth and charm.",
    arcs: [
      { name: "Secret Identity & Confession", chapters: "Ch. 1–37", note: "Hori and Miyamura discover each other's after-school secrets, drop their masks, and start dating surprisingly early." },
      { name: "Ensemble Friendships & Graduation", chapters: "Ch. 38–122", note: "Ensemble friend stories, student council hijinks, and quiet couple milestones build gracefully toward high school graduation." },
    ],
    startHere:
      "Start right at Chapter 1 because Hagiwara's complete 16-volume run moves briskly and preserves dozens of charming domestic chapters trimmed from the main anime series.",
    statusHistory:
      "Concluded completely in Square Enix's Monthly GFantasy magazine in March 2021 across 16 main volumes, later joined by bonus Volume 17 ('A Piece of Memories').",
    simulpubGuide:
      "Read digitally via Square Enix's Manga UP! app, or collect all 17 official English paperback and digital ebook volumes published nationwide by Yen Press today.",
    ifYouLike: [
      { title: "Spy x Family", slug: "/manga/spy-x-family-108556" },
      { title: "Dandadan", slug: "/manga/dandadan-132029" },
      { title: "The Apothecary Diaries", slug: "/manga/the-apothecary-diaries-98529" },
    ],
    metaDescription: "Horimiya manga review, missing anime chapters, and complete 16-volume guide by HERO & Daisuke Hagiwara. Where to read legally on Yen Press.",
    shortBlurb: "Two classmates with hidden sides discover each other in a gentle, patient romance.",
    keywords: [
      "Horimiya manga",
      "Horimiya manga review",
      "where to read Horimiya",
      "Daisuke Hagiwara",
      "HERO Horimiya",
      "Horimiya missing chapters",
      "Yen Press Horimiya",
      "Manga UP!",
      "romance manga",
    ],
    tier: 3,
  },
  {
    slug: "the-promised-neverland",
    displayTitle: "The Promised Neverland",
    anilistIds: [87423],
    authorName: DEFAULT_AUTHOR,
    creators: "Kaiu Shirai (story), Posuka Demizu (art)",
    publication: "Weekly Shonen Jump · Concluded 2020 (181 Chapters)",
    headline: "The Promised Neverland Review: Grace Field Mind Games & Why Ch. 38 Matters",
    premise:
      "Behind tall iron gates surrounded by dense forest, eleven-year-old Emma, calculating Norman, and secretive Ray spend blissful days taking tough morning tests and playing tag with thirty-five foster siblings at Grace Field House under loving 'Mama' Isabella.\n\nOne rainy night, returning a forgotten stuffed bunny to the forbidden gate shatters their idyllic paradise forever: the orphanage is actually a farm raising bright human children as gourmet livestock for demons. With shipping dates ticking down, the trio launches a desperate psychological escape.",
    editorialTake:
      "Grace Field House (Chapters 1–37) belongs in the Shonen Jump thriller hall of fame. Kaiu Shirai builds suffocating chess-match tension out of bedtime glances, coded bookplates, and smiling tea parties, while Posuka Demizu's lush storybook inkwork makes wide-eyed kids creeping down wooden hallways feel genuinely chilling.\n\nUnfortunately, the series never sustains that claustrophobic magic once the children clear the wall. The Goldy Pond hunting-ground arc remains tense and thrilling—and crucially was deleted entirely from Anime Season 2—yet later arcs swing toward rushed action politics, convenient ancient miracles, and an ending that ties off centuries of demon-human hostility far too neatly. Even then, Emma's stubborn empathy keeps the emotional core surprisingly intact through the final chapter.\n\nRead it if you want one of manga's tautest escape thrillers plus the real Goldy Pond story Anime Season 2 ruined. Skip it if you expect the final third to match Volume 1's tight precision.",
    personalNote:
      "If Anime Season 2 left a bitter taste in your mouth, pick up the manga right at Chapter 38 immediately. Goldy Pond and Archduke Leuvis's terrifying hunt deliver everything fans originally loved about Grace Field before the anime took scissors to half the main story.",
    arcs: [
      { name: "Grace Field Escape", chapters: "Ch. 1–37", note: "Emma, Norman, and Ray outwit smiling warden Isabella in a breathless psychological chess match inside the orphanage." },
      { name: "Promised Forest & Goldy Pond", chapters: "Ch. 38–96", note: "Completely omitted from Anime Season 2, the kids fight for survival inside a deadly aristocratic demon hunting park." },
      { name: "Seven Walls & Demon Capital Finale", chapters: "Ch. 97–181", note: "Emma seeks the mythical Seven Walls to forge a desperate new promise freeing every farm child across the demon capital." },
    ],
    startHere:
      "Anime Season 1 ends cleanly at Chapter 37; skip the heavily altered Anime Season 2 completely and pick up the manga right at Chapter 38 (Volume 5).",
    statusHistory:
      "Officially concluded in Shueisha's Weekly Shonen Jump in June 2020 at 181 chapters across 20 tankōbon volumes, offering readers a finished, self-contained shonen thriller series.",
    simulpubGuide:
      "Read the full 181-chapter archive digitally via Viz Media's Shonen Jump app and MANGA Plus, or collect the Complete 20-Volume Box Set from Viz Media.",
    ifYouLike: [
      { title: "Attack on Titan", slug: "/manga/attack-on-titan-53390" },
      { title: "Monster", slug: "/manga/monster-30001" },
      { title: "Tokyo Ghoul", slug: "/manga/tokyo-ghoul-63327" },
    ],
    metaDescription: "The Promised Neverland manga review, Goldy Pond cutoff (Chapter 38), and Anime Season 2 fixes. Find where to read all 181 chapters legally on Viz.",
    shortBlurb: "Orphans at a seemingly perfect home uncover its dark purpose and plan their escape.",
    keywords: [
      "The Promised Neverland manga",
      "Promised Neverland manga review",
      "where to read Promised Neverland",
      "Promised Neverland Chapter 38",
      "Goldy Pond arc",
      "Kaiu Shirai",
      "Posuka Demizu",
      "Viz Shonen Jump",
      "Promised Neverland Season 2",
    ],
    tier: 3,
  },
  {
    slug: "goodnight-punpun",
    displayTitle: "Goodnight Punpun",
    anilistIds: [34632],
    authorName: DEFAULT_AUTHOR,
    creators: "Inio Asano",
    publication: "Weekly Young Sunday / Big Comic Spirits · Concluded (147 Chapters)",
    headline: "Goodnight Punpun Manga Review: Heavy Literary Seinen & Content Guide",
    premise:
      "Set against hyper-realistic photographic Tokyo suburbs, awkward grade-schooler Punpun Onodera and his entire dysfunctional family are drawn strictly as crude, shifting cartoon bird doodles. Behind that surreal visual joke lies an unforgiving coming-of-age story about domestic violence, crushing poverty, and a fragile childhood promise to run away with dreamy classmate Aiko.\n\nAcross thirteen volumes tracking Punpun from age eleven into his bitter mid-twenties, Inio Asano traces how unhealed trauma, obsessive nostalgia, and cowardice slowly warp ordinary people into hollow ghosts of themselves.",
    editorialTake:
      "Goodnight Punpun uses one brilliant formal trick—making Punpun a blank, doodle-like bird—and turns it into emotional agony. Because his face stays cartoonish, readers project right into his head while his surroundings remain painfully detailed: cracked apartment concrete, fluorescent convenience stores, and cramped trains. Nobody captures adolescent shame, aimless twenty-something depression, and toxic codependency with sharper honesty.\n\nIt is also deeply punishing to read. Asano refuses neat redemption arcs; characters hurt people they love out of self-pity, and the late-series cult subplot around Pegasus feels wildly eccentric and occasionally distracting beside the stark realism of Punpun and Aiko's desperate flight. Read it slowly rather than binging all seven omnibuses in one dark weekend. Content warning: graphic physical abuse, sexual assault themes, severe mental illness, and suicide.\n\nRead it if you want fearless, museum-grade literary comics that linger for years. Skip it if you are in a fragile headspace or want hopeful escapism.",
    personalNote:
      "Take your time with Punpun and never treat it as casual late-night escapism. The tonal shift from wistful elementary school summers into the claustrophobic Aiko reunion hits harder than almost anything in seinen manga, and those closing volumes sat heavy on my chest for weeks afterward.",
    arcs: [
      { name: "Elementary & Middle School", chapters: "Ch. 1–50", note: "Young Punpun endures a violent home collapse and makes a fateful, starry-eyed childhood promise with Aiko Tanaka." },
      { name: "High School & Early Twenties", chapters: "Ch. 51–95", note: "Adolescent isolation, Uncle Yuichi's haunting regrets, and quiet self-loathing drag Punpun into aimless young adulthood." },
      { name: "Reunion & Final Collapse", chapters: "Ch. 96–147", note: "An unexpected reunion triggers Punpun and Aiko's desperate flight across Japan toward a devastating moral reckoning." },
    ],
    startHere:
      "Start right at Volume 1 because no anime adaptation exists, and Viz Media collects all 147 chapters cleanly across seven oversized 2-in-1 Signature paperback volumes.",
    statusHistory:
      "Concluded completely in Shogakukan's Big Comic Spirits in November 2013 at 147 chapters across 13 Japanese volumes, compiled neatly into 7 English omnibus paperback volumes.",
    simulpubGuide:
      "Read digitally in English via Crunchyroll Manga (US/Canada Dec 2026 catalog), or collect all seven 2-in-1 Signature omnibus paperback books published nationwide by Viz Media.",
    ifYouLike: [
      { title: "Crunchyroll Manga Dec 2026 Expansion", slug: "/guides/crunchyroll-manga-december-2026-expansion-print-releases" },
      { title: "Monster", slug: "/manga/monster-30001" },
      { title: "Tokyo Ghoul", slug: "/manga/tokyo-ghoul-63327" },
    ],
    metaDescription: "Goodnight Punpun manga review, content warnings, and 147-chapter guide by Inio Asano. Where to read legally via Viz omnibuses and Crunchyroll Manga.",
    shortBlurb: "A cartoon-bird boy grows up in a realistic world, in a heavy, honest coming-of-age story.",
    keywords: [
      "Goodnight Punpun manga",
      "Oyasumi Punpun review",
      "Inio Asano",
      "where to read Goodnight Punpun",
      "Viz Signature Punpun",
      "Crunchyroll Manga",
      "Goodnight Punpun content warning",
      "literary seinen manga",
      "Punpun chapters",
    ],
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
    headline: "Gachiakuta Manga Review: Street-Art Grit, Vital Instruments & K Manga Guide",
    premise:
      "In a spotless sky-city divided strictly between wealthy elites and slum-dwelling descendants of criminals, scarred teenager Rudo scavenges broken treasures out of dumpsters to fix them—until he is framed for his beloved adoptive father Regto's brutal murder and hurled straight down into the Abyss.\n\nExpected to die inside toxic wastelands ruled by giant Trash Beasts, Rudo survives with raw fury and learns his lifelong habit of cherishing worn objects lets him awaken living weapons called Vital Instruments alongside the eccentric Cleaners.",
    editorialTake:
      "Before turning a single dialogue box, Gachiakuta grabs your eyes by the collar. Creator Kei Urana—a former Fire Force assistant—pairs chunky, angular silhouettes and ferocious wide-eyed expressions with real graffiti lettering and street tags contributed by designer Hideyoshi Andou. Every chapter feels dusty, tactile, and alive with punk energy.\n\nBetter yet, the magic system actually fits the theme: only objects cared for over years gain souls strong enough to become Vital Instruments, making Rudo's obsession with fixing discarded junk emotionally coherent. Early pacing leans a little hard on loud yelling and sudden villain ambushes before the Raiders and Watchman Series mysteries widen the world, and character backstories can turn grim fast. Yet once Canvas Town and Amo's tower arrive, Urana proves she has serious storytelling teeth beneath the swagger.\n\nRead it if you want gritty street-art shonen with inventive object-based powers. Skip it if loud underdog rage or grim wasteland cruelty puts you off.",
    personalNote:
      "Rudo stepping into the Cleaners' headquarters and discovering that genuinely caring for worn gloves or umbrellas is what gives everyday objects soul hooked me immediately. Few modern action manga look half as bold on the page as Urana and Andou's chunky, vibrant graffiti-soaked art spreads.",
    arcs: [
      { name: "Sphere Exile & Cleaners Initiation", chapters: "Ch. 1–42", note: "Exiled from the Sphere, Rudo awakens his 3R glove powers and earns a spot among the Trash Beast-hunting Cleaners." },
      { name: "Raider Infiltration & Canvas Town", chapters: "Ch. 43–100+", note: "Rudo clashes with Zodyl's ruthless Raiders and visits painted Canvas Town while uncovering Watchman Series secrets." },
    ],
    startHere:
      "Start right at Chapter 1 on Kodansha's K Manga app; the gripping opening exile drops you straight into the toxic Abyss with zero slow setup.",
    statusHistory:
      "Ongoing weekly in Kodansha's Weekly Shonen Magazine since February 2022, pushing well past 100 chapters with brisk weekly serialization and booming international reader interest worldwide.",
    simulpubGuide:
      "Read weekly official English simulpub chapters on Kodansha's K Manga app, and collect physical paperback and digital ebook volumes published nationwide across stores by Kodansha USA.",
    ifYouLike: [
      { title: "Chainsaw Man", slug: "/manga/chainsaw-man-105778" },
      { title: "Four Knights of the Apocalypse", slug: "/manga/four-knights-of-the-apocalypse-129117" },
    ],
    metaDescription: "Gachiakuta manga review, Vital Instruments guide, and Cleaners arc map by Kei Urana. Find where to read weekly chapters legally on K Manga.",
    shortBlurb: "An exiled slum boy awakens trash-powered weapons in a gritty shonen battle series.",
    keywords: [
      "Gachiakuta manga",
      "Gachiakuta manga review",
      "where to read Gachiakuta",
      "Kei Urana",
      "Hideyoshi Andou",
      "K Manga Gachiakuta",
      "Kodansha USA",
      "Weekly Shonen Magazine",
      "Gachiakuta arcs",
    ],
    tier: 1,
  },
  {
    slug: "hero-eden",
    displayTitle: "Hero Eden",
    anilistIds: [900001],
    authorName: DEFAULT_AUTHOR,
    creators: "Rokeem",
    publication: "Authorized Webtoon Release · Ongoing",
    headline: "Hero Eden Webtoon Review: Dystopian Soma Awakenings & Where to Read",
    premise:
      "Decades after nuclear devastation reshaped the fractured dystopian state of Panthera, ruthless cybernetic enforcers patrol gleaming urban sectors to hunt down and publicly execute any surviving superheroes. All quiet teenager Eden wants is to keep his head down, protect the few people he trusts, and survive completely unnoticed.\n\nThat fragile peace explodes when a brutal street crackdown forces a dormant Soma Awakening inside him, dragging Eden out of hiding straight into the neon-lit underground resistance where power carries a lethal bounty.",
    editorialTake:
      "Rokeem leans hard into classic comic-book superhero grit filtered through sleek vertical-scroll webtoon staging. Panthera feels oppressive from the opening episode—chilly steel checkpoints, flickering alleyways, and armored cyborgs towering over ordinary neighborhoods give every escape real urgency before powers even start flying. Rokeem's moody color palette and heavy shadow work also give quiet character scenes extra punch.\n\nWhen Eden's Soma abilities erupt, the fight choreography hits with snappy motion blur and clean impact framing rather than confusing light beams. On the flip side, early worldbuilding relies heavily on familiar dystopian-rebellion beats like secret resistance cells, ruthless military captains, and a reluctant rookie hero, while release cadence can feel slower than major studio productions. Even so, Eden's reluctance to play martyr keeps his street-level brawls firmly grounded.\n\nRead it if you enjoy sci-fi superhero awakenings with gritty cyberpunk tension. Skip it if you prefer sprawling cast ensembles or completed long-running epics.",
    personalNote:
      "Eden's first real Soma Awakening scramble through Panthera's dark alleyways hooked me way faster than expected. Keeping his early skirmishes messy, scrappy, and desperate against cold cybernetic hunters makes every unlocked burst of power feel genuinely earned rather than handed out for free in action.",
    arcs: [
      { name: "Panthera Awakening", chapters: "Ep. 1–Ongoing", note: "Eden triggers his dormant Soma Awakening and gets pulled straight into Panthera's hunted underground superhero resistance." },
    ],
    startHere:
      "Start right at Episode 1 on authorized webtoon platforms; the tight opening street crackdown introduces Panthera's dystopian stakes and Soma power system right away cleanly.",
    statusHistory:
      "Ongoing authorized digital webtoon serialization by creator Rokeem, continuing steadily through the Panthera underground resistance saga with no TV anime adaptation officially announced yet either.",
    simulpubGuide:
      "Read digitally on authorized webtoon platforms carrying Rokeem's official serialization, as checking official digital webtoon storefronts directly ensures verified creator support for every single new episode.",
    ifYouLike: [{ title: "Ordeal", slug: "/manga/ordeal-900005" }, { title: "Eleceed", slug: "/manga/eleceed-106929" }],
    metaDescription: "Hero Eden webtoon review, Soma Awakening premise, and Panthera arc guide by Rokeem. Find where to read official digital episodes legally.",
    shortBlurb: "A sci-fi action webtoon about awakening dormant powers under cybernetic tyranny.",
    keywords: [
      "Hero Eden webtoon",
      "Hero Eden review",
      "where to read Hero Eden",
      "Rokeem webtoon",
      "Soma Awakening",
      "superhero webtoon",
      "sci-fi action manhwa",
      "Panthera arc",
      "digital webcomic",
    ],
    tier: 3,
  },
  {
    slug: "deor",
    displayTitle: "Deor",
    anilistIds: [900002],
    authorName: DEFAULT_AUTHOR,
    creators: "J.oori",
    publication: "LINE Webtoon · Concluded (116 Episodes)",
    headline: "Deor Webtoon Review: Magicless Prince Tactics & Complete 116-Episode Binge",
    premise:
      "In a royal kingdom endlessly besieged by monstrous demonic hordes, standing belongs strictly to nobles wielding devastating magius. Second-born Prince Deor, however, enters the world completely incapable of channeling a single spark of magic—turning him into a quiet embarrassment inside a ruthless court.\n\nRefusing to play helpless target to scheming nobles or prowling beasts, Deor weaponizes practical chemistry, clockwork traps, explosive powders, and sheer nerve—forcing terrified mages and bloodthirsty monsters alike to respect a prince who fights strictly with brains.",
    editorialTake:
      "Watching a powerless underdog outfox arrogant magic users only stays fun if the tricks actually feel clever—and J.oori earns almost every single win Deor scrapes together. Instead of magically unlocking secret hidden mana three arcs in, Deor stays stubbornly mortal: measuring wind shifts, rigging alchemical fumes, and gambling on royal rivals' arrogance to spring brutal ambushes. Supporting allies also step up cleanly rather than fading into background cheerleaders.\n\nThat tactical focus gives the 116-episode run brisk, tight momentum with very little filler. Honesty check: the opening art looks slightly stiff in wide court shots compared to studio-backed action juggernauts, and a few late-game political reversals move quickly to hit the finish line. Even so, watching Deor stare down terrifying beasts armed with vials and nerve feels refreshing from Episode 1 to 116.\n\nRead it if you want a compact, completed dark-fantasy binge powered by wits over magic. Skip it if slick studio gloss matters most.",
    personalNote:
      "Watching Deor bait overwhelming mages into cramped rooms rigged with volatile chemical traps makes almost every battle feel like a high-stakes heist. Best of all, wrapping cleanly at 116 episodes means you get a complete, deeply satisfying narrative payoff without endless filler or padding dragging.",
    arcs: [
      { name: "Complete Dark Fantasy Saga", chapters: "Ep. 1–116", note: "Magicless Prince Deor survives royal court sabotage and demonic raids through chemistry and ruthless tactical grit across all 116 episodes." },
    ],
    startHere:
      "Start right at Episode 1 on LINE Webtoon; because all 116 episodes are completely finished, you can binge the entire dark-fantasy saga totally uninterrupted online.",
    statusHistory:
      "Officially concluded in full at 116 episodes on LINE Webtoon by creator J.oori, leaving a clean, self-contained catalog with zero ongoing hiatus or release waits.",
    simulpubGuide:
      "Read the complete 116-episode run legally on LINE Webtoon, where the entire finished series is available online via official digital pass and free episode access.",
    ifYouLike: [{ title: "Where to Read Korean Manhwa Legally", slug: "/guides/where-to-legally-read-korean-manhwa-guide" }],
    metaDescription: "Deor webtoon review, complete 116-episode binge guide, and magicless fantasy breakdown by J.oori. Find where to read legally on LINE Webtoon.",
    shortBlurb: "A magicless prince uses chemistry and tactics to outwit monsters and court rivals.",
    keywords: [
      "Deor webtoon",
      "Deor manhwa review",
      "where to read Deor",
      "J.oori Deor",
      "LINE Webtoon Deor",
      "Deor 116 episodes",
      "completed fantasy webtoon",
      "tactical fantasy manhwa",
      "Deor ending",
    ],
    tier: 3,
  },
  {
    slug: "covenant",
    displayTitle: "Covenant",
    anilistIds: [900003],
    authorName: DEFAULT_AUTHOR,
    creators: "LySandra Vuong (explodikid)",
    publication: "LINE Webtoon / Oni Press · Ongoing",
    headline: "Covenant Webcomic Review: Gunslinging Exorcists, Faith & WEBTOON Guide",
    premise:
      "Sharp-suited exorcist Ezra carries heavy enchanted firearms and the literal favor of the Archangel Gabriel—ironically, despite harboring zero personal faith in God. Working begrudgingly for a secretive church order, he prefers clearing demonic filth cleanly and getting paid.\n\nEverything twists sideways when Ezra is assigned as bodyguard to Sunny, an ordinary college student suddenly targeted by ancient demons and crooked cathedral factions alike. Balancing rooftop gunfights with deadpan apartment banter, Ezra has to keep Sunny alive while uncovering why heaven and hell both want him.",
    editorialTake:
      "LySandra Vuong (explodikid) brings indie-comic swagger to urban demon hunting. Covenant pops immediately through crisp character silhouettes, dramatic stained-glass lighting, and gun-fu paneling where blessed bullets shatter brick walls and demonic claws alike. Best of all, Ezra isn't a hollow edgy tough guy—his dry exhaustion and sarcastic squabbles with Sunny give the church conspiracy genuine warmth and heart, while Sunny's grounded college-kid perspective keeps the supernatural escalation relatable.\n\nIf there is a hurdle, it is the pacing rhythm familiar to independent webcomics balancing print editions: seasonal hiatus gaps between arcs can stretch out wait times, and early worldbuilding drops plenty of Vatican-style ranks and angel names fast. Still, the visual personality and crisp action staging carry you smoothly across any heavy lore dump.\n\nRead it if you want stylish gunslinging exorcists, gothic church intrigue, and sharp banter. Skip it if you prefer rapid-fire weekly studio uploads without seasonal breaks between arcs.",
    personalNote:
      "Ezra and Sunny's dry banter over late-night diner food and cramped city hideouts balances the dark cathedral mysteries effortlessly. Paired with Vuong's slick suit tailoring, dramatic lighting, and heavy gunfire spreads, Covenant feels far more personal than standard demon-slaying urban fantasy action webtoons and comics.",
    arcs: [
      { name: "Guardian Covenant", chapters: "Ep. 1–Ongoing", note: "Faithless exorcist Ezra guards college student Sunny while fending off demon ambushes and shadowy cathedral politics." },
    ],
    startHere:
      "Start right at Episode 1 on LINE Webtoon, or pick up Oni Press's collected physical graphic novels if you prefer holding the artwork in print.",
    statusHistory:
      "Serialized on WEBTOON Originals by LySandra Vuong with periodic seasonal production breaks, alongside ongoing English print graphic novel volumes published nationwide by Oni Press Comics.",
    simulpubGuide:
      "Read official digital episodes legally on LINE Webtoon, or collect physical paperback and hardcover graphic novel editions published across comic shops nationwide by Oni Press.",
    ifYouLike: [{ title: "Chainsaw Man", slug: "/manga/chainsaw-man-105778" }],
    metaDescription: "Covenant webcomic review, gunslinging exorcist premise, and reading guide by LySandra Vuong. Where to read legally on WEBTOON and Oni Press.",
    shortBlurb: "A faithless, gunslinging exorcist guards a haunted college student against demonic conspiracies.",
    keywords: [
      "Covenant webtoon",
      "Covenant webcomic review",
      "where to read Covenant",
      "LySandra Vuong",
      "explodikid Covenant",
      "Oni Press Covenant",
      "LINE Webtoon",
      "exorcist comic",
      "urban fantasy webtoon",
    ],
    tier: 3,
  },
  {
    slug: "steel-covenant",
    displayTitle: "Steel Covenant",
    anilistIds: [900004],
    authorName: DEFAULT_AUTHOR,
    creators: "Lexiang Animation",
    publication: "Authorized Digital Manhua · Ongoing",
    headline: "Steel Covenant Manhua Review: Multi-Armor Mecha Syncs & Wasteland Guide",
    premise:
      "Three centuries after catastrophic nuclear collapse shattered human civilization into irradiated wastelands and walled military academies, debt-crushed cadet Qiao An fights through scrap-yard conditions just to stay enrolled. Worse yet, his low social status marks him as disposable cannon fodder inside a rigid armored hierarchy.\n\nEverything flips during an emergency battle-armor test when Qiao An accidentally synchronizes with not one, but multiple legendary combat mechs at once, monetizing his forbidden multi-rig arsenal across high-paying mercenary contracts and scarred, ruined wastelands worldwide.",
    editorialTake:
      "Mecha comics easily bog down in stiff technical schematics, yet Steel Covenant keeps its boots moving with brisk progression-fantasy humor. Watching Qiao An treat priceless, awe-inspiring battle armors like overdue freelance gigs to pay down crushing debt gives the post-apocalyptic setting a refreshingly scrappy edge. Lexiang Animation's glossy digital coloring makes glowing armor thrusters, railgun bursts, and wasteland dust storms pop cleanly across mobile screens.\n\nHonesty check: character psychology stays fairly straightforward, and Qiao An's rapid multi-armor edge tilts plenty of early duels cleanly in his favor once he starts stacking upgrades. If you come expecting somber military politics like Gundam or Evangelion, the cheeky mercenary tone won't match. As fast popcorn sci-fi armor action, though, it moves cleanly and entertains.\n\nRead it if you enjoy snappy mecha upgrades and debt-hustling underdog humor. Skip it if deep character drama or slow-burn military political warfare is always your top priority here.",
    personalNote:
      "Qiao An treating mythic, feared combat rigs like practical tools to pay off crushing debt keeps the humor delightfully grounded. Every time smug academy rivals underestimate his patchwork gear only to watch multiple legendary armors lock in, the payoff lands cleanly right across the screen.",
    arcs: [
      { name: "Battle Armor Syncs", chapters: "Ch. 1–Ongoing", note: "Debt-ridden cadet Qiao An survives academy demotion by syncing multiple legendary combat armors in brutal wasteland contracts." },
    ],
    startHere:
      "Start right at Chapter 1 on authorized digital manhua platforms; the chaotic opening armor-sync test sets up Qiao An's mercenary hustle within three short chapters.",
    statusHistory:
      "Ongoing authorized weekly digital manhua serialization produced by Lexiang Animation, continuing steadily across licensed mobile comic platforms with fresh sci-fi mecha battles dropping every week.",
    simulpubGuide:
      "Available digitally via authorized English manhua distributors carrying Lexiang Animation's official translation, and check official mobile comic storefronts directly to support verified, licensed chapter releases online.",
    ifYouLike: [{ title: "Shangri-La Frontier", slug: "/manga/shangri-la-frontier-122063" }],
    metaDescription: "Steel Covenant manhua review, mecha armor-sync premise, and digital release guide by Lexiang Animation. Learn where to follow officially.",
    shortBlurb: "A debt-ridden mecha cadet syncs with multiple legendary battle armors in a ruined world.",
    keywords: [
      "Steel Covenant manhua",
      "Steel Covenant review",
      "where to read Steel Covenant",
      "Lexiang Animation",
      "Qiao An",
      "mecha manhua",
      "post-apocalyptic webcomic",
      "progression fantasy manhua",
      "combat armor",
    ],
    tier: 3,
  },
  {
    slug: "ordeal",
    displayTitle: "Ordeal",
    anilistIds: [900005],
    authorName: DEFAULT_AUTHOR,
    creators: "Brent Bristol",
    publication: "LINE Webtoon · Ongoing",
    headline: "Ordeal Webtoon Review: Solar Talent Ilios, Caribbean Setting & WEBTOON Guide",
    premise:
      "In a world divided between ordinary humans and superhuman Kimyos wielding inherited abilities called 'Talents,' fiercely loyal martial artist Che Heart trains happily under his adoptive father-figure Leo Thomas in sunny Trinidad and Tobago.\n\nWhen ruthless warlord Rokash betrays and slaughters Che's beloved dojo family, a dying Leo passes down the legendary solar Talent Ilios. Consumed by grief and blazing golden fire, Che steps out into the brutal Kimyo underworld—swearing vengeance against traitors and colliding with ancient forces reshaping the globe.",
    editorialTake:
      "Ordeal radiates sheer hand-drawn passion from frame one. Brent Bristol skips sterile 3D-asset shortcuts in favor of muscular, expressive brushwork, blazing watercolor-style solar flames, and a vivid Caribbean backdrop that immediately distinguishes it from endless Seoul skyscraper manhwa. Che's brotherhood with the Wolf Cubs—Anton, Azam, Louise, and Tevin—feels warm enough that every ambush and sacrifice leaves genuine bruises. Still, Bristol's artistic leap from Season 1 onward is genuinely thrilling to watch.\n\nIf there is friction, it shows up in pacing and cast scope: later arcs pile on dense Kimyo lore, Gakki ranks, and sprawling multi-front wars that occasionally pull focus away from Che's tight personal revenge arc. Dialogue also leans heavily into earnest, grand battle speeches—pure classic shonen theater, love it or leave it.\n\nRead it if you miss heartfelt martial-arts shonen bursting with gorgeous painterly fire. Skip it if earnest heroic speeches or heavy lore escalation turn you off.",
    personalNote:
      "Every time Ilios's golden solar flames ignite across Brent Bristol's hand-painted spreads, Ordeal delivers the exact electric rush I felt reading classic Big Three shonen years ago. Watching Che and the Wolf Cubs bleed for each other gives every wild clash real, lasting emotional weight.",
    arcs: [
      { name: "Ilios Inheritance & Kimyo Underworld", chapters: "Ep. 1–Ongoing", note: "Che inherits the solar Talent Ilios after his mentor's murder and enters lethal Kimyo wars alongside his dojo brothers." },
    ],
    startHere:
      "Start right at Episode 1 on LINE Webtoon; watch Bristol's hand-drawn linework sharpen dramatically across Season 1 as Che's loyal Wolf Cubs bond through fire.",
    statusHistory:
      "Ongoing weekly every Friday on WEBTOON Originals by creator Brent Bristol, spanning multiple acclaimed seasons with steady weekly updates and soaring global English webtoon readership.",
    simulpubGuide:
      "Read every official episode weekly for free on LINE Webtoon, supporting Brent Bristol directly via regular chapter views or optional paid Fast Pass early unlocks.",
    ifYouLike: [{ title: "Eleceed", slug: "/manga/eleceed-106929" }, { title: "Hero Eden", slug: "/manga/hero-eden-900001" }],
    metaDescription: "Ordeal webtoon review, Ilios solar Talent premise, and Kimyo arc guide by Brent Bristol. Find where to read official Friday episodes on WEBTOON.",
    shortBlurb: "A martial artist inherits the god-tier solar Talent Ilios to fight the treacherous Kimyo underworld.",
    keywords: [
      "Ordeal webtoon",
      "Ordeal review",
      "where to read Ordeal",
      "Brent Bristol Ordeal",
      "LINE Webtoon Ordeal",
      "Ilios Talent",
      "Che Heart",
      "Kimyo webtoon",
      "action webtoon",
    ],
    tier: 3,
  },
  ...CRAWLED_EDITORIAL_PART_1,
  ...CRAWLED_EDITORIAL_PART_2,
  ...CRAWLED_EDITORIAL_PART_3,
  ...CRAWLED_EDITORIAL_PART_4,
  ...CRAWLED_EDITORIAL_PART_5,
  ...CRAWLED_EDITORIAL_PART_6,
  ...CRAWLED_EDITORIAL_PART_7,
  ...CRAWLED_EDITORIAL_PART_8,
  ...CRAWLED_EDITORIAL_PART_9,
  ...CRAWLED_EDITORIAL_PART_10,
  ...CRAWLED_EDITORIAL_PART_11,
  ...CRAWLED_EDITORIAL_PART_12,
  ...CRAWLED_EDITORIAL_PART_13,
  ...CRAWLED_EDITORIAL_PART_14,
  ...CRAWLED_EDITORIAL_PART_15,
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
  "the-infinite-mage": "infinite-mage",
  "four-knights": "four-knights-of-the-apocalypse",
  "chi-no-wadachi": "blood-on-the-tracks",
  "jigokuraku": "hells-paradise-jigokuraku",
  "houseki-no-kuni": "land-of-the-lustrous",
  "hataraku-maou-sama": "the-devil-is-a-part-timer",
  "mato-seihei-no-slave": "chained-soldier",
  "case-closed": "detective-conan",
  "ao-no-hako": "blue-box",
  "jibaku-shounen-hanako-kun": "toilet-bound-hanako-kun",
  "akagami-no-shirayukihime": "snow-white-with-the-red-hair",
  "shuumatsu-no-valkyrie": "record-of-ragnarok",
  "kaoru-hana-wa-rin-to-saku": "the-fragrant-flower-blooms-with-dignity",
  "the-boxer": "deo-bokseo",
  "yotsubato": "yotsuba",
  "kaiju-no8": "kaiju-no-8",
  "spy-family": "spy-x-family",
  "reincarnation-of-the-suicidal-battle-god": "doom-breaker",
  "revenge-of-the-iron-blooded-sword-hound": "cheolhyeol-ui-cheolgyeom-sanyanggae",
  "jeonjijeok-dokja-sijeom": "omniscient-reader",
  "haikyuu": "haikyu",
  "grand-blue": "grand-blue-dreaming",
  "kusuriya-no-hitorigoto": "the-apothecary-diaries",
  "max-level-newbie": "im-the-max-level-newbie",
  "appa-na-i-gyeolhon-an-hallaeyo": "father-i-dont-want-this-marriage",
  "murim-login": "log-in-murim",
  "tomb-raider-king": "dogulwang",
  "questism": "gwaeseuteu-jisangjuui",
  "the-villainess-turns-the-hourglass": "agnyeoneun-moraesigyereul-doedollinda",
  "how-to-win-my-husband-over": "how-to-get-my-husband-on-my-side",
  "dungeon-reset": "deonjeon-riseet",
  "kokou-no-hito": "the-climber",
  "i-sold-my-life-for-ten-thousand-yen-per-year": "three-days-of-happiness",
  "fogland": "fog-land",
  "my-blasted-reincarnated-life": "damn-reincarnation",
  "death-is-the-only-ending-for-the-villainess": "villains-are-destined-to-die",
};

export function findCuratedSeries(slugOrTitle?: string | null, id?: number | null): CuratedSeriesEntry | null {
  if (id && CURATED_ID_TO_SLUG[id]) {
    return CURATED_BY_SLUG[CURATED_ID_TO_SLUG[id]] || null;
  }
  if (!slugOrTitle) return null;
  const clean = slugOrTitle.toLowerCase().replace(/-\d{4,}$/, "").trim();
  const resolvedSlug = SLUG_ALIASES[clean] || clean;
  if (CURATED_BY_SLUG[resolvedSlug]) return CURATED_BY_SLUG[resolvedSlug];
  const trailingId = slugOrTitle.match(/-(\d{4,})$/)?.[1];
  if (trailingId && CURATED_ID_TO_SLUG[Number(trailingId)]) {
    return CURATED_BY_SLUG[CURATED_ID_TO_SLUG[Number(trailingId)]] || null;
  }
  return null;
}
