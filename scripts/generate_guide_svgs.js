const fs = require('fs');
const path = require('path');

const targetDir = path.join(process.cwd(), 'public', 'guides');

// 1. Simulpub Hero (1200x630)
const simulpubHero = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0a0d18" />
      <stop offset="50%" stop-color="#121829" />
      <stop offset="100%" stop-color="#1b1226" />
    </linearGradient>
    <linearGradient id="phoneGlow" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#f97316" stop-opacity="0.3" />
      <stop offset="100%" stop-color="#3b82f6" stop-opacity="0.1" />
    </linearGradient>
    <radialGradient id="centerLight" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#3b82f6" stop-opacity="0.25" />
      <stop offset="60%" stop-color="#1e1b4b" stop-opacity="0.1" />
      <stop offset="100%" stop-color="#0a0d18" stop-opacity="0" />
    </radialGradient>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="15" stdDeviation="25" flood-color="#000" flood-opacity="0.7"/>
    </filter>
  </defs>

  <!-- Background -->
  <rect width="1200" height="630" fill="url(#bg)"/>
  <circle cx="600" cy="315" r="450" fill="url(#centerLight)"/>

  <!-- World Map Grid & Simplified Continents -->
  <g opacity="0.22" stroke="#4f46e5" stroke-width="1.2" fill="none">
    <!-- Lat/Long lines -->
    <ellipse cx="600" cy="315" rx="460" ry="240" stroke-dasharray="4 6"/>
    <ellipse cx="600" cy="315" rx="340" ry="180" stroke-dasharray="3 5"/>
    <ellipse cx="600" cy="315" rx="200" ry="110" stroke-dasharray="2 4"/>
    <line x1="140" y1="315" x2="1060" y2="315" stroke-dasharray="4 6"/>
    <line x1="600" y1="75" x2="600" y2="555" stroke-dasharray="4 6"/>

    <!-- Abstract continent silhouettes -->
    <path d="M 280,220 Q 320,200 360,240 T 420,270 T 360,340 T 290,320 Z" fill="#3b82f6" fill-opacity="0.1"/>
    <path d="M 330,350 Q 370,370 380,440 T 340,490 T 310,410 Z" fill="#3b82f6" fill-opacity="0.1"/>
    <path d="M 540,190 Q 600,180 620,230 T 580,290 T 520,240 Z" fill="#3b82f6" fill-opacity="0.1"/>
    <path d="M 530,300 Q 600,320 610,410 T 560,480 T 510,380 Z" fill="#3b82f6" fill-opacity="0.1"/>
    <path d="M 680,180 Q 780,170 860,230 T 890,320 T 780,330 T 670,250 Z" fill="#3b82f6" fill-opacity="0.1"/>
    <path d="M 830,400 Q 880,390 910,430 T 860,470 Z" fill="#3b82f6" fill-opacity="0.1"/>
  </g>

  <!-- Glowing Flight / Data Arcs -->
  <g stroke="#f97316" stroke-width="2" fill="none" opacity="0.75">
    <path d="M 850,250 Q 600,120 330,240" stroke-dasharray="6 6"/>
    <path d="M 850,250 Q 720,160 560,210" stroke-dasharray="5 5"/>
    <path d="M 560,210 Q 450,180 330,240" stroke-dasharray="4 4"/>
  </g>

  <!-- Timezone Clocks Badges -->
  <!-- Tokyo (00:00 JST) -->
  <g transform="translate(850, 250)">
    <circle cx="0" cy="0" r="32" fill="#181e33" stroke="#f97316" stroke-width="2" filter="url(#shadow)"/>
    <circle cx="0" cy="0" r="28" fill="#0f1422"/>
    <line x1="0" y1="0" x2="0" y2="-16" stroke="#f97316" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="0" y1="0" x2="0" y2="-12" stroke="#f97316" stroke-width="2" stroke-linecap="round"/>
    <circle cx="0" cy="0" r="3" fill="#fff"/>
    <rect x="-42" y="40" width="84" height="24" rx="6" fill="#181e33" stroke="#2a334e"/>
    <text x="0" y="56" fill="#f97316" font-family="system-ui, sans-serif" font-size="11" font-weight="700" text-anchor="middle">TOKYO 00:00</text>
  </g>

  <!-- London (15:00 UTC) -->
  <g transform="translate(560, 210)">
    <circle cx="0" cy="0" r="28" fill="#181e33" stroke="#3b82f6" stroke-width="2" filter="url(#shadow)"/>
    <circle cx="0" cy="0" r="24" fill="#0f1422"/>
    <line x1="0" y1="0" x2="0" y2="-14" stroke="#60a5fa" stroke-width="2" stroke-linecap="round"/>
    <line x1="0" y1="0" x2="11" y2="0" stroke="#60a5fa" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="0" cy="0" r="3" fill="#fff"/>
    <rect x="-45" y="36" width="90" height="24" rx="6" fill="#181e33" stroke="#2a334e"/>
    <text x="0" y="52" fill="#60a5fa" font-family="system-ui, sans-serif" font-size="11" font-weight="700" text-anchor="middle">LONDON 15:00</text>
  </g>

  <!-- New York (10:00 AM EST) -->
  <g transform="translate(330, 240)">
    <circle cx="0" cy="0" r="28" fill="#181e33" stroke="#3b82f6" stroke-width="2" filter="url(#shadow)"/>
    <circle cx="0" cy="0" r="24" fill="#0f1422"/>
    <line x1="0" y1="0" x2="-8" y2="-12" stroke="#60a5fa" stroke-width="2" stroke-linecap="round"/>
    <line x1="0" y1="0" x2="0" y2="-14" stroke="#60a5fa" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="0" cy="0" r="3" fill="#fff"/>
    <rect x="-48" y="36" width="96" height="24" rx="6" fill="#181e33" stroke="#2a334e"/>
    <text x="0" y="52" fill="#60a5fa" font-family="system-ui, sans-serif" font-size="11" font-weight="700" text-anchor="middle">NEW YORK 10:00</text>
  </g>

  <!-- Center Smartphone Mockup -->
  <g transform="translate(600, 340)" filter="url(#shadow)">
    <!-- Phone Body -->
    <rect x="-110" y="-190" width="220" height="380" rx="36" fill="#0e1320" stroke="#2e3852" stroke-width="3"/>
    <!-- Phone Bezel Inner -->
    <rect x="-102" y="-182" width="204" height="364" rx="28" fill="#090c15"/>
    <!-- Dynamic Island / Speaker -->
    <rect x="-35" y="-174" width="70" height="14" rx="7" fill="#05070c"/>

    <!-- Reader Screen with Warm Orange Vertical Scroll Panels -->
    <g transform="translate(0, 10)">
      <!-- Panel 1 (Top Hero Action) -->
      <rect x="-90" y="-160" width="180" height="100" rx="8" fill="#1e2638" stroke="#f97316" stroke-width="1.5"/>
      <path d="M -70,-110 L -40,-140 L 0,-115 L 45,-145 L 70,-110 Z" fill="#f97316" opacity="0.3"/>
      <!-- Speed lines -->
      <line x1="-80" y1="-85" x2="80" y2="-85" stroke="#f97316" stroke-width="1.5" opacity="0.4"/>
      <line x1="-80" y1="-75" x2="60" y2="-75" stroke="#f97316" stroke-width="1" opacity="0.3"/>

      <!-- Panel 2 (Dialogue / Reaction Split) -->
      <rect x="-90" y="-50" width="85" height="90" rx="6" fill="#181f2e" stroke="#2e3a54"/>
      <circle cx="-47" cy="-15" r="22" fill="#2a354d"/>
      <rect x="5" y="-50" width="85" height="90" rx="6" fill="#181f2e" stroke="#2e3a54"/>
      <path d="M 20,-10 L 48,-35 L 75,-10 Z" fill="#2a354d"/>

      <!-- Panel 3 (Climactic Vertical Strip) -->
      <rect x="-90" y="50" width="180" height="110" rx="8" fill="#1e2638" stroke="#3b82f6" stroke-width="1.5"/>
      <circle cx="0" cy="105" r="35" fill="#f97316" opacity="0.25"/>
      <line x1="-50" y1="135" x2="50" y2="135" stroke="#60a5fa" stroke-width="2" opacity="0.6"/>
      <line x1="-30" y1="145" x2="30" y2="145" stroke="#60a5fa" stroke-width="1.5" opacity="0.4"/>
    </g>

    <!-- Reading Progress Bar -->
    <rect x="-90" y="170" width="180" height="3" rx="1.5" fill="#1a2233"/>
    <rect x="-90" y="170" width="125" height="3" rx="1.5" fill="#f97316"/>
  </g>
