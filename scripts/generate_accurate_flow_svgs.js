const fs = require('fs');
const path = require('path');

const targetDir = path.join(process.cwd(), 'public', 'guides');

// 1. Simulpub Matrix (1000x550) - Accurate Platform Comparison
const simulpubMatrix = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 550" width="1000" height="550">
  <defs>
    <linearGradient id="smBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0a0e1a"/>
      <stop offset="100%" stop-color="#12182b"/>
    </linearGradient>
    <filter id="cardGlow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="6" stdDeviation="10" flood-color="#000" flood-opacity="0.5"/>
    </filter>
  </defs>

  <rect width="1000" height="550" fill="url(#smBg)"/>

  <!-- Header -->
  <rect x="280" y="25" width="440" height="34" rx="17" fill="#141d33" stroke="#25355e"/>
  <text x="500" y="47" fill="#38bdf8" font-family="system-ui, sans-serif" font-size="12" font-weight="800" letter-spacing="1.5" text-anchor="middle">OFFICIAL LEGAL MANGA PLATFORMS (2026)</text>

  <!-- 4 Primary Comparison Columns -->
  <!-- Column 1: MANGA Plus by Shueisha -->
  <g transform="translate(40, 85)" filter="url(#cardGlow)">
    <rect x="0" y="0" width="210" height="390" rx="14" fill="#0f172a" stroke="#f97316" stroke-width="2"/>
    <rect x="15" y="15" width="180" height="42" rx="8" fill="#c2410c"/>
    <text x="105" y="41" fill="#fff" font-family="system-ui" font-size="13" font-weight="900" text-anchor="middle">MANGA Plus</text>

    <text x="15" y="80" fill="#fed7aa" font-family="system-ui" font-size="11" font-weight="700">PUBLISHER: SHUEISHA</text>
    <line x1="15" y1="92" x2="195" y2="92" stroke="#1e293b"/>

    <text x="15" y="115" fill="#38bdf8" font-family="system-ui" font-size="11" font-weight="700">FLAGSHIP TITLES:</text>
    <text x="15" y="133" fill="#e2e8f0" font-family="system-ui" font-size="11">• One Piece</text>
    <text x="15" y="151" fill="#e2e8f0" font-family="system-ui" font-size="11">• Chainsaw Man</text>
    <text x="15" y="169" fill="#e2e8f0" font-family="system-ui" font-size="11">• Sakamoto Days</text>
    <text x="15" y="187" fill="#e2e8f0" font-family="system-ui" font-size="11">• Dandadan</text>

    <line x1="15" y1="205" x2="195" y2="205" stroke="#1e293b"/>

    <text x="15" y="228" fill="#34d399" font-family="system-ui" font-size="11" font-weight="800">FREE ACCESS:</text>
    <text x="15" y="246" fill="#cbd5e1" font-family="system-ui" font-size="11">First 3 &amp; Latest 3 Ch.</text>
    <text x="15" y="264" fill="#94a3b8" font-family="system-ui" font-size="10">100% Free on Web &amp; App</text>

    <line x1="15" y1="282" x2="195" y2="282" stroke="#1e293b"/>

    <text x="15" y="305" fill="#fde047" font-family="system-ui" font-size="11" font-weight="800">SUBSCRIPTION:</text>
    <text x="15" y="323" fill="#e2e8f0" font-family="system-ui" font-size="11">MAX Standard: $1.99/mo</text>
    <text x="15" y="341" fill="#e2e8f0" font-family="system-ui" font-size="11">MAX Deluxe: $4.99/mo</text>
    <text x="15" y="365" fill="#f97316" font-family="system-ui" font-size="10" font-weight="700">Best for: New drops</text>
  </g>

  <!-- Column 2: Viz Media Shonen Jump -->
  <g transform="translate(280, 85)" filter="url(#cardGlow)">
    <rect x="0" y="0" width="210" height="390" rx="14" fill="#0f172a" stroke="#3b82f6" stroke-width="2"/>
    <rect x="15" y="15" width="180" height="42" rx="8" fill="#1d4ed8"/>
    <text x="105" y="41" fill="#fff" font-family="system-ui" font-size="13" font-weight="900" text-anchor="middle">Viz Shonen Jump</text>

    <text x="15" y="80" fill="#bfdbfe" font-family="system-ui" font-size="11" font-weight="700">PUBLISHER: VIZ MEDIA</text>
    <line x1="15" y1="92" x2="195" y2="92" stroke="#1e293b"/>

    <text x="15" y="115" fill="#38bdf8" font-family="system-ui" font-size="11" font-weight="700">FLAGSHIP ARCHIVES:</text>
    <text x="15" y="133" fill="#e2e8f0" font-family="system-ui" font-size="11">• Jujutsu Kaisen</text>
    <text x="15" y="151" fill="#e2e8f0" font-family="system-ui" font-size="11">• My Hero Academia</text>
    <text x="15" y="169" fill="#e2e8f0" font-family="system-ui" font-size="11">• Bleach &amp; Naruto</text>
    <text x="15" y="187" fill="#e2e8f0" font-family="system-ui" font-size="11">• Hunter x Hunter</text>

    <line x1="15" y1="205" x2="195" y2="205" stroke="#1e293b"/>

    <text x="15" y="228" fill="#34d399" font-family="system-ui" font-size="11" font-weight="800">FREE ACCESS:</text>
    <text x="15" y="246" fill="#cbd5e1" font-family="system-ui" font-size="11">3 Latest Chapters Free</text>
    <text x="15" y="264" fill="#94a3b8" font-family="system-ui" font-size="10">Weekly simultaneous</text>

    <line x1="15" y1="282" x2="195" y2="282" stroke="#1e293b"/>

    <text x="15" y="305" fill="#fde047" font-family="system-ui" font-size="11" font-weight="800">SUBSCRIPTION:</text>
    <text x="15" y="323" fill="#e2e8f0" font-family="system-ui" font-size="11">Digital Vault: $2.99/mo</text>
    <text x="15" y="341" fill="#e2e8f0" font-family="system-ui" font-size="11">100 chapters / day cap</text>
    <text x="15" y="365" fill="#60a5fa" font-family="system-ui" font-size="10" font-weight="700">Best for: Complete binge</text>
  </g>

  <!-- Column 3: K Manga by Kodansha -->
  <g transform="translate(520, 85)" filter="url(#cardGlow)">
    <rect x="0" y="0" width="210" height="390" rx="14" fill="#0f172a" stroke="#ec4899" stroke-width="2"/>
    <rect x="15" y="15" width="180" height="42" rx="8" fill="#be185d"/>
    <text x="105" y="41" fill="#fff" font-family="system-ui" font-size="13" font-weight="900" text-anchor="middle">K Manga (Kodansha)</text>

    <text x="15" y="80" fill="#fbcfe8" font-family="system-ui" font-size="11" font-weight="700">PUBLISHER: KODANSHA</text>
    <line x1="15" y1="92" x2="195" y2="92" stroke="#1e293b"/>

    <text x="15" y="115" fill="#38bdf8" font-family="system-ui" font-size="11" font-weight="700">FLAGSHIP TITLES:</text>
    <text x="15" y="133" fill="#e2e8f0" font-family="system-ui" font-size="11">• Blue Lock</text>
    <text x="15" y="151" fill="#e2e8f0" font-family="system-ui" font-size="11">• Vinland Saga</text>
    <text x="15" y="169" fill="#e2e8f0" font-family="system-ui" font-size="11">• Attack on Titan</text>
    <text x="15" y="187" fill="#e2e8f0" font-family="system-ui" font-size="11">• Tokyo Revengers</text>

    <line x1="15" y1="205" x2="195" y2="205" stroke="#1e293b"/>

    <text x="15" y="228" fill="#34d399" font-family="system-ui" font-size="11" font-weight="800">FREE ACCESS:</text>
    <text x="15" y="246" fill="#cbd5e1" font-family="system-ui" font-size="11">Daily Point Tickets</text>
    <text x="15" y="264" fill="#94a3b8" font-family="system-ui" font-size="10">Rotating free catalog</text>

    <line x1="15" y1="282" x2="195" y2="282" stroke="#1e293b"/>

    <text x="15" y="305" fill="#fde047" font-family="system-ui" font-size="11" font-weight="800">PRICING MODEL:</text>
    <text x="15" y="323" fill="#e2e8f0" font-family="system-ui" font-size="11">Coins per chapter</text>
    <text x="15" y="341" fill="#e2e8f0" font-family="system-ui" font-size="11">Point ticket economy</text>
    <text x="15" y="365" fill="#f472b6" font-family="system-ui" font-size="10" font-weight="700">Best for: Kodansha hits</text>
  </g>

  <!-- Column 4: Library Apps (Libby & Hoopla) -->
  <g transform="translate(760, 85)" filter="url(#cardGlow)">
    <rect x="0" y="0" width="200" height="390" rx="14" fill="#0f172a" stroke="#10b981" stroke-width="2"/>
    <rect x="15" y="15" width="170" height="42" rx="8" fill="#047857"/>
    <text x="100" y="41" fill="#fff" font-family="system-ui" font-size="13" font-weight="900" text-anchor="middle">Libby &amp; Hoopla</text>

    <text x="15" y="80" fill="#a7f3d0" font-family="system-ui" font-size="11" font-weight="700">PUBLIC LIBRARIES</text>
    <line x1="15" y1="92" x2="185" y2="92" stroke="#1e293b"/>

    <text x="15" y="115" fill="#38bdf8" font-family="system-ui" font-size="11" font-weight="700">AVAILABLE FORMATS:</text>
    <text x="15" y="133" fill="#e2e8f0" font-family="system-ui" font-size="11">• Complete Volumes</text>
    <text x="15" y="151" fill="#e2e8f0" font-family="system-ui" font-size="11">• Graphic Novel E-books</text>
    <text x="15" y="169" fill="#e2e8f0" font-family="system-ui" font-size="11">• Kodansha &amp; Viz lines</text>
    <text x="15" y="187" fill="#e2e8f0" font-family="system-ui" font-size="11">• High-res spreads</text>

    <line x1="15" y1="205" x2="185" y2="205" stroke="#1e293b"/>

    <text x="15" y="228" fill="#34d399" font-family="system-ui" font-size="11" font-weight="800">TOTAL COST:</text>
    <text x="15" y="250" fill="#34d399" font-family="monospace" font-size="18" font-weight="900">$0.00 FREE</text>
    <text x="15" y="268" fill="#94a3b8" font-family="system-ui" font-size="10">Requires library card</text>

    <line x1="15" y1="282" x2="185" y2="282" stroke="#1e293b"/>

    <text x="15" y="305" fill="#fde047" font-family="system-ui" font-size="11" font-weight="800">SELECTION:</text>
    <text x="15" y="323" fill="#e2e8f0" font-family="system-ui" font-size="11">Depends on local branch</text>
    <text x="15" y="341" fill="#e2e8f0" font-family="system-ui" font-size="11">Zero ads, zero malware</text>
    <text x="15" y="365" fill="#34d399" font-family="system-ui" font-size="10" font-weight="700">Best for: Full books free</text>
  </g>

  <!-- Bottom Advisory -->
  <text x="500" y="515" fill="#94a3b8" font-family="system-ui" font-size="12" text-anchor="middle">
    All listed platforms are 100% authorized. Reading on official apps directly supports mangaka and anime renewals.
  </text>
