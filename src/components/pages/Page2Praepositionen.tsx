import React from 'react';
import { A4Sheet, SectionHeader } from '../A4Sheet';

interface PageProps {
  showGuides: boolean;
}

const CONTRACTIONS = [
  { short: 'am', full: 'an + dem', caseType: 'dat' as const },
  { short: 'im', full: 'in + dem', caseType: 'dat' as const },
  { short: 'beim', full: 'bei + dem', caseType: 'dat' as const },
  { short: 'vom', full: 'von + dem', caseType: 'dat' as const },
  { short: 'zum', full: 'zu + dem', caseType: 'dat' as const },
  { short: 'zur', full: 'zu + der', caseType: 'dat' as const },
  { short: 'ins', full: 'in + das', caseType: 'akk' as const },
  { short: 'ans', full: 'an + das', caseType: 'akk' as const },
  { short: 'aufs', full: 'auf + das', caseType: 'akk' as const },
  { short: 'fürs', full: 'für + das', caseType: 'akk' as const },
];

export function Page2Praepositionen({ showGuides }: PageProps) {
  return (
    <A4Sheet
      id="page-2"
      pageNumber={2}
      title="Präpositionen & Raumkompass"
      subtitle="Prepositions, Spatial Compass & Time"
      duplexLabel="Bogen 1 · Rückseite"
      showGuides={showGuides}
    >
      {/* ZONE A: 3 Preposition Worlds Venn Diagram SVG */}
      <section aria-label="Die 3 Präpositions-Welten">
        <SectionHeader
          index="2.1"
          title="Die 3 Präpositions-Welten"
          note="Akkusativ (DOGFU) · 9 Wechselpräpositionen · Dativ"
        />

        <svg
          viewBox="0 0 660 206"
          className="w-full h-auto block"
          role="img"
          aria-label="Venn-Diagramm der Akkusativ-, Wechsel- und Dativ-Präpositionen"
        >
          {/* Left Circle: Akkusativ */}
          <ellipse
            cx="218"
            cy="104"
            rx="208"
            ry="96"
            fill="#FCECEB"
            fillOpacity="0.88"
            stroke="#E89D98"
            strokeWidth="1.4"
          />

          {/* Right Circle: Dativ */}
          <ellipse
            cx="442"
            cy="104"
            rx="208"
            ry="96"
            fill="#E7F2FA"
            fillOpacity="0.88"
            stroke="#8FC1E3"
            strokeWidth="1.4"
          />

          {/* Center Intersection Lens: 9 Wechselpräpositionen */}
          <path
            d="M330 22 A208 96 0 0 1 330 186 A208 96 0 0 1 330 22 Z"
            fill="#EFEBF9"
          />
          <ellipse
            cx="330"
            cy="104"
            rx="92"
            ry="82"
            fill="#EFEBF9"
            stroke="#B09EE0"
            strokeWidth="1.4"
          />

          {/* LEFT ZONE CONTENT: AKKUSATIV */}
          <text x="122" y="39" textAnchor="middle" fontSize="10" fontWeight="800" fill="#8B2C2B" fontFamily="Plus Jakarta Sans, sans-serif">
            AKKUSATIV (immer)
          </text>
          <text x="122" y="54" textAnchor="middle" fontSize="8" fontWeight="700" fill="#8B2C2B" fontFamily="IBM Plex Mono, monospace">
            Merkwort: D · O · G · F · U
          </text>

          <g fontFamily="DM Sans, sans-serif" fontSize="9" fill="#1F2429">
            <text x="48" y="75"><tspan fontWeight="700" fill="#8B2C2B">d</tspan>urch <tspan fontSize="7.4" fill="#646D77">(through)</tspan></text>
            <text x="48" y="92"><tspan fontWeight="700" fill="#8B2C2B">o</tspan>hne <tspan fontSize="7.4" fill="#646D77">(without)</tspan></text>
            <text x="48" y="109"><tspan fontWeight="700" fill="#8B2C2B">g</tspan>egen <tspan fontSize="7.4" fill="#646D77">(against / ~)</tspan></text>
            <text x="48" y="126"><tspan fontWeight="700" fill="#8B2C2B">f</tspan>ür <tspan fontSize="7.4" fill="#646D77">(for)</tspan></text>
            <text x="48" y="143"><tspan fontWeight="700" fill="#8B2C2B">u</tspan>m <tspan fontSize="7.4" fill="#646D77">(around / at)</tspan></text>
          </g>
          <g fontFamily="DM Sans, sans-serif" fontSize="8.3" fill="#434B54">
            <text x="155" y="88" fontWeight="700" fill="#8B2C2B">+ bis</text>
            <text x="155" y="100" fontSize="7.2" fill="#646D77">(until / by)</text>
            <text x="155" y="122" fontWeight="700" fill="#8B2C2B">+ entlang</text>
            <text x="155" y="134" fontSize="7.2" fill="#646D77">(along · nach Nomen)</text>
          </g>
          <rect x="52" y="154" width="150" height="22" rx="4" fill="#FFFFFF" fillOpacity="0.88" />
          <text x="127" y="168" textAnchor="middle" fontSize="7.6" fill="#1F2429" fontFamily="DM Sans, sans-serif">
            Ein Geschenk <tspan fontWeight="700" fill="#8B2C2B">für den</tspan> Freund.
          </text>

          {/* CENTER LENS CONTENT: WECHSELPRÄPOSITIONEN */}
          <text x="330" y="47" textAnchor="middle" fontSize="9.2" fontWeight="800" fill="#4B397A" fontFamily="Plus Jakarta Sans, sans-serif">
            9 WECHSEL-
          </text>
          <text x="330" y="59" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="#4B397A" fontFamily="Plus Jakarta Sans, sans-serif">
            PRÄPOSITIONEN
          </text>

          <text x="330" y="77" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="#1F2429" fontFamily="DM Sans, sans-serif">
            an · auf · hinter
          </text>
          <text x="330" y="91" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="#1F2429" fontFamily="DM Sans, sans-serif">
            in · neben · über
          </text>
          <text x="330" y="105" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="#1F2429" fontFamily="DM Sans, sans-serif">
            unter · vor · zwischen
          </text>

          {/* Dual decision chips inside lens */}
          <rect x="262" y="116" width="136" height="24" rx="4" fill="#FCECEB" stroke="#E89D98" strokeWidth="0.8" />
          <text x="330" y="126.5" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="#8B2C2B" fontFamily="DM Sans, sans-serif">
            Wohin? ➔ Akkusativ
          </text>
          <text x="330" y="136" textAnchor="middle" fontSize="6.7" fill="#8B2C2B" fontFamily="DM Sans, sans-serif">
            Richtung / Bewegung (A ➔ B)
          </text>

          <rect x="262" y="144" width="136" height="24" rx="4" fill="#E7F2FA" stroke="#8FC1E3" strokeWidth="0.8" />
          <text x="330" y="154.5" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="#1B4F72" fontFamily="DM Sans, sans-serif">
            Wo? ● Dativ
          </text>
          <text x="330" y="164" textAnchor="middle" fontSize="6.7" fill="#1B4F72" fontFamily="DM Sans, sans-serif">
            Position / fester Ort (Ruhe)
          </text>

          {/* RIGHT ZONE CONTENT: DATIV */}
          <text x="538" y="39" textAnchor="middle" fontSize="10" fontWeight="800" fill="#1B4F72" fontFamily="Plus Jakarta Sans, sans-serif">
            DATIV (immer)
          </text>
          <text x="538" y="54" textAnchor="middle" fontSize="7.6" fontWeight="600" fill="#1B4F72" fontFamily="DM Sans, sans-serif">
            8 Kernpräpositionen (A1–A2)
          </text>

          <g fontFamily="DM Sans, sans-serif" fontSize="8.8" fill="#1F2429">
            <text x="450" y="75"><tspan fontWeight="700" fill="#1B4F72">aus</tspan> <tspan fontSize="7.3" fill="#646D77">(out / from)</tspan></text>
            <text x="450" y="93"><tspan fontWeight="700" fill="#1B4F72">bei</tspan> <tspan fontSize="7.3" fill="#646D77">(at / near)</tspan></text>
            <text x="450" y="111"><tspan fontWeight="700" fill="#1B4F72">mit</tspan> <tspan fontSize="7.3" fill="#646D77">(with / by)</tspan></text>
            <text x="450" y="129"><tspan fontWeight="700" fill="#1B4F72">nach</tspan> <tspan fontSize="7.3" fill="#646D77">(after / to)</tspan></text>

            <text x="545" y="75"><tspan fontWeight="700" fill="#1B4F72">seit</tspan> <tspan fontSize="7.3" fill="#646D77">(since / for)</tspan></text>
            <text x="545" y="93"><tspan fontWeight="700" fill="#1B4F72">von</tspan> <tspan fontSize="7.3" fill="#646D77">(from / of)</tspan></text>
            <text x="545" y="111"><tspan fontWeight="700" fill="#1B4F72">zu</tspan> <tspan fontSize="7.3" fill="#646D77">(to · Person/Ort)</tspan></text>
            <text x="545" y="129"><tspan fontWeight="700" fill="#1B4F72">gegenüber</tspan></text>
            <text x="545" y="139" fontSize="7" fill="#646D77">(opposite)</text>
          </g>
          <rect x="456" y="154" width="156" height="22" rx="4" fill="#FFFFFF" fillOpacity="0.88" />
          <text x="534" y="168" textAnchor="middle" fontSize="7.6" fill="#1F2429" fontFamily="DM Sans, sans-serif">
            Ich fahre <tspan fontWeight="700" fill="#1B4F72">mit dem</tspan> Zug <tspan fontWeight="700" fill="#1B4F72">zur</tspan> Arbeit.
          </text>
        </svg>
      </section>

      {/* ZONE B: Isometric Spatial Compass Scene + 4 Positional Verb Pairs */}
      <section aria-label="Raumkompass und Positionsverben">
        <SectionHeader
          index="2.2"
          title="Raumkompass — Die 9 Wechselpräpositionen im Raum"
          note="Visuelle Lage + 4 Positions-Verbpaare"
        />

        {/* Handcrafted Isometric Vector Study Room Scene */}
        <svg
          viewBox="0 0 660 282"
          className="w-full h-auto block rounded-[6px]"
          style={{ backgroundColor: '#FFFFFF', border: '0.75px solid var(--rule-subtle)' }}
          role="img"
          aria-label="Isometrische Raumillustration mit allen neun räumlichen Wechselpräpositionen"
        >
          {/* Subtle Room Corner Backdrop */}
          {/* Left Wall */}
          <polygon points="0,0 245,0 245,195 0,255" fill="#F6F2EA" />
          {/* Right Wall */}
          <polygon points="245,0 660,0 660,210 245,195" fill="#FAF7F1" />
          {/* Floor Plane */}
          <polygon points="0,255 245,195 660,210 660,282 0,282" fill="#EFEAE0" />
          {/* Corner Wall Seam & Baseboard */}
          <line x1="245" y1="0" x2="245" y2="195" stroke="#DDD7CC" strokeWidth="1" />
          <line x1="0" y1="255" x2="245" y2="195" stroke="#D7D0C3" strokeWidth="1" />
          <line x1="245" y1="195" x2="660" y2="210" stroke="#D7D0C3" strokeWidth="1" />

          {/* === 1. WALL FRAME (AN) on Left Wall === */}
          <g>
            <polygon points="32,74 114,54 114,132 32,152" fill="#FFFFFF" stroke="#8FC1E3" strokeWidth="1.8" />
            <polygon points="40,81 106,65 106,125 40,141" fill="#E7F2FA" />
            {/* Minimal mountain sketch inside frame */}
            <polygon points="44,134 68,94 86,118 96,104 103,122 44,138" fill="#8FC1E3" fillOpacity="0.65" />
            <circle cx="88" cy="83" r="6" fill="#FDF4DC" stroke="#E2BF6B" strokeWidth="1" />
          </g>

          {/* === 2. HANGING LAMP (ÜBER — no contact) === */}
          <g>
            <line x1="258" y1="0" x2="258" y2="44" stroke="#646D77" strokeWidth="1.4" />
            <path d="M228 66 Q258 38 288 66 Z" fill="#FDF4DC" stroke="#E2BF6B" strokeWidth="1.4" />
            <ellipse cx="258" cy="66" rx="30" ry="6" fill="#FAE8B4" stroke="#E2BF6B" strokeWidth="1" />
            {/* Dotted air gap indicator showing NO contact */}
            <line x1="258" y1="75" x2="258" y2="128" stroke="#B09EE0" strokeWidth="1.2" strokeDasharray="3,3" />
          </g>

          {/* === 3. STUDY DESK / TABLE (CENTER-LEFT) === */}
          <g>
            {/* Floor shadow */}
            <polygon points="150,248 258,214 374,230 264,268" fill="#DDD6C9" fillOpacity="0.6" />
            {/* Back legs */}
            <rect x="255" y="158" width="7" height="60" fill="#B69B7D" />
            <rect x="352" y="170" width="7" height="60" fill="#B69B7D" />
            {/* Book UNDER the table (UNTER) */}
            <polygon points="222,226 266,214 286,222 242,235" fill="#E8F5EE" stroke="#8CC7A7" strokeWidth="1.2" />
            <polygon points="222,226 242,235 242,243 222,234" fill="#8CC7A7" />
            <polygon points="242,235 286,222 286,230 242,243" fill="#FFFFFF" stroke="#8CC7A7" strokeWidth="0.9" />
            {/* Front legs */}
            <rect x="160" y="176" width="8" height="72" fill="#C9B093" />
            <rect x="258" y="192" width="8" height="72" fill="#C9B093" />
            {/* Tabletop */}
            <polygon points="148,169 258,136 372,152 262,188" fill="#E8D7C1" stroke="#B69B7D" strokeWidth="1.3" />
            <polygon points="148,169 262,188 262,197 148,178" fill="#D4BE9F" stroke="#B69B7D" strokeWidth="1" />
            <polygon points="262,188 372,152 372,161 262,197" fill="#C2A988" stroke="#B69B7D" strokeWidth="1" />

            {/* Red Book / Cup ON TOP of table (AUF — touching surface) */}
            <polygon points="228,158 268,146 290,153 250,166" fill="#FCECEB" stroke="#E89D98" strokeWidth="1.3" />
            <polygon points="228,158 250,166 250,173 228,165" fill="#E89D98" />
            <polygon points="250,166 290,153 290,160 250,173" fill="#FFFFFF" stroke="#E89D98" strokeWidth="1" />
          </g>

          {/* === 4. SMALL STOOL IN FRONT OF TABLE (VOR) === */}
          <g>
            <line x1="158" y1="226" x2="154" y2="254" stroke="#8B2C2B" strokeWidth="2" />
            <line x1="186" y1="230" x2="190" y2="258" stroke="#8B2C2B" strokeWidth="2" />
            <line x1="170" y1="224" x2="170" y2="248" stroke="#E89D98" strokeWidth="1.6" />
            <ellipse cx="172" cy="224" rx="22" ry="9" fill="#FCECEB" stroke="#E89D98" strokeWidth="1.3" />
          </g>

          {/* === 5. POTTED PLANT BEHIND OPEN BOX (HINTER) === */}
          <g>
            {/* Pot partially tucked behind box */}
            <polygon points="444,136 476,136 471,168 449,168" fill="#E8D7C1" stroke="#B69B7D" strokeWidth="1.2" />
            {/* Leaves */}
            <path d="M460,136 C444,116 436,96 448,88 C458,92 462,114 460,136 Z" fill="#8CC7A7" />
            <path d="M460,136 C462,108 474,84 486,88 C490,100 474,122 460,136 Z" fill="#8CC7A7" fillOpacity="0.85" />
            <path d="M458,136 C452,110 458,82 466,76 C472,88 466,114 458,136 Z" fill="#1E563B" fillOpacity="0.55" />
          </g>

          {/* === 6. OPEN STORAGE BOX (IN) === */}
          <g>
            {/* Floor shadow */}
            <polygon points="410,224 466,204 516,216 460,238" fill="#DDD6C9" fillOpacity="0.6" />
            {/* Back inside faces */}
            <polygon points="416,158 466,144 466,200 416,214" fill="#EFEBF9" stroke="#B09EE0" strokeWidth="1.1" />
            <polygon points="466,144 510,156 510,212 466,200" fill="#E4DCF5" stroke="#B09EE0" strokeWidth="1.1" />
            {/* Folder/Item INSIDE the box */}
            <polygon points="444,160 476,152 486,156 486,198 454,206 444,202" fill="#FDF4DC" stroke="#E2BF6B" strokeWidth="1.3" />
            <line x1="454" y1="164" x2="454" y2="206" stroke="#E2BF6B" strokeWidth="1" />
            {/* Front translucent-tinted faces so item inside is unmistakable */}
            <polygon points="416,158 460,170 460,226 416,214" fill="#EFEBF9" fillOpacity="0.72" stroke="#B09EE0" strokeWidth="1.4" />
            <polygon points="460,170 510,156 510,212 460,226" fill="#DDD3F4" fillOpacity="0.72" stroke="#B09EE0" strokeWidth="1.4" />
          </g>

          {/* === 7. COFFEE MUG BESIDE BOX (NEBEN) === */}
          <g>
            <ellipse cx="548" cy="222" rx="14" ry="5" fill="#DDD6C9" />
            <path d="M536,196 L536,218 A12,5 0 0,0 560,218 L560,196 Z" fill="#E7F2FA" stroke="#8FC1E3" strokeWidth="1.3" />
            <ellipse cx="548" cy="196" rx="12" ry="4.5" fill="#FFFFFF" stroke="#8FC1E3" strokeWidth="1.2" />
            <path d="M560,201 C569,201 569,213 560,213" fill="none" stroke="#8FC1E3" strokeWidth="2" />
          </g>

          {/* === 8. BOOKENDS + NOTEBOOK ON WALL SHELF (ZWISCHEN) === */}
          <g>
            {/* Floating minimalist shelf on right wall */}
            <polygon points="484,78 634,84 624,94 474,88" fill="#E8D7C1" stroke="#B69B7D" strokeWidth="1.1" />
            {/* Left Book */}
            <rect x="504" y="44" width="22" height="36" rx="2" fill="#E7F2FA" stroke="#8FC1E3" strokeWidth="1.2" />
            {/* Middle Notebook (ZWISCHEN!) */}
            <rect x="536" y="48" width="22" height="33" rx="2" fill="#FDF4DC" stroke="#E2BF6B" strokeWidth="1.6" />
            <line x1="541" y1="56" x2="553" y2="56" stroke="#7A5108" strokeWidth="1" />
            <line x1="541" y1="62" x2="553" y2="62" stroke="#7A5108" strokeWidth="1" />
            {/* Right Book */}
            <rect x="568" y="44" width="22" height="36" rx="2" fill="#E7F2FA" stroke="#8FC1E3" strokeWidth="1.2" />
          </g>

          {/* ========================================================== */}
          {/* CRISP INTEGRATED LABELS WITH LEADER PINS FOR ALL 9 PREPS   */}
          {/* ========================================================== */}

          {/* 1. AN */}
          <line x1="74" y1="64" x2="74" y2="42" stroke="#1B4F72" strokeWidth="1" />
          <circle cx="74" cy="64" r="2.6" fill="#1B4F72" />
          <rect x="14" y="12" width="122" height="30" rx="4" fill="#E7F2FA" stroke="#8FC1E3" strokeWidth="0.9" />
          <text x="75" y="24" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#1B4F72" fontFamily="Plus Jakarta Sans, sans-serif">
            an <tspan fontWeight="500" fontSize="7.2">(vertikal · Kontakt)</tspan>
          </text>
          <text x="75" y="36" textAnchor="middle" fontSize="7.1" fill="#434B54" fontFamily="DM Sans, sans-serif">
            an der Wand / an die Wand
          </text>

          {/* 2. ÜBER */}
          <line x1="286" y1="52" x2="310" y2="34" stroke="#4B397A" strokeWidth="1" />
          <circle cx="286" cy="52" r="2.6" fill="#4B397A" />
          <rect x="308" y="12" width="132" height="30" rx="4" fill="#EFEBF9" stroke="#B09EE0" strokeWidth="0.9" />
          <text x="374" y="24" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#4B397A" fontFamily="Plus Jakarta Sans, sans-serif">
            über <tspan fontWeight="500" fontSize="7.2">(kein Kontakt)</tspan>
          </text>
          <text x="374" y="36" textAnchor="middle" fontSize="7.1" fill="#434B54" fontFamily="DM Sans, sans-serif">
            über dem Tisch (Lampe)
          </text>

          {/* 3. ZWISCHEN */}
          <line x1="547" y1="48" x2="547" y2="38" stroke="#7A5108" strokeWidth="1" />
          <circle cx="547" cy="48" r="2.6" fill="#7A5108" />
          <rect x="468" y="8" width="180" height="30" rx="4" fill="#FDF4DC" stroke="#E2BF6B" strokeWidth="0.9" />
          <text x="558" y="20" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#7A5108" fontFamily="Plus Jakarta Sans, sans-serif">
            zwischen <tspan fontWeight="500" fontSize="7.2">(in der Mitte von 2)</tspan>
          </text>
          <text x="558" y="32" textAnchor="middle" fontSize="7.1" fill="#434B54" fontFamily="DM Sans, sans-serif">
            zwischen den Büchern
          </text>

          {/* 4. AUF */}
          <line x1="274" y1="152" x2="306" y2="120" stroke="#8B2C2B" strokeWidth="1" />
          <circle cx="274" cy="152" r="2.6" fill="#8B2C2B" />
          <rect x="282" y="92" width="134" height="29" rx="4" fill="#FCECEB" stroke="#E89D98" strokeWidth="0.9" />
          <text x="349" y="104" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#8B2C2B" fontFamily="Plus Jakarta Sans, sans-serif">
            auf <tspan fontWeight="500" fontSize="7.2">(horizontal · Kontakt)</tspan>
          </text>
          <text x="349" y="115" textAnchor="middle" fontSize="7.1" fill="#434B54" fontFamily="DM Sans, sans-serif">
            auf dem / auf den Tisch
          </text>

          {/* 5. HINTER */}
          <line x1="482" y1="102" x2="518" y2="112" stroke="#1E563B" strokeWidth="1" />
          <circle cx="482" cy="102" r="2.6" fill="#1E563B" />
          <rect x="518" y="98" width="130" height="29" rx="4" fill="#E8F5EE" stroke="#8CC7A7" strokeWidth="0.9" />
          <text x="583" y="110" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#1E563B" fontFamily="Plus Jakarta Sans, sans-serif">
            hinter <tspan fontWeight="500" fontSize="7.2">(dahinter)</tspan>
          </text>
          <text x="583" y="121" textAnchor="middle" fontSize="7.1" fill="#434B54" fontFamily="DM Sans, sans-serif">
            hinter der Box (Pflanze)
          </text>

          {/* 6. IN */}
          <line x1="464" y1="184" x2="394" y2="206" stroke="#4B397A" strokeWidth="1" />
          <circle cx="464" cy="184" r="2.6" fill="#4B397A" />
          <rect x="330" y="206" width="114" height="29" rx="4" fill="#EFEBF9" stroke="#B09EE0" strokeWidth="0.9" />
          <text x="387" y="218" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#4B397A" fontFamily="Plus Jakarta Sans, sans-serif">
            in <tspan fontWeight="500" fontSize="7.2">(drinnen)</tspan>
          </text>
          <text x="387" y="229" textAnchor="middle" fontSize="7.1" fill="#434B54" fontFamily="DM Sans, sans-serif">
            in der Box / in die Box
          </text>

          {/* 7. NEBEN */}
          <line x1="560" y1="194" x2="578" y2="176" stroke="#1B4F72" strokeWidth="1" />
          <circle cx="560" cy="194" r="2.6" fill="#1B4F72" />
          <rect x="526" y="146" width="122" height="29" rx="4" fill="#E7F2FA" stroke="#8FC1E3" strokeWidth="0.9" />
          <text x="587" y="158" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#1B4F72" fontFamily="Plus Jakarta Sans, sans-serif">
            neben <tspan fontWeight="500" fontSize="7.2">(daneben)</tspan>
          </text>
          <text x="587" y="169" textAnchor="middle" fontSize="7.1" fill="#434B54" fontFamily="DM Sans, sans-serif">
            neben der Box (Tasse)
          </text>

          {/* 8. VOR */}
          <line x1="150" y1="224" x2="124" y2="210" stroke="#8B2C2B" strokeWidth="1" />
          <circle cx="150" cy="224" r="2.6" fill="#8B2C2B" />
          <rect x="14" y="194" width="114" height="29" rx="4" fill="#FCECEB" stroke="#E89D98" strokeWidth="0.9" />
          <text x="71" y="206" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#8B2C2B" fontFamily="Plus Jakarta Sans, sans-serif">
            vor <tspan fontWeight="500" fontSize="7.2">(davor)</tspan>
          </text>
          <text x="71" y="217" textAnchor="middle" fontSize="7.1" fill="#434B54" fontFamily="DM Sans, sans-serif">
            vor dem Tisch (Hocker)
          </text>

          {/* 9. UNTER */}
          <line x1="252" y1="234" x2="252" y2="250" stroke="#1E563B" strokeWidth="1" />
          <circle cx="252" cy="234" r="2.6" fill="#1E563B" />
          <rect x="190" y="248" width="132" height="28" rx="4" fill="#E8F5EE" stroke="#8CC7A7" strokeWidth="0.9" />
          <text x="256" y="260" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#1E563B" fontFamily="Plus Jakarta Sans, sans-serif">
            unter <tspan fontWeight="500" fontSize="7.2">(darunter)</tspan>
          </text>
          <text x="256" y="271" textAnchor="middle" fontSize="7.1" fill="#434B54" fontFamily="DM Sans, sans-serif">
            unter dem Tisch (Buch)
          </text>

          {/* Legend Chip in bottom-right corner of room */}
          <g>
            <rect x="472" y="245" width="176" height="29" rx="4" fill="#FAF8F4" stroke="#DDD7CC" strokeWidth="0.8" />
            <text x="560" y="257" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="#1F2429" fontFamily="Plus Jakarta Sans, sans-serif">
              <tspan fill="#8B2C2B">➔ Wohin? (Akk)</tspan> · <tspan fill="#1B4F72">● Wo? (Dat)</tspan>
            </text>
            <text x="560" y="268" textAnchor="middle" fontSize="6.7" fill="#646D77" fontFamily="DM Sans, sans-serif">
              Bewegung vs. fester Ort im Raum
            </text>
          </g>
        </svg>

        {/* 4 Positional Verb Pairs Strip */}
        <div className="mt-[6px] grid grid-cols-4 gap-[6px] text-[7pt] leading-[1.28]">
          {[
            {
              action: 'stellen',
              state: 'stehen',
              axis: 'vertikal ↕',
              ex: 'auf den / auf dem Tisch',
            },
            {
              action: 'legen',
              state: 'liegen',
              axis: 'horizontal ↔',
              ex: 'auf den / auf dem Boden',
            },
            {
              action: 'setzen',
              state: 'sitzen',
              axis: 'sitzend ⤓',
              ex: 'auf den / auf dem Stuhl',
            },
            {
              action: 'hängen',
              state: 'hängen',
              axis: 'hängend ⤒',
              ex: 'an die / an der Wand',
            },
          ].map((pair) => (
            <div
              key={pair.action}
              className="rounded-[5px] px-[7px] py-[5px]"
              style={{ backgroundColor: 'var(--paper-mist)' }}
            >
              <div className="flex items-center justify-between mb-[2px]">
                <span className="font-display font-bold text-[7.5pt]" style={{ color: 'var(--ink)' }}>
                  <span style={{ color: 'var(--rose-ink)' }}>{pair.action}</span>
                  <span className="mx-[2px] font-normal" style={{ color: 'var(--ink-muted)' }}>/</span>
                  <span style={{ color: 'var(--sky-ink)' }}>{pair.state}</span>
                </span>
                <span className="text-[6.2pt] font-mono-tab" style={{ color: 'var(--ink-muted)' }}>
                  {pair.axis}
                </span>
              </div>
              <div className="text-[6.6pt]" style={{ color: 'var(--ink-secondary)' }}>
                <strong style={{ color: 'var(--rose-ink)' }}>Akk</strong> (regelm.) ·{' '}
                <strong style={{ color: 'var(--sky-ink)' }}>Dat</strong> (unreg.)
              </div>
              <div className="text-[6.5pt] italic mt-[1px]" style={{ color: 'var(--ink-muted)' }}>
                {pair.ex}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ZONE C: Temporal Prepositions Timeline SVG */}
      <section aria-label="Temporale Präpositionen Zeitstrahl">
        <SectionHeader
          index="2.3"
          title="Temporale Präpositionen — Zeitstrahl & Kalender"
          note="vor · seit · im · am · um"
        />

        <svg
          viewBox="0 0 660 118"
          className="w-full h-auto block"
          role="img"
          aria-label="Zeitstrahl für temporale Präpositionen vor, seit, im, am und um"
        >
          {/* Left Half: Continuous Timeline (vor & seit -> JETZT) */}
          <rect x="0" y="2" width="318" height="114" rx="6" fill="#FFFFFF" stroke="#EAE4DA" strokeWidth="0.9" />
          <text x="12" y="17" fontSize="8" fontWeight="700" fill="#1F2429" fontFamily="Plus Jakarta Sans, sans-serif">
            Vergangenheit ➔ Gegenwart (beide + Dativ)
          </text>

          {/* Horizontal Axis */}
          <line x1="22" y1="62" x2="294" y2="62" stroke="#C8C0B2" strokeWidth="1.5" />
          <polygon points="294,58 302,62 294,66" fill="#646D77" />

          {/* VOR (Completed Point in Past) */}
          <circle cx="62" cy="62" r="5" fill="#FDF4DC" stroke="#7A5108" strokeWidth="1.6" />
          <rect x="16" y="25" width="94" height="27" rx="4" fill="#FDF4DC" />
          <text x="63" y="36" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#7A5108" fontFamily="Plus Jakarta Sans, sans-serif">
            vor + Dativ
          </text>
          <text x="63" y="47" textAnchor="middle" fontSize="6.9" fill="#7A5108" fontFamily="DM Sans, sans-serif">
            abgeschlossen (ago)
          </text>
          <text x="63" y="79" textAnchor="middle" fontSize="7.2" fill="#434B54" fontFamily="DM Sans, sans-serif">
            vor 2 Jahren · vor einer Woche
          </text>
          <text x="63" y="90" textAnchor="middle" fontSize="6.7" fill="#646D77" fontFamily="DM Sans, sans-serif">
            (Perfekt / Präteritum)
          </text>

          {/* SEIT (Ongoing Span right up to JETZT) */}
          <rect x="136" y="57" width="132" height="10" rx="5" fill="#E7F2FA" stroke="#8FC1E3" strokeWidth="1" />
          <circle cx="136" cy="62" r="3.5" fill="#1B4F72" />
          <circle cx="268" cy="62" r="5" fill="#1B4F72" />
          <text x="268" y="47" textAnchor="middle" fontSize="7" fontWeight="800" fill="#1B4F72" fontFamily="Plus Jakarta Sans, sans-serif">
            JETZT
          </text>

          <rect x="140" y="25" width="102" height="27" rx="4" fill="#E7F2FA" />
          <text x="191" y="36" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#1B4F72" fontFamily="Plus Jakarta Sans, sans-serif">
            seit + Dativ
          </text>
          <text x="191" y="47" textAnchor="middle" fontSize="6.9" fill="#1B4F72" fontFamily="DM Sans, sans-serif">
            dauert noch an (Präsens!)
          </text>
          <text x="206" y="79" textAnchor="middle" fontSize="7.2" fill="#434B54" fontFamily="DM Sans, sans-serif">
            seit 2023 · seit 3 Monaten
          </text>
          <text x="206" y="90" textAnchor="middle" fontSize="6.7" fill="#1B4F72" fontFamily="DM Sans, sans-serif">
            Ich lerne seit 1 Jahr Deutsch.
          </text>

          {/* Right Half: Zoom Hierarchy (im -> am -> um) */}
          {/* IM */}
          <rect x="328" y="2" width="106" height="114" rx="6" fill="#E8F5EE" />
          <text x="381" y="20" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1E563B" fontFamily="Plus Jakarta Sans, sans-serif">
            im
          </text>
          <text x="381" y="32" textAnchor="middle" fontSize="6.9" fontWeight="700" fill="#1E563B" fontFamily="DM Sans, sans-serif">
            GROSS · Zeiträume
          </text>
          <line x1="340" y1="39" x2="422" y2="39" stroke="#8CC7A7" strokeWidth="0.8" />
          <text x="381" y="53" textAnchor="middle" fontSize="7.4" fontWeight="600" fill="#1F2429" fontFamily="DM Sans, sans-serif">
            Monate · Jahreszeiten
          </text>
          <text x="381" y="65" textAnchor="middle" fontSize="7.4" fontWeight="600" fill="#1F2429" fontFamily="DM Sans, sans-serif">
            Jahre (im Jahr …)
          </text>
          <rect x="336" y="74" width="90" height="34" rx="4" fill="#FFFFFF" />
          <text x="381" y="87" textAnchor="middle" fontSize="7.2" fill="#1E563B" fontFamily="DM Sans, sans-serif">
            im Mai · im Sommer
          </text>
          <text x="381" y="99" textAnchor="middle" fontSize="7.2" fill="#1E563B" fontFamily="DM Sans, sans-serif">
            im Winter · im Jahr 2026
          </text>

          {/* AM */}
          <rect x="441" y="2" width="108" height="114" rx="6" fill="#EFEBF9" />
          <text x="495" y="20" textAnchor="middle" fontSize="11" fontWeight="800" fill="#4B397A" fontFamily="Plus Jakarta Sans, sans-serif">
            am
          </text>
          <text x="495" y="32" textAnchor="middle" fontSize="6.9" fontWeight="700" fill="#4B397A" fontFamily="DM Sans, sans-serif">
            MITTEL · Tage &amp; Daten
          </text>
          <line x1="453" y1="39" x2="537" y2="39" stroke="#B09EE0" strokeWidth="0.8" />
          <text x="495" y="53" textAnchor="middle" fontSize="7.4" fontWeight="600" fill="#1F2429" fontFamily="DM Sans, sans-serif">
            Wochentage · Daten
          </text>
          <text x="495" y="65" textAnchor="middle" fontSize="7.4" fontWeight="600" fill="#1F2429" fontFamily="DM Sans, sans-serif">
            Tageszeiten*
          </text>
          <rect x="449" y="74" width="92" height="34" rx="4" fill="#FFFFFF" />
          <text x="495" y="87" textAnchor="middle" fontSize="7.2" fill="#4B397A" fontFamily="DM Sans, sans-serif">
            am Montag · am 3. Mai
          </text>
          <text x="495" y="99" textAnchor="middle" fontSize="6.8" fill="#646D77" fontFamily="DM Sans, sans-serif">
            *Ausn.: <tspan fontWeight="700" fill="#4B397A">in der Nacht</tspan>
          </text>

          {/* UM */}
          <rect x="556" y="2" width="104" height="114" rx="6" fill="#FCECEB" />
          {/* Tiny Vector Clock */}
          <circle cx="608" cy="18" r="8" fill="#FFFFFF" stroke="#E89D98" strokeWidth="1.2" />
          <line x1="608" y1="18" x2="608" y2="13" stroke="#8B2C2B" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="608" y1="18" x2="612" y2="20" stroke="#8B2C2B" strokeWidth="1.2" strokeLinecap="round" />
          <text x="608" y="38" textAnchor="middle" fontSize="11" fontWeight="800" fill="#8B2C2B" fontFamily="Plus Jakarta Sans, sans-serif">
            um
          </text>
          <line x1="568" y1="44" x2="648" y2="44" stroke="#E89D98" strokeWidth="0.8" />
          <text x="608" y="58" textAnchor="middle" fontSize="7.4" fontWeight="600" fill="#1F2429" fontFamily="DM Sans, sans-serif">
            Genaue Uhrzeit
          </text>
          <text x="608" y="69" textAnchor="middle" fontSize="6.9" fill="#646D77" fontFamily="DM Sans, sans-serif">
            (exakter Zeitpunkt)
          </text>
          <rect x="564" y="76" width="88" height="32" rx="4" fill="#FFFFFF" />
          <text x="608" y="89" textAnchor="middle" fontSize="7.2" fill="#8B2C2B" fontFamily="DM Sans, sans-serif">
            um 8:30 Uhr
          </text>
          <text x="608" y="100" textAnchor="middle" fontSize="7.2" fill="#8B2C2B" fontFamily="DM Sans, sans-serif">
            um Mitternacht
          </text>
        </svg>
      </section>

      {/* ZONE D: Top 10 Contractions Ribbon */}
      <section aria-label="Top 10 Verschmelzungen">
        <SectionHeader
          index="2.4"
          title="Top 10 Verschmelzungen (Präposition + Artikel)"
          note="Blau = Dativ · Rosé = Akkusativ"
        />

        <div className="grid grid-cols-10 gap-[4px]">
          {CONTRACTIONS.map((item) => {
            const isDat = item.caseType === 'dat';
            return (
              <div
                key={item.short}
                className="rounded-[4px] py-[4px] px-[2px] text-center"
                style={{
                  backgroundColor: isDat ? 'var(--sky-bg)' : 'var(--rose-bg)',
                }}
              >
                <div
                  className="font-display font-extrabold text-[8.6pt] leading-tight"
                  style={{ color: isDat ? 'var(--sky-ink)' : 'var(--rose-ink)' }}
                >
                  {item.short}
                </div>
                <div
                  className="font-mono-tab text-[6.2pt] leading-tight mt-[1px]"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {item.full}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </A4Sheet>
  );
}