</svg>`;

// 2. Simulpub Flowchart (1000x600)
const simulpubFlowchart = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 600" width="1000" height="600">
  <defs>
    <linearGradient id="bg2" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#090d16" />
      <stop offset="100%" stop-color="#111726" />
    </linearGradient>
    <filter id="cardShadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="8" stdDeviation="12" flood-color="#000" flood-opacity="0.5"/>
    </filter>
  </defs>

  <!-- Background with Tech Grid -->
  <rect width="1000" height="600" fill="url(#bg2)"/>
  <g stroke="#1a233a" stroke-width="1" opacity="0.4">
    <line x1="0" y1="100" x2="1000" y2="100"/>
    <line x1="0" y1="200" x2="1000" y2="200"/>
    <line x1="0" y1="300" x2="1000" y2="300"/>
    <line x1="0" y1="400" x2="1000" y2="400"/>
    <line x1="0" y1="500" x2="1000" y2="500"/>
    <line x1="200" y1="0" x2="200" y2="600"/>
    <line x1="500" y1="0" x2="500" y2="600"/>
    <line x1="800" y1="0" x2="800" y2="600"/>
  </g>

  <!-- Title Pill -->
  <rect x="360" y="25" width="280" height="32" rx="16" fill="#182238" stroke="#2e3e63"/>
  <text x="500" y="46" fill="#60a5fa" font-family="system-ui, sans-serif" font-size="12" font-weight="700" letter-spacing="1.5" text-anchor="middle">LEGAL SIMULPUB DECISION MATRIX</text>

  <!-- Root Node (Start Question) -->
  <g transform="translate(500, 95)" filter="url(#cardShadow)">
    <rect x="-180" y="-30" width="360" height="60" rx="14" fill="#131b2e" stroke="#3b82f6" stroke-width="2"/>
    <text x="0" y="-5" fill="#ffffff" font-family="system-ui, sans-serif" font-size="15" font-weight="700" text-anchor="middle">What is your primary reading goal?</text>
    <text x="0" y="16" fill="#94a3b8" font-family="system-ui, sans-serif" font-size="12" text-anchor="middle">Choose your preferred access tier below</text>
  </g>

  <!-- Branch Connecting Lines -->
  <path d="M 500,125 L 500,180 L 190,180 L 190,220" stroke="#10b981" stroke-width="2.5" fill="none"/>
  <path d="M 500,125 L 500,220" stroke="#3b82f6" stroke-width="2.5" fill="none"/>
  <path d="M 500,125 L 500,180 L 810,180 L 810,220" stroke="#f97316" stroke-width="2.5" fill="none"/>

  <!-- Column 1: FREE ACCESS (Left) -->
  <g transform="translate(190, 220)" filter="url(#cardShadow)">
    <!-- Branch Header -->
    <rect x="-140" y="0" width="280" height="48" rx="10" fill="#064e3b" stroke="#10b981" stroke-width="1.5"/>
    <text x="0" y="22" fill="#6ee7b7" font-family="system-ui, sans-serif" font-size="14" font-weight="800" text-anchor="middle">FREE SIMULPUBS</text>
    <text x="0" y="38" fill="#a7f3d0" font-family="system-ui, sans-serif" font-size="11" text-anchor="middle">$0 / month · 100% Authorized</text>

    <!-- Flow Arrow -->
    <line x1="0" y1="48" x2="0" y2="78" stroke="#10b981" stroke-width="2" stroke-dasharray="3 3"/>

    <!-- Option Cards -->
    <rect x="-140" y="78" width="280" height="110" rx="12" fill="#0f1929" stroke="#1b2a42"/>
    <text x="-120" y="105" fill="#34d399" font-family="system-ui, sans-serif" font-size="14" font-weight="700">MANGA Plus by Shueisha</text>
    <text x="-120" y="128" fill="#94a3b8" font-family="system-ui, sans-serif" font-size="12">• First 3 &amp; Latest 3 chapters free</text>
    <text x="-120" y="148" fill="#94a3b8" font-family="system-ui, sans-serif" font-size="12">• Simultaneous Japanese drops</text>
    <text x="-120" y="168" fill="#6ee7b7" font-family="system-ui, sans-serif" font-size="11" font-weight="600">Best for: One Piece, JJK, Sakamoto Days</text>

    <rect x="-140" y="200" width="280" height="100" rx="12" fill="#0f1929" stroke="#1b2a42"/>
    <text x="-120" y="227" fill="#34d399" font-family="system-ui, sans-serif" font-size="14" font-weight="700">Viz Free &amp; K Manga Tickets</text>
    <text x="-120" y="250" fill="#94a3b8" font-family="system-ui, sans-serif" font-size="12">• 3 newest Shonen Jump chapters</text>
    <text x="-120" y="270" fill="#94a3b8" font-family="system-ui, sans-serif" font-size="12">• Free daily rotation point tickets</text>
    <text x="-120" y="288" fill="#6ee7b7" font-family="system-ui, sans-serif" font-size="11" font-weight="600">Best for: Weekly casual catching up</text>
  </g>

  <!-- Column 2: SUBSCRIPTION VAULT (Center) -->
  <g transform="translate(500, 220)" filter="url(#cardShadow)">
    <!-- Branch Header -->
    <rect x="-140" y="0" width="280" height="48" rx="10" fill="#1e3a8a" stroke="#3b82f6" stroke-width="1.5"/>
    <text x="0" y="22" fill="#93c5fd" font-family="system-ui, sans-serif" font-size="14" font-weight="800" text-anchor="middle">SUBSCRIPTION ARCHIVE</text>
    <text x="0" y="38" fill="#bfdbfe" font-family="system-ui, sans-serif" font-size="11" text-anchor="middle">~$1.99 - $4.99 / mo · Deep Vaults</text>

    <!-- Flow Arrow -->
    <line x1="0" y1="48" x2="0" y2="78" stroke="#3b82f6" stroke-width="2" stroke-dasharray="3 3"/>

    <!-- Option Cards -->
    <rect x="-140" y="78" width="280" height="110" rx="12" fill="#0f1929" stroke="#1b2a42"/>
    <text x="-120" y="105" fill="#60a5fa" font-family="system-ui, sans-serif" font-size="14" font-weight="700">Shonen Jump Vault (Viz)</text>
    <text x="-120" y="128" fill="#94a3b8" font-family="system-ui, sans-serif" font-size="12">• ~$2.99/mo (100 chapters/day)</text>
    <text x="-120" y="148" fill="#94a3b8" font-family="system-ui, sans-serif" font-size="12">• Complete archives from Chapter 1</text>
    <text x="-120" y="168" fill="#93c5fd" font-family="system-ui, sans-serif" font-size="11" font-weight="600">Best for: Binge-reading massive series</text>

    <rect x="-140" y="200" width="280" height="100" rx="12" fill="#0f1929" stroke="#1b2a42"/>
    <text x="-120" y="227" fill="#60a5fa" font-family="system-ui, sans-serif" font-size="14" font-weight="700">MANGA Plus MAX</text>
    <text x="-120" y="250" fill="#94a3b8" font-family="system-ui, sans-serif" font-size="12">• $1.99 Standard / $4.99 Deluxe</text>
    <text x="-120" y="270" fill="#94a3b8" font-family="system-ui, sans-serif" font-size="12">• Unlimited reads on ongoing series</text>
    <text x="-120" y="288" fill="#93c5fd" font-family="system-ui, sans-serif" font-size="11" font-weight="600">Best for: Mobile app readers worldwide</text>
  </g>

  <!-- Column 3: BORROW OR BUY (Right) -->
  <g transform="translate(810, 220)" filter="url(#cardShadow)">
    <!-- Branch Header -->
    <rect x="-140" y="0" width="280" height="48" rx="10" fill="#7c2d12" stroke="#f97316" stroke-width="1.5"/>
    <text x="0" y="22" fill="#fed7aa" font-family="system-ui, sans-serif" font-size="14" font-weight="800" text-anchor="middle">BORROW OR BUY</text>
    <text x="0" y="38" fill="#ffedd5" font-family="system-ui, sans-serif" font-size="11" text-anchor="middle">Complete Volumes · Ownership</text>

    <!-- Flow Arrow -->
    <line x1="0" y1="48" x2="0" y2="78" stroke="#f97316" stroke-width="2" stroke-dasharray="3 3"/>

    <!-- Option Cards -->
    <rect x="-140" y="78" width="280" height="110" rx="12" fill="#0f1929" stroke="#1b2a42"/>
    <text x="-120" y="105" fill="#fb923c" font-family="system-ui, sans-serif" font-size="14" font-weight="700">Public Library Apps</text>
    <text x="-120" y="128" fill="#94a3b8" font-family="system-ui, sans-serif" font-size="12">• Libby &amp; Hoopla Digital</text>
    <text x="-120" y="148" fill="#94a3b8" font-family="system-ui, sans-serif" font-size="12">• 100% Free with your library card</text>
    <text x="-120" y="168" fill="#fdba74" font-family="system-ui, sans-serif" font-size="11" font-weight="600">Best for: Full curated volumes for $0</text>

    <rect x="-140" y="200" width="280" height="100" rx="12" fill="#0f1929" stroke="#1b2a42"/>
    <text x="-120" y="227" fill="#fb923c" font-family="system-ui, sans-serif" font-size="14" font-weight="700">BookWalker &amp; Retailers</text>
    <text x="-120" y="250" fill="#94a3b8" font-family="system-ui, sans-serif" font-size="12">• Pay per volume ($6.99 - $12.99)</text>
    <text x="-120" y="270" fill="#94a3b8" font-family="system-ui, sans-serif" font-size="12">• DRM shelf ownership forever</text>
    <text x="-120" y="288" fill="#fdba74" font-family="system-ui, sans-serif" font-size="11" font-weight="600">Best for: Collectors &amp; exclusive art</text>
  </g>

  <!-- Bottom Tip Banner -->
  <rect x="150" y="535" width="700" height="40" rx="8" fill="#131d2e" stroke="#243452"/>
  <text x="500" y="560" fill="#94a3b8" font-family="system-ui, sans-serif" font-size="12" text-anchor="middle">
    <tspan fill="#38bdf8" font-weight="700">Pro Tip:</tspan> Most readers combine MANGA Plus (free weekly simulpub) with a Viz subscription for binge reading.
  </text>
</svg>`;