</svg>`;

// 2. Chainsaw Man Anime-to-Manga Flow Map (1000x420)
const csmFlowMap = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 420" width="1000" height="420">
  <defs>
    <linearGradient id="csmFlowBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0a0507"/>
      <stop offset="50%" stop-color="#180709"/>
      <stop offset="100%" stop-color="#240c0f"/>
    </linearGradient>
    <filter id="csmNodeGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="6" stdDeviation="12" flood-color="#ef4444" flood-opacity="0.4"/>
    </filter>
  </defs>

  <rect width="1000" height="420" fill="url(#csmFlowBg)"/>

  <!-- Title Pill -->
  <rect x="300" y="20" width="400" height="34" rx="17" fill="#2d0b10" stroke="#ef4444" stroke-width="1.5"/>
  <text x="500" y="42" fill="#fca5a5" font-family="system-ui, sans-serif" font-size="12" font-weight="900" letter-spacing="1.5" text-anchor="middle">CHAINSAW MAN: ANIME TO MANGA READING MAP</text>

  <!-- Central Horizontal Pipeline -->
  <line x1="60" y1="180" x2="940" y2="180" stroke="#3b1115" stroke-width="10" stroke-linecap="round"/>

  <!-- Segment 1: Season 1 -->
  <line x1="60" y1="180" x2="240" y2="180" stroke="#f97316" stroke-width="10" stroke-linecap="round"/>
  <!-- Segment 2: Reze Movie -->
  <line x1="240" y1="180" x2="420" y2="180" stroke="#ef4444" stroke-width="10"/>
  <!-- Segment 3: Assassins Arc -->
  <line x1="420" y1="180" x2="600" y2="180" stroke="#a855f7" stroke-width="10"/>
  <!-- Segment 4: Gun & Control Devils -->
  <line x1="600" y1="180" x2="770" y2="180" stroke="#64748b" stroke-width="10"/>
  <!-- Segment 5: Part 2 Academy -->
  <line x1="770" y1="180" x2="940" y2="180" stroke="#10b981" stroke-width="10" stroke-linecap="round"/>

  <!-- Milestone 1: Season 1 Anime -->
  <g transform="translate(150, 180)">
    <circle cx="0" cy="0" r="15" fill="#180709" stroke="#f97316" stroke-width="4"/>
    <circle cx="0" cy="0" r="6" fill="#f97316"/>
    <line x1="0" y1="-15" x2="0" y2="-35" stroke="#f97316" stroke-width="2"/>
    <rect x="-80" y="-120" width="160" height="85" rx="10" fill="#1c090c" stroke="#f97316" stroke-width="1.5"/>
    <text x="0" y="-98" fill="#fdba74" font-family="system-ui" font-size="12" font-weight="900" text-anchor="middle">ANIME SEASON 1</text>
    <text x="0" y="-80" fill="#ffffff" font-family="monospace" font-size="13" font-weight="800" text-anchor="middle">Ch. 1 – 38</text>
    <rect x="-65" y="-68" width="130" height="20" rx="4" fill="#7c2d12"/>
    <text x="0" y="-54" fill="#ffedd5" font-family="system-ui" font-size="9" font-weight="700" text-anchor="middle">12 Episodes (Katana Man)</text>
  </g>

  <!-- Milestone 2: Reze Arc Movie (Theatrical) -->
  <g transform="translate(330, 180)">
    <circle cx="0" cy="0" r="15" fill="#180709" stroke="#ef4444" stroke-width="4"/>
    <circle cx="0" cy="0" r="6" fill="#ef4444"/>
    <line x1="0" y1="15" x2="0" y2="35" stroke="#ef4444" stroke-width="2"/>
    <rect x="-80" y="35" width="160" height="85" rx="10" fill="#1c090c" stroke="#ef4444" stroke-width="1.5"/>
    <text x="0" y="58" fill="#fca5a5" font-family="system-ui" font-size="12" font-weight="900" text-anchor="middle">REZE ARC MOVIE</text>
    <text x="0" y="76" fill="#ffffff" font-family="monospace" font-size="13" font-weight="800" text-anchor="middle">Ch. 39 – 52</text>
    <rect x="-65" y="88" width="130" height="20" rx="4" fill="#7f1d1d"/>
    <text x="0" y="102" fill="#fee2e2" font-family="system-ui" font-size="9" font-weight="700" text-anchor="middle">Theatrical Movie (Bomb Girl)</text>
  </g>

  <!-- Milestone 3: International Assassins Arc (Sequel) -->
  <g transform="translate(510, 180)">
    <circle cx="0" cy="0" r="15" fill="#180709" stroke="#a855f7" stroke-width="4"/>
    <circle cx="0" cy="0" r="6" fill="#a855f7"/>
    <line x1="0" y1="-15" x2="0" y2="-35" stroke="#a855f7" stroke-width="2"/>
    <rect x="-80" y="-120" width="160" height="85" rx="10" fill="#1c090c" stroke="#a855f7" stroke-width="1.5"/>
    <text x="0" y="-98" fill="#d8b4fe" font-family="system-ui" font-size="12" font-weight="900" text-anchor="middle">ASSASSINS ARC</text>
    <text x="0" y="-80" fill="#ffffff" font-family="monospace" font-size="13" font-weight="800" text-anchor="middle">Ch. 53 – 70</text>
    <rect x="-65" y="-68" width="130" height="20" rx="4" fill="#581c87"/>
    <text x="0" y="-54" fill="#f3e8ff" font-family="system-ui" font-size="9" font-weight="700" text-anchor="middle">Announced Anime Sequel</text>
  </g>

  <!-- Milestone 4: Part 1 Climax (Gun & Control Devils) -->
  <g transform="translate(685, 180)">
    <circle cx="0" cy="0" r="15" fill="#180709" stroke="#64748b" stroke-width="4"/>
    <circle cx="0" cy="0" r="6" fill="#64748b"/>
    <line x1="0" y1="15" x2="0" y2="35" stroke="#64748b" stroke-width="2"/>
    <rect x="-80" y="35" width="160" height="85" rx="10" fill="#1c090c" stroke="#64748b" stroke-width="1.5"/>
    <text x="0" y="58" fill="#cbd5e1" font-family="system-ui" font-size="12" font-weight="900" text-anchor="middle">GUN &amp; CONTROL</text>
    <text x="0" y="76" fill="#ffffff" font-family="monospace" font-size="13" font-weight="800" text-anchor="middle">Ch. 71 – 97</text>
    <rect x="-65" y="88" width="130" height="20" rx="4" fill="#334155"/>
    <text x="0" y="102" fill="#f1f5f9" font-family="system-ui" font-size="9" font-weight="700" text-anchor="middle">Manga-Exclusive Climax</text>
  </g>

  <!-- Milestone 5: Part 2 Academy Saga (COMPLETE) -->
  <g transform="translate(855, 180)" filter="url(#csmNodeGlow)">
    <circle cx="0" cy="0" r="17" fill="#10b981" stroke="#ffffff" stroke-width="3.5"/>
    <line x1="0" y1="-17" x2="0" y2="-45" stroke="#10b981" stroke-width="3"/>
    <rect x="-85" y="-130" width="170" height="85" rx="10" fill="#064e3b" stroke="#10b981" stroke-width="2"/>
    <text x="0" y="-108" fill="#a7f3d0" font-family="system-ui" font-size="12" font-weight="900" text-anchor="middle">PART 2 ACADEMY</text>
    <text x="0" y="-88" fill="#ffffff" font-family="monospace" font-size="14" font-weight="900" text-anchor="middle">Ch. 98 – 232</text>
    <rect x="-65" y="-76" width="130" height="20" rx="4" fill="#047857"/>
    <text x="0" y="-62" fill="#d1fae5" font-family="system-ui" font-size="9" font-weight="800" text-anchor="middle">COMPLETE (March 2026)</text>
  </g>

  <!-- Quick Action Box -->
  <g transform="translate(500, 360)">
    <rect x="-420" y="-18" width="840" height="36" rx="8" fill="#140608" stroke="#3d1417"/>
    <text x="0" y="5" fill="#fca5a5" font-family="system-ui" font-size="12" text-anchor="middle">
      Finished Season 1? Start at <tspan fill="#f97316" font-weight="800">Chapter 39</tspan> · Finished Reze Movie? Start at <tspan fill="#ef4444" font-weight="800">Chapter 53</tspan> · All 232 Chapters Available on MANGA Plus &amp; Viz
    </text>
  </g>
</svg>`;

