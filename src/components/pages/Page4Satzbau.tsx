import React from 'react';
import { A4Sheet, SectionHeader } from '../A4Sheet';

interface PageProps {
  showGuides: boolean;
}

export function Page4Satzbau({ showGuides }: PageProps) {
  return (
    <A4Sheet
      id="page-4"
      pageNumber={4}
      title="Satzbau, Satzklammer & Konnektoren"
      subtitle="Word Order, Verb Frame, Questions & Connectors"
      duplexLabel="Bogen 2 · Rückseite"
      showGuides={showGuides}
    >
      {/* ZONE A: Golden V2 Rule (Visual Sentence Track SVG) */}
      <section aria-label="Goldene V2-Regel">
        <SectionHeader
          index="4.1"
          title="Die Goldene V2-Regel (Hauptsatz)"
          note="Das konjugierte Verb steht immer auf Position 2 — Subjekt direkt daneben"
        />

        <svg
          viewBox="0 0 660 116"
          className="w-full h-auto block"
          role="img"
          aria-label="Satzbau-Gleise für Normalstellung und Inversion mit fixiertem Verb auf Position 2"
        >
          {/* Full-Height Locked Position 2 Vertical Rail */}
          <rect x="218" y="2" width="108" height="112" rx="6" fill="#FCECEB" stroke="#E89D98" strokeWidth="1.2" />
          <text x="272" y="16" textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#8B2C2B" fontFamily="IBM Plex Mono, monospace">
            POSITION 2 · FIX!
          </text>

          {/* Column Headers */}
          <text x="150" y="16" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="#646D77" fontFamily="IBM Plex Mono, monospace">
            POSITION 1 (Vorfeld)
          </text>
          <text x="400" y="16" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="#646D77" fontFamily="IBM Plex Mono, monospace">
            POSITION 3
          </text>
          <text x="564" y="16" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="#646D77" fontFamily="IBM Plex Mono, monospace">
            REST / ENDE
          </text>

          {/* Track 1: Normal Order */}
          <text x="6" y="42" fontSize="7.6" fontWeight="700" fill="#1F2429" fontFamily="Plus Jakarta Sans, sans-serif">
            Normalstellung
          </text>
          <text x="6" y="53" fontSize="6.7" fill="#646D77" fontFamily="DM Sans, sans-serif">
            Subjekt auf Pos 1
          </text>

          <rect x="92" y="26" width="118" height="34" rx="5" fill="#E7F2FA" />
          <text x="151" y="40" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#1B4F72" fontFamily="DM Sans, sans-serif">
            Ich
          </text>
          <text x="151" y="52" textAnchor="middle" fontSize="6.6" fill="#1B4F72" fontFamily="DM Sans, sans-serif">
            Subjekt
          </text>

          <rect x="226" y="26" width="92" height="34" rx="5" fill="#FFFFFF" stroke="#E89D98" strokeWidth="1" />
          <text x="272" y="40" textAnchor="middle" fontSize="9.6" fontWeight="800" fill="#8B2C2B" fontFamily="Plus Jakarta Sans, sans-serif">
            fahre
          </text>
          <text x="272" y="52" textAnchor="middle" fontSize="6.6" fill="#8B2C2B" fontFamily="DM Sans, sans-serif">
            Verb (konj.)
          </text>

          <rect x="334" y="26" width="132" height="34" rx="5" fill="#FDF4DC" />
          <text x="400" y="40" textAnchor="middle" fontSize="9" fontWeight="700" fill="#7A5108" fontFamily="DM Sans, sans-serif">
            morgen
          </text>
          <text x="400" y="52" textAnchor="middle" fontSize="6.6" fill="#7A5108" fontFamily="DM Sans, sans-serif">
            Zeit (Temporal)
          </text>

          <rect x="474" y="26" width="182" height="34" rx="5" fill="#F3EFE7" />
          <text x="565" y="40" textAnchor="middle" fontSize="9" fontWeight="600" fill="#1F2429" fontFamily="DM Sans, sans-serif">
            nach Berlin.
          </text>
          <text x="565" y="52" textAnchor="middle" fontSize="6.6" fill="#646D77" fontFamily="DM Sans, sans-serif">
            Ort (Lokal)
          </text>

          {/* Track 2: Inversion */}
          <text x="6" y="84" fontSize="7.6" fontWeight="700" fill="#1F2429" fontFamily="Plus Jakarta Sans, sans-serif">
            Inversion
          </text>
          <text x="6" y="95" fontSize="6.7" fill="#646D77" fontFamily="DM Sans, sans-serif">
            Zeit / Ort auf Pos 1
          </text>

          <rect x="92" y="68" width="118" height="34" rx="5" fill="#FDF4DC" />
          <text x="151" y="82" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#7A5108" fontFamily="DM Sans, sans-serif">
            Morgen
          </text>
          <text x="151" y="94" textAnchor="middle" fontSize="6.6" fill="#7A5108" fontFamily="DM Sans, sans-serif">
            Zeit (1 Einheit!)
          </text>

          <rect x="226" y="68" width="92" height="34" rx="5" fill="#FFFFFF" stroke="#E89D98" strokeWidth="1" />
          <text x="272" y="82" textAnchor="middle" fontSize="9.6" fontWeight="800" fill="#8B2C2B" fontFamily="Plus Jakarta Sans, sans-serif">
            fahre
          </text>
          <text x="272" y="94" textAnchor="middle" fontSize="6.6" fill="#8B2C2B" fontFamily="DM Sans, sans-serif">
            Verb bleibt Pos 2!
          </text>

          <rect x="334" y="68" width="132" height="34" rx="5" fill="#E7F2FA" />
          <text x="400" y="82" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#1B4F72" fontFamily="DM Sans, sans-serif">
            ich
          </text>
          <text x="400" y="94" textAnchor="middle" fontSize="6.6" fill="#1B4F72" fontFamily="DM Sans, sans-serif">
            Subjekt rückt auf Pos 3
          </text>

          <rect x="474" y="68" width="182" height="34" rx="5" fill="#F3EFE7" />
          <text x="565" y="82" textAnchor="middle" fontSize="9" fontWeight="600" fill="#1F2429" fontFamily="DM Sans, sans-serif">
            nach Berlin.
          </text>
          <text x="565" y="94" textAnchor="middle" fontSize="6.6" fill="#646D77" fontFamily="DM Sans, sans-serif">
            Ort (Lokal)
          </text>
        </svg>
        <div
          className="mt-[4px] px-[8px] py-[3.5px] rounded-[4px] text-[6.9pt]"
          style={{ backgroundColor: 'var(--paper-mist)', color: 'var(--ink-secondary)' }}
        >
          <strong style={{ color: 'var(--ink)' }}>Vorfeld-Regel:</strong> Position 1 fasst genau <strong>eine logische Einheit</strong> — z. B. ein Wort (<em>Morgen</em>), eine Zeitphrase (<em>Am nächsten Montag</em>) oder einen ganzen Nebensatz. Das Verb bleibt eisern auf <strong>Pos 2</strong>.
        </div>
      </section>

      {/* ZONE B: Die deutsche Satzklammer (3 Verb-Frame Arches SVG) */}
      <section aria-label="Die deutsche Satzklammer">
        <SectionHeader
          index="4.2"
          title="Die deutsche Satzklammer (Verb-Rahmen)"
          note="Das Verb umklammert den Satz: Pos 2 (konjugiert) ⟷ Satzende (2. Verbteil)"
        />

        <svg
          viewBox="0 0 660 144"
          className="w-full h-auto block"
          role="img"
          aria-label="Satzklammer-Bögen für Modalverb, Perfekt und trennbares Verb"
        >
          {/* Arch 1: Modalverb */}
          <g transform="translate(0, 2)">
            <rect x="0" y="13" width="96" height="28" rx="4" fill="#FCECEB" />
            <text x="48" y="25" textAnchor="middle" fontSize="7.6" fontWeight="800" fill="#8B2C2B" fontFamily="Plus Jakarta Sans, sans-serif">
              MODALVERB
            </text>
            <text x="48" y="35.5" textAnchor="middle" fontSize="6.5" fill="#8B2C2B" fontFamily="DM Sans, sans-serif">
              Modal + Infinitiv
            </text>

            {/* Arch path spanning Pos 2 to End */}
            <path d="M188 14 C188 1, 594 1, 594 14" fill="none" stroke="#8B2C2B" strokeWidth="1.4" />
            <circle cx="188" cy="14" r="2.6" fill="#8B2C2B" />
            <circle cx="594" cy="14" r="2.6" fill="#8B2C2B" />
            <rect x="330" y="0" width="122" height="13" rx="3" fill="#FAF8F4" />
            <text x="391" y="9" textAnchor="middle" fontSize="6.6" fontWeight="700" fill="#8B2C2B" fontFamily="IBM Plex Mono, monospace">
              SATZKLAMMER (Pos 2 ⟷ Ende)
            </text>

            <rect x="104" y="15" width="44" height="24" rx="4" fill="#F3EFE7" />
            <text x="126" y="30" textAnchor="middle" fontSize="8.4" fill="#1F2429" fontFamily="DM Sans, sans-serif">Ich</text>

            <rect x="154" y="15" width="68" height="24" rx="4" fill="#FCECEB" stroke="#E89D98" strokeWidth="1" />
            <text x="188" y="30" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#8B2C2B" fontFamily="Plus Jakarta Sans, sans-serif">kann</text>

            <rect x="228" y="15" width="300" height="24" rx="4" fill="#FFFFFF" stroke="#EAE4DA" strokeWidth="0.9" />
            <text x="378" y="30" textAnchor="middle" fontSize="8.3" fill="#434B54" fontFamily="DM Sans, sans-serif">
              heute Abend leider nicht mit euch ins Kino
            </text>

            <rect x="534" y="15" width="122" height="24" rx="4" fill="#FCECEB" stroke="#E89D98" strokeWidth="1" />
            <text x="595" y="30" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#8B2C2B" fontFamily="Plus Jakarta Sans, sans-serif">kommen.</text>
          </g>

          {/* Arch 2: Perfekt */}
          <g transform="translate(0, 50)">
            <rect x="0" y="13" width="96" height="28" rx="4" fill="#E7F2FA" />
            <text x="48" y="25" textAnchor="middle" fontSize="7.6" fontWeight="800" fill="#1B4F72" fontFamily="Plus Jakarta Sans, sans-serif">
              PERFEKT
            </text>
            <text x="48" y="35.5" textAnchor="middle" fontSize="6.5" fill="#1B4F72" fontFamily="DM Sans, sans-serif">
              haben/sein + Part. II
            </text>

            <path d="M188 14 C188 1, 594 1, 594 14" fill="none" stroke="#1B4F72" strokeWidth="1.4" />
            <circle cx="188" cy="14" r="2.6" fill="#1B4F72" />
            <circle cx="594" cy="14" r="2.6" fill="#1B4F72" />

            <rect x="104" y="15" width="44" height="24" rx="4" fill="#F3EFE7" />
            <text x="126" y="30" textAnchor="middle" fontSize="8.4" fill="#1F2429" fontFamily="DM Sans, sans-serif">Er</text>

            <rect x="154" y="15" width="68" height="24" rx="4" fill="#E7F2FA" stroke="#8FC1E3" strokeWidth="1" />
            <text x="188" y="30" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#1B4F72" fontFamily="Plus Jakarta Sans, sans-serif">hat</text>

            <rect x="228" y="15" width="300" height="24" rx="4" fill="#FFFFFF" stroke="#EAE4DA" strokeWidth="0.9" />
            <text x="378" y="30" textAnchor="middle" fontSize="8.3" fill="#434B54" fontFamily="DM Sans, sans-serif">
              gestern in der Stadt ein spannendes Buch
            </text>

            <rect x="534" y="15" width="122" height="24" rx="4" fill="#E7F2FA" stroke="#8FC1E3" strokeWidth="1" />
            <text x="595" y="30" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#1B4F72" fontFamily="Plus Jakarta Sans, sans-serif">gekauft.</text>
          </g>

          {/* Arch 3: Trennbares Verb */}
          <g transform="translate(0, 98)">
            <rect x="0" y="13" width="96" height="28" rx="4" fill="#EFEBF9" />
            <text x="48" y="25" textAnchor="middle" fontSize="7.6" fontWeight="800" fill="#4B397A" fontFamily="Plus Jakarta Sans, sans-serif">
              TRENNBAR
            </text>
            <text x="48" y="35.5" textAnchor="middle" fontSize="6.5" fill="#4B397A" fontFamily="DM Sans, sans-serif">
              Stamm + Präfix
            </text>

            <path d="M188 14 C188 1, 594 1, 594 14" fill="none" stroke="#4B397A" strokeWidth="1.4" />
            <circle cx="188" cy="14" r="2.6" fill="#4B397A" />
            <circle cx="594" cy="14" r="2.6" fill="#4B397A" />

            <rect x="104" y="15" width="44" height="24" rx="4" fill="#F3EFE7" />
            <text x="126" y="30" textAnchor="middle" fontSize="8.4" fill="#1F2429" fontFamily="DM Sans, sans-serif">Wir</text>

            <rect x="154" y="15" width="68" height="24" rx="4" fill="#EFEBF9" stroke="#B09EE0" strokeWidth="1" />
            <text x="188" y="30" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#4B397A" fontFamily="Plus Jakarta Sans, sans-serif">kaufen</text>

            <rect x="228" y="15" width="300" height="24" rx="4" fill="#FFFFFF" stroke="#EAE4DA" strokeWidth="0.9" />
            <text x="378" y="30" textAnchor="middle" fontSize="8.3" fill="#434B54" fontFamily="DM Sans, sans-serif">
              am Samstagmorgen zusammen im Supermarkt
            </text>

            <rect x="534" y="15" width="122" height="24" rx="4" fill="#EFEBF9" stroke="#B09EE0" strokeWidth="1" />
            <text x="595" y="30" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#4B397A" fontFamily="Plus Jakarta Sans, sans-serif">ein.</text>
          </g>
        </svg>
      </section>

      {/* ZONE C: Fragesätze + DOCH */}
      <section aria-label="Fragesätze und DOCH">
        <SectionHeader
          index="4.3"
          title="Fragesätze & die DOCH-Regel"
          note="W-Frage (Verb Pos 2) · Ja/Nein-Frage (Verb Pos 1) · Widerspruch = doch!"
        />

        <svg
          viewBox="0 0 660 104"
          className="w-full h-auto block"
          role="img"
          aria-label="Vergleich von W-Fragen, Ja/Nein-Fragen und der Doch-Regel bei verneinten Fragen"
        >
          {/* Left: W-Frage & Ja/Nein-Frage */}
          <rect x="0" y="2" width="396" height="100" rx="6" fill="#FFFFFF" stroke="#EAE4DA" strokeWidth="0.9" />

          {/* W-Frage Row */}
          <text x="12" y="19" fontSize="8" fontWeight="800" fill="#1B4F72" fontFamily="Plus Jakarta Sans, sans-serif">
            W-Frage (Verb auf Pos 2)
          </text>
          <text x="164" y="19" fontSize="7" fill="#646D77" fontFamily="DM Sans, sans-serif">
            Wer · Was · Wann · Wo · Wohin · Woher · Warum · Wie?
          </text>

          <rect x="12" y="25" width="76" height="22" rx="4" fill="#E7F2FA" />
          <text x="50" y="39" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#1B4F72" fontFamily="DM Sans, sans-serif">
            [1] Wann
          </text>
          <rect x="94" y="25" width="84" height="22" rx="4" fill="#FCECEB" stroke="#E89D98" strokeWidth="0.9" />
          <text x="136" y="39" textAnchor="middle" fontSize="8.4" fontWeight="800" fill="#8B2C2B" fontFamily="Plus Jakarta Sans, sans-serif">
            [2] fährst
          </text>
          <rect x="184" y="25" width="60" height="22" rx="4" fill="#F3EFE7" />
          <text x="214" y="39" textAnchor="middle" fontSize="8.2" fill="#1F2429" fontFamily="DM Sans, sans-serif">
            [3] du
          </text>
          <rect x="250" y="25" width="134" height="22" rx="4" fill="#F3EFE7" />
          <text x="317" y="39" textAnchor="middle" fontSize="8.2" fill="#1F2429" fontFamily="DM Sans, sans-serif">
            nach Hause?
          </text>

          <line x1="12" y1="54" x2="384" y2="54" stroke="#EAE4DA" strokeWidth="0.8" />

          {/* Ja/Nein-Frage Row */}
          <text x="12" y="69" fontSize="8" fontWeight="800" fill="#1E563B" fontFamily="Plus Jakarta Sans, sans-serif">
            Ja / Nein-Frage (Verb auf Pos 1!)
          </text>
          <text x="192" y="69" fontSize="7" fill="#646D77" fontFamily="DM Sans, sans-serif">
            Entscheidungsfrage ohne W-Wort
          </text>

          <rect x="12" y="74" width="96" height="22" rx="4" fill="#FCECEB" stroke="#E89D98" strokeWidth="0.9" />
          <text x="60" y="88" textAnchor="middle" fontSize="8.4" fontWeight="800" fill="#8B2C2B" fontFamily="Plus Jakarta Sans, sans-serif">
            [1] Kommst
          </text>
          <rect x="114" y="74" width="64" height="22" rx="4" fill="#E8F5EE" />
          <text x="146" y="88" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#1E563B" fontFamily="DM Sans, sans-serif">
            [2] du
          </text>
          <rect x="184" y="74" width="200" height="22" rx="4" fill="#F3EFE7" />
          <text x="284" y="88" textAnchor="middle" fontSize="8.2" fill="#1F2429" fontFamily="DM Sans, sans-serif">
            heute Abend mit ins Café?
          </text>

          {/* Right: DOCH Rule for Negated Questions */}
          <rect x="406" y="2" width="254" height="100" rx="6" fill="#FDF4DC" />
          <text x="533" y="17" textAnchor="middle" fontSize="8.4" fontWeight="800" fill="#7A5108" fontFamily="Plus Jakarta Sans, sans-serif">
            Falle: Verneinte Frage ➔ DOCH!
          </text>
          <rect x="418" y="23" width="230" height="20" rx="4" fill="#FFFFFF" />
          <text x="533" y="36" textAnchor="middle" fontSize="8" fontStyle="italic" fill="#1F2429" fontFamily="DM Sans, sans-serif">
            „Hast du <tspan fontWeight="700" fill="#8B2C2B">keine</tspan> Zeit?“ / „Kommst du <tspan fontWeight="700" fill="#8B2C2B">nicht</tspan>?“
          </text>

          {/* Fork to DOCH vs NEIN */}
          <rect x="418" y="49" width="112" height="46" rx="4" fill="#E8F5EE" stroke="#8CC7A7" strokeWidth="0.9" />
          <text x="474" y="63" textAnchor="middle" fontSize="9.4" fontWeight="800" fill="#1E563B" fontFamily="Plus Jakarta Sans, sans-serif">
            DOCH!
          </text>
          <text x="474" y="75" textAnchor="middle" fontSize="6.9" fontWeight="600" fill="#1E563B" fontFamily="DM Sans, sans-serif">
            Widerspruch (+ positiv)
          </text>
          <text x="474" y="87" textAnchor="middle" fontSize="6.8" fill="#434B54" fontFamily="DM Sans, sans-serif">
            „Doch, ich habe Zeit!“
          </text>

          <rect x="536" y="49" width="112" height="46" rx="4" fill="#FCECEB" stroke="#E89D98" strokeWidth="0.9" />
          <text x="592" y="63" textAnchor="middle" fontSize="9.4" fontWeight="800" fill="#8B2C2B" fontFamily="Plus Jakarta Sans, sans-serif">
            NEIN.
          </text>
          <text x="592" y="75" textAnchor="middle" fontSize="6.9" fontWeight="600" fill="#8B2C2B" fontFamily="DM Sans, sans-serif">
            Zustimmung (− negativ)
          </text>
          <text x="592" y="87" textAnchor="middle" fontSize="6.8" fill="#434B54" fontFamily="DM Sans, sans-serif">
            „Nein, ich habe keine.“
          </text>
        </svg>
      </section>

      {/* ZONE D: TE-KA-MO-LO Order Ribbon SVG */}
      <section aria-label="TE-KA-MO-LO Reihenfolge">
        <SectionHeader
          index="4.4"
          title="TE–KA–MO–LO (Reihenfolge im Mittelfeld)"
          note="Temporal ➔ Kausal ➔ Modal ➔ Lokal"
        />

        <svg
          viewBox="0 0 660 80"
          className="w-full h-auto block"
          role="img"
          aria-label="TE-KA-MO-LO Reihenfolge mit durchgängigem Beispielsatz"
        >
          {/* Lead-in Verb Anchor */}
          <rect x="0" y="4" width="96" height="72" rx="5" fill="#F3EFE7" />
          <text x="48" y="25" textAnchor="middle" fontSize="7.4" fontWeight="700" fill="#646D77" fontFamily="Plus Jakarta Sans, sans-serif">
            SATZANFANG
          </text>
          <text x="48" y="54" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#1F2429" fontFamily="DM Sans, sans-serif">
            Ich fahre
          </text>

          {/* 1. TE (Temporal) */}
          <polygon points="102,4 228,4 240,22 228,40 102,40 112,22" fill="#E7F2FA" stroke="#8FC1E3" strokeWidth="0.9" />
          <text x="171" y="19" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#1B4F72" fontFamily="Plus Jakarta Sans, sans-serif">
            TE · Temporal
          </text>
          <text x="171" y="32" textAnchor="middle" fontSize="7" fill="#1B4F72" fontFamily="DM Sans, sans-serif">
            Wann? / Wie lange?
          </text>
          <rect x="108" y="46" width="124" height="29" rx="4" fill="#FFFFFF" stroke="#8FC1E3" strokeWidth="0.9" />
          <text x="170" y="64" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#1B4F72" fontFamily="DM Sans, sans-serif">
            heute Morgen
          </text>

          {/* 2. KA (Kausal) */}
          <polygon points="240,4 374,4 386,22 374,40 240,40 250,22" fill="#FDF4DC" stroke="#E2BF6B" strokeWidth="0.9" />
          <text x="313" y="19" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#7A5108" fontFamily="Plus Jakarta Sans, sans-serif">
            KA · Kausal
          </text>
          <text x="313" y="32" textAnchor="middle" fontSize="7" fill="#7A5108" fontFamily="DM Sans, sans-serif">
            Warum? / Weshalb?
          </text>
          <rect x="246" y="46" width="132" height="29" rx="4" fill="#FFFFFF" stroke="#E2BF6B" strokeWidth="0.9" />
          <text x="312" y="64" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="#7A5108" fontFamily="DM Sans, sans-serif">
            wegen eines Termins
          </text>

          {/* 3. MO (Modal) */}
          <polygon points="386,4 514,4 526,22 514,40 386,40 396,22" fill="#EFEBF9" stroke="#B09EE0" strokeWidth="0.9" />
          <text x="456" y="19" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#4B397A" fontFamily="Plus Jakarta Sans, sans-serif">
            MO · Modal
          </text>
          <text x="456" y="32" textAnchor="middle" fontSize="7" fill="#4B397A" fontFamily="DM Sans, sans-serif">
            Wie? / Womit?
          </text>
          <rect x="392" y="46" width="126" height="29" rx="4" fill="#FFFFFF" stroke="#B09EE0" strokeWidth="0.9" />
          <text x="455" y="64" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#4B397A" fontFamily="DM Sans, sans-serif">
            mit dem Zug
          </text>

          {/* 4. LO (Lokal) */}
          <polygon points="526,4 652,4 660,22 652,40 526,40 536,22" fill="#E8F5EE" stroke="#8CC7A7" strokeWidth="0.9" />
          <text x="593" y="19" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#1E563B" fontFamily="Plus Jakarta Sans, sans-serif">
            LO · Lokal
          </text>
          <text x="593" y="32" textAnchor="middle" fontSize="7" fill="#1E563B" fontFamily="DM Sans, sans-serif">
            Wo? / Wohin?
          </text>
          <rect x="532" y="46" width="128" height="29" rx="4" fill="#FFFFFF" stroke="#8CC7A7" strokeWidth="0.9" />
          <text x="596" y="64" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#1E563B" fontFamily="DM Sans, sans-serif">
            nach München.
          </text>
        </svg>
        <div
          className="mt-[4px] px-[8px] py-[3.5px] rounded-[4px] text-[6.9pt] flex items-center justify-between"
          style={{ backgroundColor: 'var(--paper-mist)', color: 'var(--ink-secondary)' }}
        >
          <span>
            <strong style={{ color: 'var(--ink)' }}>Objekt-Folge:</strong> Zwei Nomen ➔ <strong>Dativ vor Akkusativ</strong> (<em>Ich gebe dem Mann das Buch</em>).
          </span>
          <span>
            Pronomen ➔ <strong>Akkusativ zuerst</strong> (<em>Ich gebe <strong>es ihm</strong></em>).
          </span>
        </div>
      </section>

      {/* ZONE E: Connector Compass (3-Lane Visual Comparison SVG) */}
      <section aria-label="Konnektoren-Kompass">
        <SectionHeader
          index="4.5"
          title="Konnektoren-Kompass — 3 Satzbau-Spuren"
          note="Position 0 (ADUSO) · Verb-Kicker [A2] (Nebensätze) · Position 1 (Adverbien)"
        />

        <svg
          viewBox="0 0 660 226"
          className="w-full h-auto block"
          role="img"
          aria-label="Drei-Spuren Vergleich der deutschen Konnektoren: Position 0 ADUSO, Nebensätze Verb-Kicker und Position 1 Adverbien"
        >
          <defs>
            <marker id="arr-kicker" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M0,1 L7,4 L0,7 Z" fill="#4B397A" />
            </marker>
          </defs>

          {/* ===================================================== */}
          {/* LANE 1: POSITION 0 — ADUSO (Normal V2 follows)        */}
          {/* ===================================================== */}
          <rect x="0" y="2" width="660" height="66" rx="6" fill="#E8F5EE" />
          <rect x="8" y="10" width="144" height="50" rx="4" fill="#FFFFFF" />
          <text x="16" y="23" fontSize="8.3" fontWeight="800" fill="#1E563B" fontFamily="Plus Jakarta Sans, sans-serif">
            SPUR 1 · POSITION 0
          </text>
          <text x="16" y="35" fontSize="7.8" fontWeight="700" fill="#1F2429" fontFamily="IBM Plex Mono, monospace">
            A·D·U·S·O
          </text>
          <text x="16" y="47" fontSize="6.9" fill="#434B54" fontFamily="DM Sans, sans-serif">
            aber · denn · und ·
          </text>
          <text x="16" y="56" fontSize="6.9" fill="#434B54" fontFamily="DM Sans, sans-serif">
            sondern · oder
          </text>

          <text x="162" y="22" fontSize="7.4" fontWeight="700" fill="#1E563B" fontFamily="Plus Jakarta Sans, sans-serif">
            Zählt als Position 0 ➔ normaler Hauptsatz (Subjekt [1] + Verb [2]) folgt:
          </text>
          {/* Visual Slots for Lane 1 */}
          <rect x="162" y="29" width="132" height="27" rx="4" fill="#FFFFFF" stroke="#8CC7A7" strokeWidth="0.8" />
          <text x="228" y="46" textAnchor="middle" fontSize="7.9" fill="#434B54" fontFamily="DM Sans, sans-serif">
            Ich bleibe zu Hause,
          </text>

          <rect x="300" y="29" width="66" height="27" rx="4" fill="#1E563B" />
          <text x="333" y="41" textAnchor="middle" fontSize="6.4" fontWeight="600" fill="#E8F5EE" fontFamily="IBM Plex Mono, monospace">
            POS 0
          </text>
          <text x="333" y="51.5" textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#FFFFFF" fontFamily="Plus Jakarta Sans, sans-serif">
            denn
          </text>

          <rect x="372" y="29" width="66" height="27" rx="4" fill="#FFFFFF" stroke="#8CC7A7" strokeWidth="0.9" />
          <text x="405" y="40.5" textAnchor="middle" fontSize="6.3" fill="#646D77" fontFamily="IBM Plex Mono, monospace">[1] Subj</text>
          <text x="405" y="51" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#1F2429" fontFamily="DM Sans, sans-serif">ich</text>

          <rect x="444" y="29" width="76" height="27" rx="4" fill="#FCECEB" stroke="#E89D98" strokeWidth="1" />
          <text x="482" y="40.5" textAnchor="middle" fontSize="6.3" fontWeight="700" fill="#8B2C2B" fontFamily="IBM Plex Mono, monospace">[2] VERB</text>
          <text x="482" y="51" textAnchor="middle" fontSize="8.4" fontWeight="800" fill="#8B2C2B" fontFamily="Plus Jakarta Sans, sans-serif">bin</text>

          <rect x="526" y="29" width="124" height="27" rx="4" fill="#FFFFFF" stroke="#8CC7A7" strokeWidth="0.8" />
          <text x="588" y="46" textAnchor="middle" fontSize="8" fill="#1F2429" fontFamily="DM Sans, sans-serif">
            heute sehr müde.
          </text>

          {/* ===================================================== */}
          {/* LANE 2: VERB-KICKER [A2] — Nebensätze                 */}
          {/* ===================================================== */}
          <g data-a2-svg="true">
            <rect x="0" y="75" width="660" height="78" rx="6" fill="#EFEBF9" />
            <rect x="8" y="83" width="144" height="62" rx="4" fill="#FFFFFF" />
            <text x="16" y="96" fontSize="8.2" fontWeight="800" fill="#4B397A" fontFamily="Plus Jakarta Sans, sans-serif">
              SPUR 2 · VERB-KICKER
            </text>
            <rect x="122" y="87" width="23" height="12" rx="2.5" fill="#EFEBF9" stroke="#B09EE0" strokeWidth="0.7" />
            <text x="133.5" y="95.5" textAnchor="middle" fontSize="6.8" fontWeight="800" fill="#4B397A" fontFamily="Plus Jakarta Sans, sans-serif">
              A2
            </text>
            <text x="16" y="109" fontSize="7.3" fontWeight="700" fill="#4B397A" fontFamily="DM Sans, sans-serif">
              Nebensätze (immer Komma!)
            </text>
            <text x="16" y="122" fontSize="7.2" fontWeight="600" fill="#1F2429" fontFamily="DM Sans, sans-serif">
              weil · dass · wenn · ob
            </text>
            <text x="16" y="134" fontSize="7.2" fontWeight="600" fill="#1F2429" fontFamily="DM Sans, sans-serif">
              obwohl · als · seit · bevor
            </text>

            <text x="162" y="95" fontSize="7.4" fontWeight="700" fill="#4B397A" fontFamily="Plus Jakarta Sans, sans-serif">
              Konjugiertes Verb wird ans GANZ ENDE gekickt!
            </text>

            {/* Kicker Curved Arrow overhead */}
            <path
              d="M446 105 C486 88, 566 88, 600 103"
              fill="none"
              stroke="#4B397A"
              strokeWidth="1.5"
              markerEnd="url(#arr-kicker)"
            />
            <rect x="492" y="85" width="76" height="12" rx="3" fill="#EFEBF9" />
            <text x="530" y="93.5" textAnchor="middle" fontSize="6.6" fontWeight="800" fill="#4B397A" fontFamily="IBM Plex Mono, monospace">
              VERB ➔ ENDE!
            </text>

            {/* Visual Slots for Lane 2 */}
            <rect x="162" y="105" width="132" height="27" rx="4" fill="#FFFFFF" stroke="#B09EE0" strokeWidth="0.8" />
            <text x="228" y="122" textAnchor="middle" fontSize="7.9" fill="#434B54" fontFamily="DM Sans, sans-serif">
              Ich bleibe zu Hause,
            </text>

            <rect x="300" y="105" width="66" height="27" rx="4" fill="#4B397A" />
            <text x="333" y="117" textAnchor="middle" fontSize="6.2" fontWeight="600" fill="#EFEBF9" fontFamily="IBM Plex Mono, monospace">
              NEBENSATZ
            </text>
            <text x="333" y="127.5" textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#FFFFFF" fontFamily="Plus Jakarta Sans, sans-serif">
              weil
            </text>

            <rect x="372" y="105" width="184" height="27" rx="4" fill="#FFFFFF" stroke="#B09EE0" strokeWidth="0.9" />
            <text x="464" y="117" textAnchor="middle" fontSize="6.3" fill="#646D77" fontFamily="IBM Plex Mono, monospace">
              Subjekt + Mittelfeld
            </text>
            <text x="464" y="127.5" textAnchor="middle" fontSize="8.1" fill="#1F2429" fontFamily="DM Sans, sans-serif">
              ich heute sehr müde
            </text>

            <rect x="562" y="105" width="88" height="27" rx="4" fill="#FCECEB" stroke="#E89D98" strokeWidth="1.2" />
            <text x="606" y="116.5" textAnchor="middle" fontSize="6.3" fontWeight="700" fill="#8B2C2B" fontFamily="IBM Plex Mono, monospace">
              [ENDE] VERB
            </text>
            <text x="606" y="127.5" textAnchor="middle" fontSize="8.4" fontWeight="800" fill="#8B2C2B" fontFamily="Plus Jakarta Sans, sans-serif">
              bin.
            </text>

            <text x="162" y="146" fontSize="6.9" fill="#4B397A" fontFamily="DM Sans, sans-serif">
              <tspan fontWeight="700">Nebensatz vorn (Verb-Komma-Verb):</tspan>{' '}
              <tspan fontStyle="italic">Weil ich müde <tspan fontWeight="700">bin, bleibe</tspan> ich zu Hause.</tspan>
            </text>
          </g>

          {/* ===================================================== */}
          {/* LANE 3: POSITION 1 — Adverbien (Triggers Inversion!)  */}
          {/* ===================================================== */}
          <rect x="0" y="160" width="660" height="64" rx="6" fill="#E7F2FA" />
          <rect x="8" y="168" width="146" height="48" rx="4" fill="#FFFFFF" />
          <text x="15" y="180" fontSize="8.2" fontWeight="800" fill="#1B4F72" fontFamily="Plus Jakarta Sans, sans-serif">
            SPUR 3 · POSITION 1
          </text>
          <text x="15" y="191.5" fontSize="7" fontWeight="700" fill="#1B4F72" fontFamily="DM Sans, sans-serif">
            Adverbien (Inversion!)
          </text>
          <text x="15" y="203" fontSize="6.5" fill="#434B54" fontFamily="DM Sans, sans-serif">
            deshalb · deswegen · dann ·
          </text>
          <text x="15" y="212" fontSize="6.5" fill="#434B54" fontFamily="DM Sans, sans-serif">
            danach · sonst · trotzdem · außerdem
          </text>

          <text x="162" y="180" fontSize="7.4" fontWeight="700" fill="#1B4F72" fontFamily="Plus Jakarta Sans, sans-serif">
            Besetzt Position 1 ➔ Verb sofort auf Pos 2, Subjekt rückt auf Pos 3:
          </text>

          {/* Visual Slots for Lane 3 */}
          <rect x="162" y="187" width="114" height="27" rx="4" fill="#FFFFFF" stroke="#8FC1E3" strokeWidth="0.8" />
          <text x="219" y="204" textAnchor="middle" fontSize="7.9" fill="#434B54" fontFamily="DM Sans, sans-serif">
            Ich bin sehr müde,
          </text>

          <rect x="282" y="187" width="84" height="27" rx="4" fill="#1B4F72" />
          <text x="324" y="199" textAnchor="middle" fontSize="6.3" fontWeight="600" fill="#E7F2FA" fontFamily="IBM Plex Mono, monospace">
            [1] POS 1
          </text>
          <text x="324" y="209.5" textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#FFFFFF" fontFamily="Plus Jakarta Sans, sans-serif">
            deshalb
          </text>

          <rect x="372" y="187" width="82" height="27" rx="4" fill="#FCECEB" stroke="#E89D98" strokeWidth="1" />
          <text x="413" y="199" textAnchor="middle" fontSize="6.3" fontWeight="700" fill="#8B2C2B" fontFamily="IBM Plex Mono, monospace">
            [2] VERB
          </text>
          <text x="413" y="209.5" textAnchor="middle" fontSize="8.4" fontWeight="800" fill="#8B2C2B" fontFamily="Plus Jakarta Sans, sans-serif">
            bleibe
          </text>

          <rect x="460" y="187" width="66" height="27" rx="4" fill="#FFFFFF" stroke="#8FC1E3" strokeWidth="0.9" />
          <text x="493" y="199" textAnchor="middle" fontSize="6.3" fill="#646D77" fontFamily="IBM Plex Mono, monospace">
            [3] Subj
          </text>
          <text x="493" y="209.5" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#1F2429" fontFamily="DM Sans, sans-serif">
            ich
          </text>

          <rect x="532" y="187" width="118" height="27" rx="4" fill="#FFFFFF" stroke="#8FC1E3" strokeWidth="0.8" />
          <text x="591" y="204" textAnchor="middle" fontSize="8" fill="#1F2429" fontFamily="DM Sans, sans-serif">
            heute zu Hause.
          </text>
        </svg>
      </section>
    </A4Sheet>
  );
}