// 3. Simulpub Lineup (1000x500)
const simulpubLineup = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 500" width="1000" height="500">
  <defs>
    <linearGradient id="lineupBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0b0f19" />
      <stop offset="50%" stop-color="#141a29" />
      <stop offset="100%" stop-color="#0d111d" />
    </linearGradient>
    <linearGradient id="screenGrad1" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#162035" />
      <stop offset="100%" stop-color="#0d1322" />
    </linearGradient>
    <filter id="phoneShadow" x="-20%" y="-15%" width="140%" height="130%">
      <feDropShadow dx="0" dy="12" stdDeviation="16" flood-color="#000" flood-opacity="0.6"/>
    </filter>
  </defs>

  <!-- Canvas Background -->
  <rect width="1000" height="500" fill="url(#lineupBg)"/>
  <ellipse cx="500" cy="460" rx="420" ry="25" fill="#000" opacity="0.4"/>

  <!-- Phone 1 (Left: Grid Library Mode) -->
  <g transform="translate(230, 240)" filter="url(#phoneShadow)">
    <rect x="-105" y="-175" width="210" height="350" rx="30" fill="#0e1320" stroke="#2a354d" stroke-width="2.5"/>
    <rect x="-97" y="-167" width="194" height="334" rx="22" fill="url(#screenGrad1)"/>
    <rect x="-30" y="-160" width="60" height="12" rx="6" fill="#060911"/>

    <!-- Grid Layout UI -->
    <rect x="-85" y="-135" width="170" height="22" rx="4" fill="#1f2c45"/>
    <!-- 2x2 Grid covers -->
    <rect x="-85" y="-100" width="78" height="105" rx="6" fill="#253554" stroke="#3b82f6" stroke-width="1"/>
    <rect x="7" y="-100" width="78" height="105" rx="6" fill="#253554" stroke="#f97316" stroke-width="1"/>
    <rect x="-85" y="15" width="78" height="105" rx="6" fill="#253554" stroke="#10b981" stroke-width="1"/>
    <rect x="7" y="15" width="78" height="105" rx="6" fill="#253554" stroke="#a855f7" stroke-width="1"/>
    <!-- Bottom Nav -->
    <rect x="-85" y="132" width="170" height="24" rx="6" fill="#131b2c"/>
    <circle cx="-50" cy="144" r="5" fill="#3b82f6"/>
    <circle cx="0" cy="144" r="5" fill="#64748b"/>
    <circle cx="50" cy="144" r="5" fill="#64748b"/>

    <text x="0" y="195" fill="#94a3b8" font-family="system-ui, sans-serif" font-size="12" font-weight="700" text-anchor="middle">CATALOG GRID</text>
  </g>

  <!-- Phone 2 (Center: Infinite Vertical Scroll Reader) -->
  <g transform="translate(500, 225)" filter="url(#phoneShadow)">
    <rect x="-115" y="-190" width="230" height="380" rx="34" fill="#111726" stroke="#3b82f6" stroke-width="3"/>
    <rect x="-106" y="-181" width="212" height="362" rx="25" fill="#080b12"/>
    <rect x="-35" y="-173" width="70" height="13" rx="6.5" fill="#04060a"/>

    <!-- Vertical Panels -->
    <rect x="-95" y="-150" width="190" height="120" rx="6" fill="#1b2438" stroke="#f97316" stroke-width="1.5"/>
    <path d="M -70,-80 L -30,-120 L 20,-90 L 70,-130" stroke="#f97316" stroke-width="2" fill="none"/>
    <circle cx="20" cy="-90" r="12" fill="#f97316" opacity="0.3"/>

    <rect x="-95" y="-20" width="190" height="100" rx="6" fill="#161e30" stroke="#2b3954"/>
    <rect x="-80" y="5" width="60" height="30" rx="15" fill="#25334c"/>
    <rect x="10" y="25" width="70" height="35" rx="15" fill="#25334c"/>

    <rect x="-95" y="90" width="190" height="70" rx="6" fill="#1b2438" stroke="#3b82f6" stroke-width="1"/>
    <!-- Scroll indicator -->
    <rect x="90" y="-80" width="3" height="40" rx="1.5" fill="#f97316"/>

    <text x="0" y="210" fill="#38bdf8" font-family="system-ui, sans-serif" font-size="13" font-weight="800" text-anchor="middle">VERTICAL STREAM READER</text>
  </g>

  <!-- Phone 3 (Right: Chapter List & Vault) -->
  <g transform="translate(770, 240)" filter="url(#phoneShadow)">
    <rect x="-105" y="-175" width="210" height="350" rx="30" fill="#0e1320" stroke="#2a354d" stroke-width="2.5"/>
    <rect x="-97" y="-167" width="194" height="334" rx="22" fill="url(#screenGrad1)"/>
    <rect x="-30" y="-160" width="60" height="12" rx="6" fill="#060911"/>

    <!-- Series Header -->
    <rect x="-85" y="-135" width="170" height="45" rx="6" fill="#1e2a40"/>
    <rect x="-75" y="-127" width="30" height="30" rx="4" fill="#f97316"/>
    <rect x="-35" y="-123" width="80" height="8" rx="2" fill="#ffffff" opacity="0.8"/>
    <rect x="-35" y="-110" width="50" height="6" rx="2" fill="#64748b"/>

    <!-- Chapter Rows -->
    <rect x="-85" y="-78" width="170" height="30" rx="5" fill="#151e30"/>
    <text x="-75" y="-58" fill="#e2e8f0" font-family="monospace" font-size="10">CH. 108 [NEW]</text>
    <rect x="40" y="-72" width="35" height="18" rx="4" fill="#065f46"/>
    <text x="57" y="-60" fill="#34d399" font-family="system-ui" font-size="8" font-weight="700" text-anchor="middle">FREE</text>

    <rect x="-85" y="-42" width="170" height="30" rx="5" fill="#151e30"/>
    <text x="-75" y="-22" fill="#e2e8f0" font-family="monospace" font-size="10">CH. 107</text>
    <rect x="40" y="-36" width="35" height="18" rx="4" fill="#065f46"/>
    <text x="57" y="-24" fill="#34d399" font-family="system-ui" font-size="8" font-weight="700" text-anchor="middle">FREE</text>

    <rect x="-85" y="-6" width="170" height="30" rx="5" fill="#111827"/>
    <text x="-75" y="14" fill="#94a3b8" font-family="monospace" font-size="10">CH. 106</text>
    <rect x="40" y="0" width="35" height="18" rx="4" fill="#1e3a8a"/>
    <text x="57" y="12" fill="#93c5fd" font-family="system-ui" font-size="8" font-weight="700" text-anchor="middle">VAULT</text>

    <rect x="-85" y="30" width="170" height="30" rx="5" fill="#111827"/>
    <text x="-75" y="50" fill="#94a3b8" font-family="monospace" font-size="10">CH. 105</text>
    <rect x="40" y="36" width="35" height="18" rx="4" fill="#1e3a8a"/>
    <text x="57" y="48" fill="#93c5fd" font-family="system-ui" font-size="8" font-weight="700" text-anchor="middle">VAULT</text>

    <rect x="-85" y="66" width="170" height="30" rx="5" fill="#111827"/>
    <text x="-75" y="86" fill="#94a3b8" font-family="monospace" font-size="10">CH. 104</text>
    <rect x="40" y="72" width="35" height="18" rx="4" fill="#1e3a8a"/>
    <text x="57" y="84" fill="#93c5fd" font-family="system-ui" font-size="8" font-weight="700" text-anchor="middle">VAULT</text>

    <text x="0" y="195" fill="#94a3b8" font-family="system-ui, sans-serif" font-size="12" font-weight="700" text-anchor="middle">CHAPTER VAULT</text>
  </g>