// 3. Chainsaw Man Sagas Comparison (1000x480)
const csmSagas = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 480" width="1000" height="480">
  <defs>
    <linearGradient id="p1Grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1c0709"/>
      <stop offset="100%" stop-color="#3d0f12"/>
    </linearGradient>
    <linearGradient id="p2Grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#06161c"/>
      <stop offset="100%" stop-color="#0f2b38"/>
    </linearGradient>
    <filter id="sagaShadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="8" stdDeviation="12" flood-color="#000" flood-opacity="0.6"/>
    </filter>
  </defs>

  <rect width="1000" height="480" fill="#090b12"/>

  <!-- Left Card: Part 1 Public Safety Saga -->
  <g transform="translate(40, 40)" filter="url(#sagaShadow)">
    <rect x="0" y="0" width="445" height="400" rx="16" fill="url(#p1Grad)" stroke="#ef4444" stroke-width="2"/>
    <rect x="25" y="25" width="220" height="34" rx="8" fill="#7f1d1d"/>
    <text x="135" y="47" fill="#fecaca" font-family="system-ui" font-size="12" font-weight="900">PART 1: PUBLIC SAFETY</text>

    <text x="25" y="95" fill="#ffffff" font-family="system-ui" font-size="20" font-weight="900">Chapters 1 – 97 (Volumes 1–11)</text>
    <text x="25" y="120" fill="#f87171" font-family="system-ui" font-size="12" font-weight="700">Weekly Shonen Jump (Dec 2018 – Dec 2020)</text>

    <line x1="25" y1="135" x2="420" y2="135" stroke="#451216"/>

    <text x="25" y="165" fill="#fca5a5" font-family="system-ui" font-size="12" font-weight="800">MAIN PROTAGONISTS:</text>
    <text x="25" y="185" fill="#e2e8f0" font-family="system-ui" font-size="12">• Denji (Chainsaw Devil hybrid)</text>
    <text x="25" y="205" fill="#e2e8f0" font-family="system-ui" font-size="12">• Makima, Aki Hayakawa, Power</text>

    <text x="25" y="240" fill="#fca5a5" font-family="system-ui" font-size="12" font-weight="800">NARRATIVE ARCS:</text>
    <text x="25" y="260" fill="#cbd5e1" font-family="system-ui" font-size="11">• Introduction, Bat &amp; Eternity Devils (1–21)</text>
    <text x="25" y="280" fill="#cbd5e1" font-family="system-ui" font-size="11">• Katana Man &amp; Bomb Girl Reze (22–52)</text>
    <text x="25" y="300" fill="#cbd5e1" font-family="system-ui" font-size="11">• International Assassins &amp; Darkness Devil (53–70)</text>
    <text x="25" y="320" fill="#cbd5e1" font-family="system-ui" font-size="11">• Gun Devil &amp; Control Devil Climax (71–97)</text>

    <rect x="25" y="345" width="395" height="32" rx="6" fill="#180608" stroke="#ef4444"/>
    <text x="222" y="366" fill="#fca5a5" font-family="system-ui" font-size="11" font-weight="800" text-anchor="middle">Tone: Kinetic, visceral urban devil-hunting</text>
  </g>

  <!-- Right Card: Part 2 Academy Saga -->
  <g transform="translate(515, 40)" filter="url(#sagaShadow)">
    <rect x="0" y="0" width="445" height="400" rx="16" fill="url(#p2Grad)" stroke="#14b8a6" stroke-width="2"/>
    <rect x="25" y="25" width="220" height="34" rx="8" fill="#134e4a"/>
    <text x="135" y="47" fill="#ccfbf1" font-family="system-ui" font-size="12" font-weight="900">PART 2: ACADEMY SAGA</text>

    <text x="25" y="95" fill="#ffffff" font-family="system-ui" font-size="20" font-weight="900">Chapters 98 – 232 (Volumes 12–24)</text>
    <text x="25" y="120" fill="#2dd4bf" font-family="system-ui" font-size="12" font-weight="700">Shonen Jump+ (July 2022 – March 2026)</text>

    <line x1="25" y1="135" x2="420" y2="135" stroke="#133d47"/>

    <text x="25" y="165" fill="#5eead4" font-family="system-ui" font-size="12" font-weight="800">MAIN PROTAGONISTS:</text>
    <text x="25" y="185" fill="#e2e8f0" font-family="system-ui" font-size="12">• Asa Mitaka &amp; War Devil (Yoru)</text>
    <text x="25" y="205" fill="#e2e8f0" font-family="system-ui" font-size="12">• Denji (High School Devil Hunter)</text>

    <text x="25" y="240" fill="#5eead4" font-family="system-ui" font-size="12" font-weight="800">NARRATIVE ARCS:</text>
    <text x="25" y="260" fill="#cbd5e1" font-family="system-ui" font-size="11">• Justice Devil &amp; Asa Introduction (98–111)</text>
    <text x="25" y="280" fill="#cbd5e1" font-family="system-ui" font-size="11">• Dating Denji &amp; Aquarium Date (112–120)</text>
    <text x="25" y="300" fill="#cbd5e1" font-family="system-ui" font-size="11">• Falling Devil Primal Fear (121–131)</text>
    <text x="25" y="320" fill="#cbd5e1" font-family="system-ui" font-size="11">• Chainsaw Man Church &amp; Series Finale (132–232)</text>

    <rect x="25" y="345" width="395" height="32" rx="6" fill="#081b24" stroke="#14b8a6"/>
    <text x="222" y="366" fill="#5eead4" font-family="system-ui" font-size="11" font-weight="800" text-anchor="middle">Tone: High-school psychological mystery &amp; war</text>
  </g>