</svg>`;

// 4. Simulpub Creator Support (1000x500)
const simulpubCreator = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 500" width="1000" height="500">
  <defs>
    <linearGradient id="studioBg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#0c0e17" />
      <stop offset="60%" stop-color="#15131d" />
      <stop offset="100%" stop-color="#241817" />
    </linearGradient>
    <radialGradient id="lampGlow" cx="280" cy="120" r="380" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#ffb86b" stop-opacity="0.3" />
      <stop offset="40%" stop-color="#ff8c38" stop-opacity="0.12" />
      <stop offset="100%" stop-color="#000000" stop-opacity="0" />
    </radialGradient>
    <filter id="cozyShadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="10" stdDeviation="14" flood-color="#000" flood-opacity="0.6"/>
    </filter>
  </defs>

  <!-- Ambient Studio Background -->
  <rect width="1000" height="500" fill="url(#studioBg)"/>
  <rect width="1000" height="500" fill="url(#lampGlow)"/>

  <!-- Warm Wooden Desk Surface -->
  <path d="M 0,330 L 1000,310 L 1000,500 L 0,500 Z" fill="#181318"/>
  <line x1="0" y1="330" x2="1000" y2="310" stroke="#3d2a23" stroke-width="3"/>

  <!-- Studio Lamp (Left corner) -->
  <g transform="translate(180, 70)">
    <!-- Lamp arm -->
    <path d="M -120,260 L -60,110 L 30,70 L 60,110" stroke="#475569" stroke-width="8" stroke-linecap="round" fill="none"/>
    <circle cx="-60" cy="110" r="10" fill="#334155"/>
    <circle cx="30" cy="70" r="10" fill="#334155"/>
    <!-- Lamp shade -->
    <path d="M 40,90 L 110,135 L 70,170 L 25,120 Z" fill="#f59e0b"/>
    <ellipse cx="90" cy="152" rx="28" ry="12" fill="#fffbeb"/>
  </g>

  <!-- Digital Drawing Tablet (Cintiq style) -->
  <g transform="translate(470, 360) rotate(-4)" filter="url(#cozyShadow)">
    <rect x="-180" y="-120" width="360" height="240" rx="16" fill="#1e222d" stroke="#333b4f" stroke-width="4"/>
    <!-- Screen -->
    <rect x="-155" y="-100" width="310" height="200" rx="8" fill="#111622"/>
    <!-- Manga panel sketch on screen -->
    <rect x="-140" y="-85" width="280" height="170" fill="#182030" stroke="#384968"/>
    <path d="M -100,20 Q -40,-60 20,10 T 80,-40" stroke="#60a5fa" stroke-width="2.5" fill="none" opacity="0.8"/>
    <circle cx="-30" cy="-20" r="30" stroke="#f97316" stroke-width="2" fill="none" opacity="0.6"/>
    <!-- Manga frame borders -->
    <line x1="-140" y1="0" x2="140" y2="0" stroke="#384968" stroke-width="2"/>
    <line x1="0" y1="0" x2="0" y2="85" stroke="#384968" stroke-width="2"/>

    <!-- Stylus Pen resting beside -->
    <rect x="175" y="-60" width="10" height="140" rx="5" fill="#475569" transform="rotate(15, 180, 10)"/>
    <polygon points="175,70 185,70 180,95" fill="#f97316"/>
  </g>

  <!-- Manga G-Pen, Ink Jar, and Manuscript Paper -->
  <g transform="translate(190, 380)">
    <!-- Sheet of B4 manuscript paper -->
    <rect x="-60" y="-50" width="130" height="170" rx="2" fill="#2d3342" stroke="#475569" transform="rotate(12)"/>
    <rect x="-45" y="-35" width="100" height="140" fill="#202533" transform="rotate(12)"/>
    <!-- Traditional ink bottle -->
    <rect x="70" y="10" width="40" height="45" rx="6" fill="#090d16" stroke="#334155" stroke-width="2"/>
    <rect x="77" y="0" width="26" height="10" rx="2" fill="#1e293b"/>
    <text x="90" y="38" fill="#e2e8f0" font-family="serif" font-size="10" font-weight="700" text-anchor="middle">INK</text>
  </g>

  <!-- Reader Viewership Analytics Smartphone (Right) -->
  <g transform="translate(810, 370) rotate(8)" filter="url(#cozyShadow)">
    <rect x="-65" y="-120" width="130" height="240" rx="20" fill="#0c101c" stroke="#253047" stroke-width="3"/>
    <rect x="-58" y="-112" width="116" height="224" rx="14" fill="#090e18"/>

    <!-- Analytics Dashboard Screen -->
    <text x="0" y="-85" fill="#94a3b8" font-family="system-ui, sans-serif" font-size="9" font-weight="700" text-anchor="middle">OFFICIAL READERS</text>
    <text x="0" y="-60" fill="#34d399" font-family="monospace" font-size="18" font-weight="900" text-anchor="middle">1,482,900</text>
    <text x="0" y="-45" fill="#10b981" font-family="system-ui, sans-serif" font-size="8" font-weight="700" text-anchor="middle">▲ 42% THIS WEEK</text>

    <!-- Upward Growth Graph -->
    <path d="M -45,-10 Q -20,-20 0,-25 T 45,-40" stroke="#10b981" stroke-width="2.5" fill="none"/>
    <circle cx="45" cy="-40" r="4" fill="#34d399"/>
    <path d="M -45,-10 Q -20,-20 0,-25 T 45,-40 L 45,20 L -45,20 Z" fill="#10b981" fill-opacity="0.15"/>

    <!-- Support Mangaka Pill -->
    <rect x="-48" y="45" width="96" height="28" rx="8" fill="#1e293b" stroke="#3b82f6"/>
    <text x="0" y="63" fill="#60a5fa" font-family="system-ui, sans-serif" font-size="8" font-weight="800" text-anchor="middle">SIMULPUB IMPACT</text>
  </g>
</svg>`;