</svg>`;

// 4. Manhwa Platforms Chooser (1000x480)
const manhwaPlatforms = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 480" width="1000" height="480">
  <defs>
    <linearGradient id="mpBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0b0e18"/>
      <stop offset="100%" stop-color="#14192b"/>
    </linearGradient>
    <filter id="mpGlow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="6" stdDeviation="10" flood-color="#000" flood-opacity="0.5"/>
    </filter>
  </defs>

  <rect width="1000" height="480" fill="url(#mpBg)"/>

  <!-- Title Pill -->
  <rect x="290" y="25" width="420" height="34" rx="17" fill="#151e33" stroke="#25355c"/>
  <text x="500" y="47" fill="#38bdf8" font-family="system-ui, sans-serif" font-size="12" font-weight="800" letter-spacing="1.5" text-anchor="middle">WHERE TO READ KOREAN MANHWA LEGALLY (2026)</text>

  <!-- 4 Columns -->
  <!-- 1. WEBTOON -->
  <g transform="translate(40, 85)" filter="url(#mpGlow)">
    <rect x="0" y="0" width="210" height="320" rx="14" fill="#0c171e" stroke="#10b981" stroke-width="2"/>
    <rect x="15" y="15" width="180" height="38" rx="8" fill="#047857"/>
    <text x="105" y="39" fill="#fff" font-family="system-ui" font-size="14" font-weight="900" text-anchor="middle">WEBTOON</text>

    <text x="15" y="78" fill="#6ee7b7" font-family="system-ui" font-size="11" font-weight="700">NAVER WEBTOON CORP</text>
    <line x1="15" y1="90" x2="195" y2="90" stroke="#162e2d"/>

    <text x="15" y="112" fill="#e2e8f0" font-family="system-ui" font-size="11">• Tower of God</text>
    <text x="15" y="130" fill="#e2e8f0" font-family="system-ui" font-size="11">• Omniscient Reader (ORV)</text>
    <text x="15" y="148" fill="#e2e8f0" font-family="system-ui" font-size="11">• Lookism &amp; Viral Hit</text>
    <text x="15" y="166" fill="#e2e8f0" font-family="system-ui" font-size="11">• True Beauty &amp; Lore Olympus</text>

    <line x1="15" y1="184" x2="195" y2="184" stroke="#162e2d"/>

    <text x="15" y="206" fill="#34d399" font-family="system-ui" font-size="11" font-weight="800">FREE MODEL:</text>
    <text x="15" y="224" fill="#cbd5e1" font-family="system-ui" font-size="11">Originals 100% Free Weekly</text>
    <text x="15" y="242" fill="#94a3b8" font-family="system-ui" font-size="10">Fast Pass (Coins) &amp; Ad Pass</text>
    <text x="15" y="260" fill="#f87171" font-family="system-ui" font-size="10">Daily Pass retired May 2025</text>

    <rect x="15" y="278" width="180" height="26" rx="6" fill="#064e3b"/>
    <text x="105" y="295" fill="#6ee7b7" font-family="system-ui" font-size="10" font-weight="800" text-anchor="middle">Best for: Beginners ($0)</text>
  </g>

  <!-- 2. Tappytoon -->
  <g transform="translate(280, 85)" filter="url(#mpGlow)">
    <rect x="0" y="0" width="210" height="320" rx="14" fill="#140f24" stroke="#a855f7" stroke-width="2"/>
    <rect x="15" y="15" width="180" height="38" rx="8" fill="#6b21a8"/>
    <text x="105" y="39" fill="#fff" font-family="system-ui" font-size="14" font-weight="900" text-anchor="middle">Tappytoon</text>

    <text x="15" y="78" fill="#d8b4fe" font-family="system-ui" font-size="11" font-weight="700">CONTENTSFIRST INC</text>
    <line x1="15" y1="90" x2="195" y2="90" stroke="#2a1a45"/>

    <text x="15" y="112" fill="#e2e8f0" font-family="system-ui" font-size="11">• Solo Leveling (Official)</text>
    <text x="15" y="130" fill="#e2e8f0" font-family="system-ui" font-size="11">• A Returner's Magic</text>
    <text x="15" y="148" fill="#e2e8f0" font-family="system-ui" font-size="11">• Villainess &amp; Romance</text>
    <text x="15" y="166" fill="#e2e8f0" font-family="system-ui" font-size="11">• Premium BL &amp; Action</text>

    <line x1="15" y1="184" x2="195" y2="184" stroke="#2a1a45"/>

    <text x="15" y="206" fill="#c084fc" font-family="system-ui" font-size="11" font-weight="800">FREE MODEL:</text>
    <text x="15" y="224" fill="#cbd5e1" font-family="system-ui" font-size="11">Time Till Free timers</text>
    <text x="15" y="242" fill="#94a3b8" font-family="system-ui" font-size="10">Points &amp; Club membership</text>
    <text x="15" y="260" fill="#94a3b8" font-family="system-ui" font-size="10">High quality translation</text>

    <rect x="15" y="278" width="180" height="26" rx="6" fill="#4c1d95"/>
    <text x="105" y="295" fill="#d8b4fe" font-family="system-ui" font-size="10" font-weight="800" text-anchor="middle">Best for: Solo Leveling</text>
  </g>

  <!-- 3. Manta -->
  <g transform="translate(520, 85)" filter="url(#mpGlow)">
    <rect x="0" y="0" width="210" height="320" rx="14" fill="#0d1824" stroke="#06b6d4" stroke-width="2"/>
    <rect x="15" y="15" width="180" height="38" rx="8" fill="#0e7490"/>
    <text x="105" y="39" fill="#fff" font-family="system-ui" font-size="14" font-weight="900" text-anchor="middle">Manta</text>

    <text x="15" y="78" fill="#67e8f9" font-family="system-ui" font-size="11" font-weight="700">RIDI CORPORATION</text>
    <line x1="15" y1="90" x2="195" y2="90" stroke="#1b3447"/>

    <text x="15" y="112" fill="#e2e8f0" font-family="system-ui" font-size="11">• Under the Oak Tree</text>
    <text x="15" y="130" fill="#e2e8f0" font-family="system-ui" font-size="11">• Disobey the Duke</text>
    <text x="15" y="148" fill="#e2e8f0" font-family="system-ui" font-size="11">• The Accidental Heiress</text>
    <text x="15" y="166" fill="#e2e8f0" font-family="system-ui" font-size="11">• Curated drama &amp; romance</text>

    <line x1="15" y1="184" x2="195" y2="184" stroke="#1b3447"/>

    <text x="15" y="206" fill="#22d3ee" font-family="system-ui" font-size="11" font-weight="800">UNLIMITED BINGE:</text>
    <text x="15" y="224" fill="#cbd5e1" font-family="system-ui" font-size="11">~$4.99/mo subscription</text>
    <text x="15" y="242" fill="#94a3b8" font-family="system-ui" font-size="10">All-you-can-read sub</text>
    <text x="15" y="260" fill="#94a3b8" font-family="system-ui" font-size="10">No coin anxiety</text>

    <rect x="15" y="278" width="180" height="26" rx="6" fill="#155e75"/>
    <text x="105" y="295" fill="#67e8f9" font-family="system-ui" font-size="10" font-weight="800" text-anchor="middle">Best for: Binging on a budget</text>
  </g>

  <!-- 4. Lezhin Comics -->
  <g transform="translate(760, 85)" filter="url(#mpGlow)">
    <rect x="0" y="0" width="200" height="320" rx="14" fill="#1f0f15" stroke="#f43f5e" stroke-width="2"/>
    <rect x="15" y="15" width="170" height="38" rx="8" fill="#be123c"/>
    <text x="100" y="39" fill="#fff" font-family="system-ui" font-size="14" font-weight="900" text-anchor="middle">Lezhin Comics</text>

    <text x="15" y="78" fill="#fda4af" font-family="system-ui" font-size="11" font-weight="700">KIDARI STUDIO</text>
    <line x1="15" y1="90" x2="185" y2="90" stroke="#421a25"/>

    <text x="15" y="112" fill="#e2e8f0" font-family="system-ui" font-size="11">• Killing Stalking</text>
    <text x="15" y="130" fill="#e2e8f0" font-family="system-ui" font-size="11">• Jinx &amp; Painter of the Night</text>
    <text x="15" y="148" fill="#e2e8f0" font-family="system-ui" font-size="11">• Psychological thrillers</text>
    <text x="15" y="166" fill="#e2e8f0" font-family="system-ui" font-size="11">• Mature &amp; 18+ uncut</text>

    <line x1="15" y1="184" x2="185" y2="184" stroke="#421a25"/>

    <text x="15" y="206" fill="#fb7185" font-family="system-ui" font-size="11" font-weight="800">COIN MODEL:</text>
    <text x="15" y="224" fill="#cbd5e1" font-family="system-ui" font-size="11">Coin per episode</text>
    <text x="15" y="242" fill="#94a3b8" font-family="system-ui" font-size="10">Wait Until Free timers</text>
    <text x="15" y="260" fill="#94a3b8" font-family="system-ui" font-size="10">Dedicated 18+ mobile app</text>

    <rect x="15" y="278" width="170" height="26" rx="6" fill="#881337"/>
    <text x="100" y="295" fill="#fda4af" font-family="system-ui" font-size="10" font-weight="800" text-anchor="middle">Best for: Mature / 18+</text>
  </g>

  <!-- Tapas Closure Banner Below -->
  <g transform="translate(150, 420)">
    <rect x="0" y="0" width="700" height="42" rx="8" fill="#3b0f0f" stroke="#ef4444" stroke-width="1.5"/>
    <text x="350" y="26" fill="#fee2e2" font-family="system-ui" font-size="12" font-weight="700" text-anchor="middle">
      ⚠️ <tspan fill="#f87171" font-weight="900">TAPAS CLOSING MARCH 31, 2027:</tspan> Ink sales halted Oct 2026. Unlocked episodes will not transfer to Kakao.
    </text>
  </g>
</svg>`;