// 5. Chainsaw Man Hero Banner (1200x630)
const csmHero = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <defs>
    <linearGradient id="csmSky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#120507" />
      <stop offset="45%" stop-color="#3d0d0f" />
      <stop offset="75%" stop-color="#8a1c14" />
      <stop offset="100%" stop-color="#f97316" />
    </linearGradient>
    <radialGradient id="bladeGlow" cx="50%" cy="40%" r="50%">
      <stop offset="0%" stop-color="#ff4422" stop-opacity="0.6"/>
      <stop offset="60%" stop-color="#8a1c14" stop-opacity="0.2"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
    </radialGradient>
    <pattern id="halftone" width="12" height="12" patternUnits="userSpaceOnUse">
      <circle cx="6" cy="6" r="1.5" fill="#000" opacity="0.3"/>
    </pattern>
  </defs>

  <!-- Sky Gradient & Halftone Texture -->
  <rect width="1200" height="630" fill="url(#csmSky)"/>
  <rect width="1200" height="630" fill="url(#bladeGlow)"/>
  <rect width="1200" height="630" fill="url(#halftone)"/>

  <!-- Giant Circular Chainsaw Blade Moon (Center Sky) -->
  <g transform="translate(600, 240)">
    <!-- Outer Glow -->
    <circle cx="0" cy="0" r="180" fill="#ffedd5" opacity="0.1"/>
    <!-- Blade Disc Base -->
    <circle cx="0" cy="0" r="150" fill="#1a1114" stroke="#ff4422" stroke-width="4"/>
    <circle cx="0" cy="0" r="110" fill="#0a0507" stroke="#ff8c38" stroke-width="2"/>
    <circle cx="0" cy="0" r="45" fill="#1a1114" stroke="#ff4422" stroke-width="3"/>
    <circle cx="0" cy="0" r="15" fill="#ffedd5"/>

    <!-- 16 Chainsaw Cutting Teeth around perimeter -->
    <g fill="#ff4422">
      <path d="M 0,-150 L 15,-175 L 0,-165 Z" transform="rotate(0)"/>
      <path d="M 0,-150 L 15,-175 L 0,-165 Z" transform="rotate(22.5)"/>
      <path d="M 0,-150 L 15,-175 L 0,-165 Z" transform="rotate(45)"/>
      <path d="M 0,-150 L 15,-175 L 0,-165 Z" transform="rotate(67.5)"/>
      <path d="M 0,-150 L 15,-175 L 0,-165 Z" transform="rotate(90)"/>
      <path d="M 0,-150 L 15,-175 L 0,-165 Z" transform="rotate(112.5)"/>
      <path d="M 0,-150 L 15,-175 L 0,-165 Z" transform="rotate(135)"/>
      <path d="M 0,-150 L 15,-175 L 0,-165 Z" transform="rotate(157.5)"/>
      <path d="M 0,-150 L 15,-175 L 0,-165 Z" transform="rotate(180)"/>
      <path d="M 0,-150 L 15,-175 L 0,-165 Z" transform="rotate(202.5)"/>
      <path d="M 0,-150 L 15,-175 L 0,-165 Z" transform="rotate(225)"/>
      <path d="M 0,-150 L 15,-175 L 0,-165 Z" transform="rotate(247.5)"/>
      <path d="M 0,-150 L 15,-175 L 0,-165 Z" transform="rotate(270)"/>
      <path d="M 0,-150 L 15,-175 L 0,-165 Z" transform="rotate(292.5)"/>
      <path d="M 0,-150 L 15,-175 L 0,-165 Z" transform="rotate(315)"/>
      <path d="M 0,-150 L 15,-175 L 0,-165 Z" transform="rotate(337.5)"/>
    </g>

    <!-- Cooling slots in metal disc -->
    <rect x="-80" y="-8" width="40" height="16" rx="8" fill="#0a0507" transform="rotate(30)"/>
    <rect x="40" y="-8" width="40" height="16" rx="8" fill="#0a0507" transform="rotate(30)"/>
    <rect x="-80" y="-8" width="40" height="16" rx="8" fill="#0a0507" transform="rotate(120)"/>
    <rect x="40" y="-8" width="40" height="16" rx="8" fill="#0a0507" transform="rotate(120)"/>
  </g>

  <!-- Distant City Skyline Silhouettes -->
  <g fill="#0b0608">
    <rect x="40" y="380" width="70" height="250"/>
    <rect x="130" y="320" width="90" height="310"/>
    <polygon points="175,270 145,320 205,320"/>
    <rect x="240" y="390" width="80" height="240"/>
    <rect x="340" y="340" width="110" height="290"/>
    <rect x="470" y="420" width="130" height="210"/>
    <rect x="620" y="360" width="90" height="270"/>
    <rect x="730" y="310" width="100" height="320"/>
    <polygon points="780,240 750,310 810,310"/>
    <rect x="850" y="370" width="120" height="260"/>
    <rect x="990" y="340" width="80" height="290"/>
    <rect x="1090" y="410" width="90" height="220"/>
  </g>

  <!-- Foreground City Layer (Deepest Black) -->
  <g fill="#040203">
    <rect x="0" y="460" width="180" height="170"/>
    <rect x="200" y="480" width="220" height="150"/>
    <rect x="450" y="450" width="280" height="180"/>
    <rect x="760" y="470" width="260" height="160"/>
    <rect x="1040" y="440" width="160" height="190"/>
    <!-- Industrial utility pole & high tension wires -->
    <line x1="880" y1="260" x2="880" y2="480" stroke="#040203" stroke-width="8"/>
    <line x1="830" y1="290" x2="930" y2="290" stroke="#040203" stroke-width="5"/>
    <path d="M 0,380 Q 400,430 830,290" stroke="#040203" stroke-width="2.5" fill="none"/>
    <path d="M 880,290 Q 1050,320 1200,340" stroke="#040203" stroke-width="2.5" fill="none"/>
  </g>

  <!-- Iconic Red Starter Pull-Cord Trailing Across the Foreground -->
  <g transform="translate(380, 280)">
    <!-- Pull cord dynamic curved string -->
    <path d="M 220,-40 Q 120,40 20,130 T -120,240" stroke="#dc2626" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    <!-- Pull ring handle -->
    <g transform="translate(-130, 250) rotate(-25)">
      <circle cx="0" cy="0" r="26" fill="none" stroke="#ef4444" stroke-width="7"/>
      <circle cx="0" cy="0" r="16" fill="none" stroke="#991b1b" stroke-width="3"/>
      <!-- Metallic connection collar -->
      <rect x="-6" y="-36" width="12" height="14" rx="2" fill="#7f1d1d"/>
    </g>
  </g>

  <!-- Atmospheric Blood-Spatter & Smoke Specks -->
  <g fill="#ff5533" opacity="0.6">
    <circle cx="340" cy="220" r="3"/>
    <circle cx="390" cy="180" r="2"/>
    <circle cx="780" cy="210" r="2.5"/>
    <circle cx="820" cy="160" r="3.5"/>
    <circle cx="510" cy="130" r="2"/>
  </g>