// 5. Dandadan Roadmap (1000x420)
const dandadanRoadmap = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 420" width="1000" height="420">
  <defs>
    <linearGradient id="dddRoadBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#090514"/>
      <stop offset="50%" stop-color="#140826"/>
      <stop offset="100%" stop-color="#210a3b"/>
    </linearGradient>
    <filter id="dddRoadGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="6" stdDeviation="12" flood-color="#06b6d4" flood-opacity="0.5"/>
    </filter>
  </defs>

  <rect width="1000" height="420" fill="url(#dddRoadBg)"/>

  <!-- Title Pill -->
  <rect x="280" y="20" width="440" height="34" rx="17" fill="#1b0a33" stroke="#06b6d4" stroke-width="1.5"/>
  <text x="500" y="42" fill="#67e8f9" font-family="system-ui, sans-serif" font-size="12" font-weight="900" letter-spacing="1.5" text-anchor="middle">DANDADAN: ANIME TO MANGA CHAPTER ROADMAP</text>

  <!-- Horizontal Timeline -->
  <line x1="80" y1="180" x2="920" y2="180" stroke="#251042" stroke-width="10" stroke-linecap="round"/>

  <!-- Segment 1: Season 1 -->
  <line x1="80" y1="180" x2="350" y2="180" stroke="#06b6d4" stroke-width="10" stroke-linecap="round"/>
  <!-- Segment 2: Season 2 -->
  <line x1="350" y1="180" x2="620" y2="180" stroke="#ec4899" stroke-width="10"/>
  <!-- Segment 3: Season 3 Expected -->
  <line x1="620" y1="180" x2="920" y2="180" stroke="#10b981" stroke-width="10" stroke-linecap="round"/>

  <!-- Milestone 1: Season 1 -->
  <g transform="translate(215, 180)">
    <circle cx="0" cy="0" r="15" fill="#100521" stroke="#06b6d4" stroke-width="4"/>
    <circle cx="0" cy="0" r="6" fill="#06b6d4"/>
    <line x1="0" y1="-15" x2="0" y2="-35" stroke="#06b6d4" stroke-width="2"/>
    <rect x="-85" y="-120" width="170" height="85" rx="10" fill="#120626" stroke="#06b6d4" stroke-width="1.5"/>
    <text x="0" y="-98" fill="#67e8f9" font-family="system-ui" font-size="12" font-weight="900" text-anchor="middle">ANIME SEASON 1</text>
    <text x="0" y="-80" fill="#ffffff" font-family="monospace" font-size="13" font-weight="800" text-anchor="middle">Chapters 1 – 33</text>
    <rect x="-70" y="-68" width="140" height="20" rx="4" fill="#0e7490"/>
    <text x="0" y="-54" fill="#cffafe" font-family="system-ui" font-size="9" font-weight="700" text-anchor="middle">Episodes 1–12 (Science Saru)</text>
  </g>

  <!-- Milestone 2: Season 2 -->
  <g transform="translate(485, 180)">
    <circle cx="0" cy="0" r="15" fill="#100521" stroke="#ec4899" stroke-width="4"/>
    <circle cx="0" cy="0" r="6" fill="#ec4899"/>
    <line x1="0" y1="15" x2="0" y2="35" stroke="#ec4899" stroke-width="2"/>
    <rect x="-85" y="35" width="170" height="85" rx="10" fill="#120626" stroke="#ec4899" stroke-width="1.5"/>
    <text x="0" y="58" fill="#f472b6" font-family="system-ui" font-size="12" font-weight="900" text-anchor="middle">ANIME SEASON 2</text>
    <text x="0" y="76" fill="#ffffff" font-family="monospace" font-size="13" font-weight="800" text-anchor="middle">Chapters 34 – 71</text>
    <rect x="-70" y="88" width="140" height="20" rx="4" fill="#be185d"/>
    <text x="0" y="102" fill="#fce7f3" font-family="system-ui" font-size="9" font-weight="700" text-anchor="middle">Episodes 13–24 (Evil Eye Finale)</text>
  </g>

  <!-- Milestone 3: START MANGA POINTER AT CHAPTER 72 -->
  <g transform="translate(620, 180)" filter="url(#dddRoadGlow)">
    <circle cx="0" cy="0" r="18" fill="#10b981" stroke="#ffffff" stroke-width="3.5"/>
    <line x1="0" y1="-18" x2="0" y2="-48" stroke="#10b981" stroke-width="3"/>
    <rect x="-95" y="-135" width="190" height="85" rx="12" fill="#064e3b" stroke="#10b981" stroke-width="2"/>
    <text x="0" y="-112" fill="#a7f3d0" font-family="system-ui" font-size="11" font-weight="900" text-anchor="middle">★ START READING HERE</text>
    <text x="0" y="-90" fill="#ffffff" font-family="monospace" font-size="16" font-weight="900" text-anchor="middle">CHAPTER 72</text>
    <text x="0" y="-70" fill="#6ee7b7" font-family="system-ui" font-size="10" font-weight="700" text-anchor="middle">Volume 9 (Post-Season 2)</text>
  </g>

  <!-- Milestone 4: Season 3 Expected (2027) -->
  <g transform="translate(800, 180)">
    <circle cx="0" cy="0" r="15" fill="#100521" stroke="#10b981" stroke-width="4"/>
    <circle cx="0" cy="0" r="6" fill="#10b981"/>
    <line x1="0" y1="15" x2="0" y2="35" stroke="#10b981" stroke-width="2"/>
    <rect x="-85" y="35" width="170" height="85" rx="10" fill="#120626" stroke="#10b981" stroke-width="1.5"/>
    <text x="0" y="58" fill="#6ee7b7" font-family="system-ui" font-size="12" font-weight="900" text-anchor="middle">SEASON 3 (2027)</text>
    <text x="0" y="76" fill="#ffffff" font-family="monospace" font-size="13" font-weight="800" text-anchor="middle">Chapters 74 – 120+</text>
    <rect x="-70" y="88" width="140" height="20" rx="4" fill="#047857"/>
    <text x="0" y="102" fill="#d1fae5" font-family="system-ui" font-size="9" font-weight="700" text-anchor="middle">Space Globalists Arc</text>
  </g>

  <!-- Bottom Key -->
  <g transform="translate(500, 360)">
    <rect x="-400" y="-18" width="800" height="36" rx="8" fill="#15082b" stroke="#331461"/>
    <text x="0" y="5" fill="#cbd5e1" font-family="system-ui" font-size="12" text-anchor="middle">
      Manga is actively ongoing at <tspan fill="#06b6d4" font-weight="800">Chapter 254+</tspan> on MANGA Plus &amp; Viz Shonen Jump.
    </text>
  </g>