</svg>`;

// 6. Chainsaw Man Anime-to-Manga Map (1000x400)
const csmAnimeMap = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 400" width="1000" height="400">
  <defs>
    <linearGradient id="mapBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#090c14" />
      <stop offset="100%" stop-color="#141926" />
    </linearGradient>
    <filter id="nodeShadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="#000" flood-opacity="0.6"/>
    </filter>
  </defs>

  <!-- Background -->
  <rect width="1000" height="400" fill="url(#mapBg)"/>

  <!-- Title & Scope -->
  <rect x="320" y="20" width="360" height="30" rx="15" fill="#182238" stroke="#2c3b5d"/>
  <text x="500" y="40" fill="#f97316" font-family="system-ui, sans-serif" font-size="12" font-weight="800" letter-spacing="1.5" text-anchor="middle">CHAINSAW MAN ADAPTATION ROADMAP</text>

  <!-- Main Timeline Horizontal Track -->
  <line x1="80" y1="180" x2="920" y2="180" stroke="#1f293d" stroke-width="8" stroke-linecap="round"/>

  <!-- Segment 1: Season 1 Anime (Ch. 1-38) -->
  <line x1="80" y1="180" x2="250" y2="180" stroke="#f97316" stroke-width="8" stroke-linecap="round"/>
  <!-- Segment 2: Reze Movie (Ch. 39-52) -->
  <line x1="250" y1="180" x2="420" y2="180" stroke="#ef4444" stroke-width="8"/>
  <!-- Segment 3: Assassins Arc (Ch. 53-70) -->
  <line x1="420" y1="180" x2="590" y2="180" stroke="#a855f7" stroke-width="8"/>
  <!-- Segment 4: Part 1 Climax (Ch. 71-97) -->
  <line x1="590" y1="180" x2="740" y2="180" stroke="#64748b" stroke-width="8"/>
  <!-- Segment 5: Part 2 Academy (Ch. 98-232) -->
  <line x1="740" y1="180" x2="920" y2="180" stroke="#10b981" stroke-width="8" stroke-linecap="round"/>

  <!-- Milestone Node 1: Season 1 -->
  <g transform="translate(165, 180)" filter="url(#nodeShadow)">
    <circle cx="0" cy="0" r="14" fill="#111827" stroke="#f97316" stroke-width="3.5"/>
    <circle cx="0" cy="0" r="6" fill="#f97316"/>
    <!-- Top Card -->
    <rect x="-75" y="-105" width="150" height="75" rx="10" fill="#151b2c" stroke="#f97316" stroke-width="1.5"/>
    <text x="0" y="-83" fill="#fdba74" font-family="system-ui" font-size="12" font-weight="800" text-anchor="middle">ANIME SEASON 1</text>
    <text x="0" y="-66" fill="#ffffff" font-family="monospace" font-size="11" font-weight="700" text-anchor="middle">Chapters 1 – 38</text>
    <rect x="-55" y="-53" width="110" height="18" rx="4" fill="#7c2d12"/>
    <text x="0" y="-40" fill="#ffedd5" font-family="system-ui" font-size="9" font-weight="700" text-anchor="middle">12 Episodes (MAPPA)</text>
    <!-- Pointer to Node -->
    <line x1="0" y1="-30" x2="0" y2="-15" stroke="#f97316" stroke-width="2"/>
  </g>

  <!-- Milestone Node 2: Reze Arc Movie -->
  <g transform="translate(335, 180)" filter="url(#nodeShadow)">
    <circle cx="0" cy="0" r="14" fill="#111827" stroke="#ef4444" stroke-width="3.5"/>
    <circle cx="0" cy="0" r="6" fill="#ef4444"/>
    <!-- Bottom Card -->
    <line x1="0" y1="15" x2="0" y2="30" stroke="#ef4444" stroke-width="2"/>
    <rect x="-75" y="30" width="150" height="75" rx="10" fill="#151b2c" stroke="#ef4444" stroke-width="1.5"/>
    <text x="0" y="52" fill="#fca5a5" font-family="system-ui" font-size="12" font-weight="800" text-anchor="middle">REZE ARC MOVIE</text>
    <text x="0" y="69" fill="#ffffff" font-family="monospace" font-size="11" font-weight="700" text-anchor="middle">Chapters 39 – 52</text>
    <rect x="-55" y="76" width="110" height="18" rx="4" fill="#7f1d1d"/>
    <text x="0" y="89" fill="#fee2e2" font-family="system-ui" font-size="9" font-weight="700" text-anchor="middle">Theatrical Movie</text>
  </g>

  <!-- Milestone Node 3: Assassins Arc Sequel -->
  <g transform="translate(505, 180)" filter="url(#nodeShadow)">
    <circle cx="0" cy="0" r="14" fill="#111827" stroke="#a855f7" stroke-width="3.5"/>
    <circle cx="0" cy="0" r="6" fill="#a855f7"/>
    <!-- Top Card -->
    <rect x="-75" y="-105" width="150" height="75" rx="10" fill="#151b2c" stroke="#a855f7" stroke-width="1.5"/>
    <text x="0" y="-83" fill="#d8b4fe" font-family="system-ui" font-size="12" font-weight="800" text-anchor="middle">ASSASSINS ARC</text>
    <text x="0" y="-66" fill="#ffffff" font-family="monospace" font-size="11" font-weight="700" text-anchor="middle">Chapters 53 – 70</text>
    <rect x="-55" y="-53" width="110" height="18" rx="4" fill="#581c87"/>
    <text x="0" y="-40" fill="#f3e8ff" font-family="system-ui" font-size="9" font-weight="700" text-anchor="middle">Upcoming Anime</text>
    <line x1="0" y1="-30" x2="0" y2="-15" stroke="#a855f7" stroke-width="2"/>
  </g>

  <!-- Milestone Node 4: Part 1 Climax -->
  <g transform="translate(665, 180)" filter="url(#nodeShadow)">
    <circle cx="0" cy="0" r="14" fill="#111827" stroke="#64748b" stroke-width="3.5"/>
    <circle cx="0" cy="0" r="6" fill="#64748b"/>
    <!-- Bottom Card -->
    <line x1="0" y1="15" x2="0" y2="30" stroke="#64748b" stroke-width="2"/>
    <rect x="-75" y="30" width="150" height="75" rx="10" fill="#151b2c" stroke="#64748b" stroke-width="1.5"/>
    <text x="0" y="52" fill="#cbd5e1" font-family="system-ui" font-size="12" font-weight="800" text-anchor="middle">GUN &amp; CONTROL</text>
    <text x="0" y="69" fill="#ffffff" font-family="monospace" font-size="11" font-weight="700" text-anchor="middle">Chapters 71 – 97</text>
    <rect x="-55" y="76" width="110" height="18" rx="4" fill="#334155"/>
    <text x="0" y="89" fill="#f1f5f9" font-family="system-ui" font-size="9" font-weight="700" text-anchor="middle">Manga-Exclusive Climax</text>
  </g>

  <!-- Milestone Node 5: Part 2 Academy Saga -->
  <g transform="translate(830, 180)" filter="url(#nodeShadow)">
    <circle cx="0" cy="0" r="14" fill="#111827" stroke="#10b981" stroke-width="3.5"/>
    <circle cx="0" cy="0" r="6" fill="#10b981"/>
    <!-- Top Card -->
    <rect x="-75" y="-105" width="150" height="75" rx="10" fill="#151b2c" stroke="#10b981" stroke-width="1.5"/>
    <text x="0" y="-83" fill="#6ee7b7" font-family="system-ui" font-size="12" font-weight="800" text-anchor="middle">PART 2 ACADEMY</text>
    <text x="0" y="-66" fill="#ffffff" font-family="monospace" font-size="11" font-weight="700" text-anchor="middle">Chapters 98 – 232</text>
    <rect x="-55" y="-53" width="110" height="18" rx="4" fill="#064e3b"/>
    <text x="0" y="-40" fill="#d1fae5" font-family="system-ui" font-size="9" font-weight="700" text-anchor="middle">Complete Series</text>
    <line x1="0" y1="-30" x2="0" y2="-15" stroke="#10b981" stroke-width="2"/>
  </g>

  <!-- Bottom Quick Jump Key -->
  <g transform="translate(500, 345)">
    <rect x="-340" y="-18" width="680" height="36" rx="8" fill="#0c111d" stroke="#1e273a"/>
    <text x="0" y="5" fill="#94a3b8" font-family="system-ui, sans-serif" font-size="11" text-anchor="middle">
      Finished Season 1? Start at <tspan fill="#f97316" font-weight="700">Chapter 39</tspan> · Finished Reze Movie? Start at <tspan fill="#ef4444" font-weight="700">Chapter 53</tspan> · Want Part 2? Start at <tspan fill="#10b981" font-weight="700">Chapter 98</tspan>
    </text>
  </g>
</svg>`;

// 7. Chainsaw Man Split Graphic (1000x500)
const csmSplit = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 500" width="1000" height="500">
  <defs>
    <!-- Left Gradient: Gritty Industrial Street / Public Safety -->
    <linearGradient id="leftGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#180406" />
      <stop offset="50%" stop-color="#2d0b0f" />
      <stop offset="100%" stop-color="#4a1210" />
    </linearGradient>

    <!-- Right Gradient: Quiet School Hallway / Academy -->
    <linearGradient id="rightGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#071318" />
      <stop offset="50%" stop-color="#0c232c" />
      <stop offset="100%" stop-color="#13333d" />
    </linearGradient>

    <clipPath id="leftClip">
      <polygon points="0,0 520,0 480,500 0,500"/>
    </clipPath>
    <clipPath id="rightClip">
      <polygon points="520,0 1000,0 1000,500 480,500"/>
    </clipPath>
  </defs>

  <!-- Left Side: Part 1 Public Safety (Industrial / Rain / Gritty Crimson) -->
  <g clip-path="url(#leftClip)">
    <rect width="1000" height="500" fill="url(#leftGrad)"/>
    <!-- Wet pavement reflections -->
    <ellipse cx="250" cy="460" rx="220" ry="25" fill="#ef4444" opacity="0.25"/>

    <!-- Dark Industrial Alley & Emergency Sirens -->
    <rect x="30" y="140" width="100" height="360" fill="#120305"/>
    <rect x="150" y="100" width="120" height="400" fill="#0d0204"/>
    <rect x="290" y="160" width="140" height="340" fill="#120305"/>

    <!-- Rain Streaks -->
    <g stroke="#f87171" stroke-width="1.2" opacity="0.35">
      <line x1="60" y1="40" x2="30" y2="140"/>
      <line x1="180" y1="20" x2="150" y2="120"/>
      <line x1="280" y1="70" x2="250" y2="170"/>
      <line x1="390" y1="30" x2="360" y2="130"/>
      <line x1="110" y1="200" x2="80" y2="300"/>
      <line x1="220" y1="230" x2="190" y2="330"/>
      <line x1="340" y1="260" x2="310" y2="360"/>
    </g>

    <!-- Crimson Neon Sign Glow -->
    <rect x="160" y="140" width="12" height="70" fill="#ff2200" opacity="0.7"/>
    <circle cx="166" cy="175" r="30" fill="#ff2200" opacity="0.15"/>

    <!-- Part 1 Label Tag -->
    <rect x="50" y="40" width="220" height="44" rx="8" fill="#1f0609" stroke="#ef4444" stroke-width="1.5"/>
    <text x="160" y="62" fill="#fca5a5" font-family="system-ui" font-size="11" font-weight="800" letter-spacing="1" text-anchor="middle">PART 1: PUBLIC SAFETY</text>
    <text x="160" y="76" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle">Chapters 1 – 97 · Denji</text>
  </g>

  <!-- Right Side: Part 2 Academy (Quiet School Hallway / Teal Calm) -->
  <g clip-path="url(#rightClip)">
    <rect width="1000" height="500" fill="url(#rightGrad)"/>

    <!-- High school hallway perspective -->
    <!-- Floor perspective lines -->
    <polygon points="500,320 1000,280 1000,500 480,500" fill="#0d242e"/>
    <line x1="680" y1="310" x2="720" y2="500" stroke="#1c4757" stroke-width="2"/>
    <line x1="820" y1="295" x2="910" y2="500" stroke="#1c4757" stroke-width="2"/>

    <!-- Tall classroom windows letting in pale morning sunlight -->
    <g fill="#164e63" stroke="#22d3ee" stroke-width="1" opacity="0.4">
      <rect x="570" y="110" width="70" height="170"/>
      <rect x="670" y="100" width="80" height="180"/>
      <rect x="780" y="90" width="90" height="190"/>
      <rect x="900" y="80" width="90" height="200"/>
    </g>

    <!-- School Lockers Silhouette -->
    <rect x="530" y="240" width="450" height="70" fill="#091b22" stroke="#155e75" stroke-width="1"/>
    <g stroke="#155e75" stroke-width="1">
      <line x1="560" y1="240" x2="560" y2="310"/>
      <line x1="610" y1="240" x2="610" y2="310"/>
      <line x1="660" y1="240" x2="660" y2="310"/>
      <line x1="710" y1="240" x2="710" y2="310"/>
      <line x1="760" y1="240" x2="760" y2="310"/>
      <line x1="810" y1="240" x2="810" y2="310"/>
    </g>

    <!-- Part 2 Label Tag -->
    <rect x="730" y="40" width="220" height="44" rx="8" fill="#08232c" stroke="#14b8a6" stroke-width="1.5"/>
    <text x="840" y="62" fill="#5eead4" font-family="system-ui" font-size="11" font-weight="800" letter-spacing="1" text-anchor="middle">PART 2: ACADEMY SAGA</text>
    <text x="840" y="76" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle">Chapters 98 – 232 · Asa &amp; Denji</text>
  </g>

  <!-- Central Saw-Tooth Dividing Incision -->
  <g fill="#000000" stroke="#f97316" stroke-width="2.5">
    <path d="
      M 520,0 
      L 505,35 L 530,45 
      L 500,80 L 525,90 
      L 495,125 L 520,135 
      L 490,170 L 515,180 
      L 485,215 L 510,225 
      L 480,260 L 505,270 
      L 475,305 L 500,315 
      L 470,350 L 495,360 
      L 465,395 L 490,405 
      L 460,440 L 485,450 
      L 455,485 L 480,500
      L 480,500
    "/>
  </g>
</svg>`;

// Write all SVGs
const svgs = [
  { name: 'simulpub-hero.svg', data: simulpubHero },
  { name: 'simulpub-flowchart.svg', data: simulpubFlowchart },
  { name: 'simulpub-lineup.svg', data: simulpubLineup },
  { name: 'simulpub-creator.svg', data: simulpubCreator },
  { name: 'csm-hero.svg', data: csmHero },
  { name: 'csm-anime-map.svg', data: csmAnimeMap },
  { name: 'csm-split.svg', data: csmSplit },
];

svgs.forEach(({ name, data }) => {
  const filePath = path.join(targetDir, name);
  fs.writeFileSync(filePath, data.trim(), 'utf8');
  console.log('Generated:', name, 'Size:', data.length, 'bytes');
});