</svg>`;

// 6. Licensing Rights Pipeline (1000x450)
const licensingPipeline = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 450" width="1000" height="450">
  <defs>
    <linearGradient id="lpBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#090d18"/>
      <stop offset="100%" stop-color="#141a2e"/>
    </linearGradient>
    <filter id="lpGlow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="6" stdDeviation="10" flood-color="#000" flood-opacity="0.5"/>
    </filter>
  </defs>

  <rect width="1000" height="450" fill="url(#lpBg)"/>

  <!-- Title Pill -->
  <rect x="290" y="25" width="420" height="34" rx="17" fill="#141f38" stroke="#eab308" stroke-width="1.5"/>
  <text x="500" y="47" fill="#fde047" font-family="system-ui, sans-serif" font-size="12" font-weight="900" letter-spacing="1.5" text-anchor="middle">THE OFFICIAL MANGA LICENSING PIPELINE</text>

  <!-- 5 Pipeline Steps -->
  <g transform="translate(40, 110)">
    <!-- 1. Mangaka -->
    <g transform="translate(0, 0)" filter="url(#lpGlow)">
      <rect x="0" y="0" width="165" height="220" rx="12" fill="#0f172a" stroke="#eab308" stroke-width="2"/>
      <rect x="15" y="15" width="135" height="30" rx="6" fill="#713f12"/>
      <text x="82" y="35" fill="#fde047" font-family="system-ui" font-size="11" font-weight="900" text-anchor="middle">1. MANGAKA</text>

      <text x="15" y="75" fill="#ffffff" font-family="system-ui" font-size="13" font-weight="800">Original Creator</text>
      <text x="15" y="95" fill="#94a3b8" font-family="system-ui" font-size="11">• Story, manuscript &amp; art</text>
      <text x="15" y="115" fill="#94a3b8" font-family="system-ui" font-size="11">• Studio assistants</text>

      <line x1="15" y1="130" x2="150" y2="130" stroke="#1e293b"/>
      <text x="15" y="155" fill="#fde047" font-family="system-ui" font-size="10" font-weight="800">COMPENSATION:</text>
      <text x="15" y="175" fill="#cbd5e1" font-family="system-ui" font-size="10">Page rate + domestic royalties</text>
      <text x="15" y="195" fill="#64748b" font-family="system-ui" font-size="9">Foreign share per contract</text>
    </g>

    <!-- 2. Japanese Publisher -->
    <g transform="translate(190, 0)" filter="url(#lpGlow)">
      <rect x="0" y="0" width="165" height="220" rx="12" fill="#0f172a" stroke="#3b82f6" stroke-width="2"/>
      <rect x="15" y="15" width="135" height="30" rx="6" fill="#1e3a8a"/>
      <text x="82" y="35" fill="#93c5fd" font-family="system-ui" font-size="11" font-weight="900" text-anchor="middle">2. PUBLISHER</text>

      <text x="15" y="75" fill="#ffffff" font-family="system-ui" font-size="13" font-weight="800">Japanese Rights</text>
      <text x="15" y="95" fill="#94a3b8" font-family="system-ui" font-size="11">• Shueisha / Kodansha</text>
      <text x="15" y="115" fill="#94a3b8" font-family="system-ui" font-size="11">• Weekly magazines</text>

      <line x1="15" y1="130" x2="150" y2="130" stroke="#1e293b"/>
      <text x="15" y="155" fill="#60a5fa" font-family="system-ui" font-size="10" font-weight="800">ROLE:</text>
      <text x="15" y="175" fill="#cbd5e1" font-family="system-ui" font-size="10">Holds foreign rights &amp; IP</text>
      <text x="15" y="195" fill="#64748b" font-family="system-ui" font-size="9">Negotiates overseas terms</text>
    </g>

    <!-- 3. Licensing Agency -->
    <g transform="translate(380, 0)" filter="url(#lpGlow)">
      <rect x="0" y="0" width="165" height="220" rx="12" fill="#0f172a" stroke="#eab308" stroke-width="2"/>
      <rect x="15" y="15" width="135" height="30" rx="6" fill="#713f12"/>
      <text x="82" y="35" fill="#fde047" font-family="system-ui" font-size="11" font-weight="900" text-anchor="middle">3. LICENSING</text>

      <text x="15" y="75" fill="#ffffff" font-family="system-ui" font-size="13" font-weight="800">Rights Agreement</text>
      <text x="15" y="95" fill="#94a3b8" font-family="system-ui" font-size="11">• Territory &amp; language</text>
      <text x="15" y="115" fill="#94a3b8" font-family="system-ui" font-size="11">• Print vs Digital rights</text>

      <line x1="15" y1="130" x2="150" y2="130" stroke="#1e293b"/>
      <text x="15" y="155" fill="#fde047" font-family="system-ui" font-size="10" font-weight="800">TERMS:</text>
      <text x="15" y="175" fill="#cbd5e1" font-family="system-ui" font-size="10">Minimum guarantee (MG)</text>
      <text x="15" y="195" fill="#64748b" font-family="system-ui" font-size="9">Plus revenue royalties</text>
    </g>

    <!-- 4. English Platform -->
    <g transform="translate(570, 0)" filter="url(#lpGlow)">
      <rect x="0" y="0" width="165" height="220" rx="12" fill="#0f172a" stroke="#10b981" stroke-width="2"/>
      <rect x="15" y="15" width="135" height="30" rx="6" fill="#064e3b"/>
      <text x="82" y="35" fill="#6ee7b7" font-family="system-ui" font-size="11" font-weight="900" text-anchor="middle">4. LOCALIZER</text>

      <text x="15" y="75" fill="#ffffff" font-family="system-ui" font-size="13" font-weight="800">English Platform</text>
      <text x="15" y="95" fill="#94a3b8" font-family="system-ui" font-size="11">• Viz / MANGA Plus</text>
      <text x="15" y="115" fill="#94a3b8" font-family="system-ui" font-size="11">• Translation &amp; lettering</text>

      <line x1="15" y1="130" x2="150" y2="130" stroke="#1e293b"/>
      <text x="15" y="155" fill="#34d399" font-family="system-ui" font-size="10" font-weight="800">DELIVERY:</text>
      <text x="15" y="175" fill="#cbd5e1" font-family="system-ui" font-size="10">Simultaneous chapter drop</text>
      <text x="15" y="195" fill="#64748b" font-family="system-ui" font-size="9">Global app infrastructure</text>
    </g>

    <!-- 5. Consumer / Reader -->
    <g transform="translate(760, 0)" filter="url(#lpGlow)">
      <rect x="0" y="0" width="160" height="220" rx="12" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
      <rect x="15" y="15" width="130" height="30" rx="6" fill="#0c4a6e"/>
      <text x="80" y="35" fill="#7dd3fc" font-family="system-ui" font-size="11" font-weight="900" text-anchor="middle">5. READER</text>

      <text x="15" y="75" fill="#ffffff" font-family="system-ui" font-size="13" font-weight="800">Global Audience</text>
      <text x="15" y="95" fill="#94a3b8" font-family="system-ui" font-size="11">• Official reads &amp; subs</text>
      <text x="15" y="115" fill="#94a3b8" font-family="system-ui" font-size="11">• Library borrowing</text>

      <line x1="15" y1="130" x2="145" y2="130" stroke="#1e293b"/>
      <text x="15" y="155" fill="#38bdf8" font-family="system-ui" font-size="10" font-weight="800">IMPACT:</text>
      <text x="15" y="175" fill="#cbd5e1" font-family="system-ui" font-size="10">Funds serialization renewal</text>
      <text x="15" y="195" fill="#64748b" font-family="system-ui" font-size="9">Justifies anime adaptations</text>
    </g>
  </g>

  <!-- Bottom Explanatory Banner -->
  <g transform="translate(150, 365)">
    <rect x="0" y="0" width="700" height="42" rx="8" fill="#141c2e" stroke="#233252"/>
    <text x="350" y="26" fill="#94a3b8" font-family="system-ui" font-size="11" text-anchor="middle">
      Subscription and purchase dollars flow to the Japanese publisher to finance the license; mangaka receive royalties based on contract terms.
    </text>
  </g>
</svg>`;

// Write the 6 updated, flow-fitting SVG graphics
const svgs = [
  { name: 'simulpub-matrix.svg', data: simulpubMatrix },
  { name: 'csm-flow-map.svg', data: csmFlowMap },
  { name: 'csm-sagas.svg', data: csmSagas },
  { name: 'manhwa-platforms.svg', data: manhwaPlatforms },
  { name: 'dandadan-roadmap.svg', data: dandadanRoadmap },
  { name: 'licensing-pipeline.svg', data: licensingPipeline },
];

svgs.forEach(({ name, data }) => {
  const filePath = path.join(targetDir, name);
  fs.writeFileSync(filePath, data.trim(), 'utf8');
  console.log('Generated flow graphic:', name, 'Size:', data.length, 'bytes');
});
