import React from 'react';
import { A4Sheet, A2Badge, SectionHeader } from '../A4Sheet';

interface PageProps {
  showGuides: boolean;
}

export function Page1NomenKasus({ showGuides }: PageProps) {
  return (
    <A4Sheet
      id="page-1"
      pageNumber={1}
      title="Nomen, Artikel & Kasus-System"
      subtitle="Nouns, Articles & Cases"
      duplexLabel="Bogen 1 · Vorderseite"
      showGuides={showGuides}
    >
      {/* ZONE A: Master Article Matrix + Rese-Nese-Mr-Mn Pattern */}
      <section aria-label="Master Artikel-Matrix">
        <SectionHeader
          index="1.1"
          title="Master Artikel-Matrix"
          note="bestimmt · unbestimmt (ein) · negativ (kein) · possessiv (mein)"
        />

        <table className="editorial-table text-[8pt] leading-[1.34]">
          <thead>
            <tr>
              <th className="w-[15%] text-[7.5pt] py-[4px]" style={{ color: 'var(--ink-muted)' }}>
                Kasus / Frage
              </th>
              <th
                className="w-[21.25%] rounded-tl-[4px] py-[4px]"
                style={{ backgroundColor: 'var(--sky-bg)', color: 'var(--sky-ink)' }}
              >
                Maskulin · DER <span className="font-mono-tab font-normal opacity-75">(m)</span>
              </th>
              <th
                className="w-[21.25%] py-[4px]"
                style={{ backgroundColor: 'var(--rose-bg)', color: 'var(--rose-ink)' }}
              >
                Feminin · DIE <span className="font-mono-tab font-normal opacity-75">(f)</span>
              </th>
              <th
                className="w-[21.25%] py-[4px]"
                style={{ backgroundColor: 'var(--sage-bg)', color: 'var(--sage-ink)' }}
              >
                Neutrum · DAS <span className="font-mono-tab font-normal opacity-75">(n)</span>
              </th>
              <th
                className="w-[21.25%] rounded-tr-[4px] py-[4px]"
                style={{ backgroundColor: 'var(--amber-bg)', color: 'var(--amber-ink)' }}
              >
                Plural · DIE <span className="font-mono-tab font-normal opacity-75">(Pl.)</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {/* Nominativ */}
            <tr>
              <th className="font-display font-bold text-[7.8pt] py-[4.5px]" style={{ color: 'var(--ink)' }}>
                Nominativ
                <div className="font-body font-normal text-[6.5pt]" style={{ color: 'var(--ink-muted)' }}>
                  Wer? Was? (Subjekt)
                </div>
              </th>
              <td className="py-[4.5px]" style={{ backgroundColor: 'rgba(231, 242, 250, 0.35)' }}>
                <strong style={{ color: 'var(--sky-ink)' }}>der</strong> · ein · kein · mein
              </td>
              <td className="py-[4.5px]" style={{ backgroundColor: 'rgba(252, 236, 235, 0.35)' }}>
                <strong style={{ color: 'var(--rose-ink)' }}>die</strong> · ein<strong>e</strong> · kein<strong>e</strong> · mein<strong>e</strong>
              </td>
              <td className="py-[4.5px]" style={{ backgroundColor: 'rgba(232, 245, 238, 0.35)' }}>
                <strong style={{ color: 'var(--sage-ink)' }}>das</strong> · ein · kein · mein
              </td>
              <td className="py-[4.5px]" style={{ backgroundColor: 'rgba(253, 244, 220, 0.35)' }}>
                <strong style={{ color: 'var(--amber-ink)' }}>die</strong> · – · kein<strong>e</strong> · mein<strong>e</strong>
              </td>
            </tr>

            {/* Akkusativ */}
            <tr>
              <th className="font-display font-bold text-[7.8pt] py-[4.5px]" style={{ color: 'var(--rose-ink)' }}>
                Akkusativ
                <div className="font-body font-normal text-[6.5pt]" style={{ color: 'var(--ink-muted)' }}>
                  Wen? Was? (Objekt)
                </div>
              </th>
              <td className="py-[4.5px]" style={{ backgroundColor: 'rgba(252, 236, 235, 0.55)' }}>
                <strong style={{ color: 'var(--rose-ink)' }}>den</strong> · ein<strong>en</strong> · kein<strong>en</strong> · mein<strong>en</strong>
              </td>
              <td className="py-[4.5px]">
                <strong style={{ color: 'var(--rose-ink)' }}>die</strong> · ein<strong>e</strong> · kein<strong>e</strong> · mein<strong>e</strong>
              </td>
              <td className="py-[4.5px]">
                <strong style={{ color: 'var(--sage-ink)' }}>das</strong> · ein · kein · mein
              </td>
              <td className="py-[4.5px]">
                <strong style={{ color: 'var(--amber-ink)' }}>die</strong> · – · kein<strong>e</strong> · mein<strong>e</strong>
              </td>
            </tr>

            {/* Dativ */}
            <tr>
              <th className="font-display font-bold text-[7.8pt] py-[4.5px]" style={{ color: 'var(--sky-ink)' }}>
                Dativ
                <div className="font-body font-normal text-[6.5pt]" style={{ color: 'var(--ink-muted)' }}>
                  Wem? (Indirekt / Wo?)
                </div>
              </th>
              <td className="py-[4.5px]" style={{ backgroundColor: 'rgba(231, 242, 250, 0.5)' }}>
                <strong style={{ color: 'var(--sky-ink)' }}>dem</strong> · ein<strong>em</strong> · kein<strong>em</strong> · mein<strong>em</strong>
              </td>
              <td className="py-[4.5px]" style={{ backgroundColor: 'rgba(231, 242, 250, 0.3)' }}>
                <strong style={{ color: 'var(--sky-ink)' }}>der</strong> · ein<strong>er</strong> · kein<strong>er</strong> · mein<strong>er</strong>
              </td>
              <td className="py-[4.5px]" style={{ backgroundColor: 'rgba(231, 242, 250, 0.5)' }}>
                <strong style={{ color: 'var(--sky-ink)' }}>dem</strong> · ein<strong>em</strong> · kein<strong>em</strong> · mein<strong>em</strong>
              </td>
              <td className="py-[4.5px]" style={{ backgroundColor: 'rgba(231, 242, 250, 0.35)' }}>
                <strong style={{ color: 'var(--sky-ink)' }}>den</strong> · – · kein<strong>en</strong> · mein<strong>en</strong>{' '}
                <span className="font-mono-tab text-[6.7pt] font-semibold" style={{ color: 'var(--sky-ink)' }}>
                  +n
                </span>
              </td>
            </tr>

            {/* Genitiv [A2] */}
            <tr data-a2="true">
              <th className="font-display font-bold text-[7.8pt] py-[4.5px]" style={{ color: 'var(--lav-ink)' }}>
                <span className="inline-flex items-center gap-[3px]">
                  Genitiv <A2Badge />
                </span>
                <div className="font-body font-normal text-[6.5pt]" style={{ color: 'var(--ink-muted)' }}>
                  Wessen? (Besitz)
                </div>
              </th>
              <td className="py-[4.5px]" style={{ backgroundColor: 'rgba(239, 235, 249, 0.42)' }}>
                <strong style={{ color: 'var(--lav-ink)' }}>des</strong> · ein<strong>es</strong> · kein<strong>es</strong>{' '}
                <span className="font-mono-tab text-[6.7pt] font-semibold" style={{ color: 'var(--lav-ink)' }}>
                  +(e)s
                </span>
              </td>
              <td className="py-[4.5px]" style={{ backgroundColor: 'rgba(239, 235, 249, 0.25)' }}>
                <strong style={{ color: 'var(--lav-ink)' }}>der</strong> · ein<strong>er</strong> · kein<strong>er</strong> · mein<strong>er</strong>
              </td>
              <td className="py-[4.5px]" style={{ backgroundColor: 'rgba(239, 235, 249, 0.42)' }}>
                <strong style={{ color: 'var(--lav-ink)' }}>des</strong> · ein<strong>es</strong> · kein<strong>es</strong>{' '}
                <span className="font-mono-tab text-[6.7pt] font-semibold" style={{ color: 'var(--lav-ink)' }}>
                  +(e)s
                </span>
              </td>
              <td className="py-[4.5px]" style={{ backgroundColor: 'rgba(239, 235, 249, 0.25)' }}>
                <strong style={{ color: 'var(--lav-ink)' }}>der</strong> · – · kein<strong>er</strong> · mein<strong>er</strong>
              </td>
            </tr>
          </tbody>
        </table>

        {/* Rese-Nese-Mr-Mn Visual Ending Pattern Ribbon */}
        <div
          className="mt-[6px] px-[9px] py-[5px] rounded-[5px] flex items-center justify-between text-[7.4pt]"
          style={{ backgroundColor: 'var(--paper-mist)' }}
        >
          <span className="font-display font-bold" style={{ color: 'var(--ink)' }}>
            Merkmuster (Endungen):
          </span>
          <div className="flex items-center gap-[10px] font-mono-tab">
            <span>
              <span style={{ color: 'var(--ink-muted)' }}>Nom </span>
              <strong className="tracking-wider" style={{ color: 'var(--ink)' }}>
                R·E·S·E
              </strong>
            </span>
            <span style={{ color: 'var(--rule)' }}>|</span>
            <span>
              <span style={{ color: 'var(--rose-ink)' }}>Akk </span>
              <strong className="tracking-wider" style={{ color: 'var(--rose-ink)' }}>
                N·E·S·E
              </strong>
              <span className="font-body text-[6.7pt] ml-[3px]" style={{ color: 'var(--ink-muted)' }}>
                (nur Mask. ändert!)
              </span>
            </span>
            <span style={{ color: 'var(--rule)' }}>|</span>
            <span>
              <span style={{ color: 'var(--sky-ink)' }}>Dat </span>
              <strong className="tracking-wider" style={{ color: 'var(--sky-ink)' }}>
                M·R·M·N
              </strong>
              <span className="font-body text-[6.7pt] ml-[2px]" style={{ color: 'var(--sky-ink)' }}>
                (+n)
              </span>
            </span>
            <span style={{ color: 'var(--rule)' }}>|</span>
            <span data-a2="true">
              <span style={{ color: 'var(--lav-ink)' }}>Gen </span>
              <strong className="tracking-wider" style={{ color: 'var(--lav-ink)' }}>
                S·R·S·R
              </strong>
            </span>
          </div>
        </div>

        {/* High-Value Kasus Trigger Quick-Check */}
        <div className="mt-[4px] flex items-center justify-between text-[6.9pt]" style={{ color: 'var(--ink-secondary)' }}>
          <span>
            <strong style={{ color: 'var(--rose-ink)' }}>Akkusativ-Verben:</strong> haben · sehen · brauchen · suchen · kaufen · essen · lieben · fragen
          </span>
          <span>
            <strong style={{ color: 'var(--sky-ink)' }}>Dativ-Verben:</strong> helfen · danken · gefallen · gehören · schmecken · passen · antworten
          </span>
        </div>
      </section>

      {/* ZONE B: Genus Signal Rules (~85-90% Accuracy) */}
      <section aria-label="Genus-Signalregeln">
        <SectionHeader
          index="1.2"
          title="Genus-Signalregeln"
          note="~85–90% Trefferquote · Suffixe & Bedeutungsgruppen"
        />

        <div className="grid grid-cols-3 gap-[7px] text-[7.2pt] leading-[1.34]">
          {/* DER */}
          <div className="rounded-[6px] px-[8px] py-[6px]" style={{ backgroundColor: 'var(--sky-bg)' }}>
            <div className="flex items-baseline justify-between mb-[3px]">
              <span className="font-display font-extrabold text-[8.5pt]" style={{ color: 'var(--sky-ink)' }}>
                DER · Maskulin
              </span>
              <span className="text-[6.5pt] font-medium" style={{ color: 'var(--sky-ink)', opacity: 0.8 }}>
                männlich
              </span>
            </div>
            <div className="font-mono-tab font-semibold text-[7pt] mb-[3px]" style={{ color: 'var(--sky-ink)' }}>
              -er · -ig · -ich · -ling · -or · -ismus · -ist · -ant
            </div>
            <div style={{ color: 'var(--ink-secondary)' }}>
              <strong>Gruppen:</strong> Tage, Monate, Jahreszeiten, Wetter, Himmelsrichtungen, Alkohol{' '}
              <span className="italic">(außer das Bier)</span>, Automarken.
            </div>
          </div>

          {/* DIE */}
          <div className="rounded-[6px] px-[8px] py-[6px]" style={{ backgroundColor: 'var(--rose-bg)' }}>
            <div className="flex items-baseline justify-between mb-[3px]">
              <span className="font-display font-extrabold text-[8.5pt]" style={{ color: 'var(--rose-ink)' }}>
                DIE · Feminin
              </span>
              <span className="text-[6.5pt] font-medium" style={{ color: 'var(--rose-ink)', opacity: 0.8 }}>
                weiblich
              </span>
            </div>
            <div className="font-mono-tab font-semibold text-[7pt] mb-[3px]" style={{ color: 'var(--rose-ink)' }}>
              -ung · -heit · -keit · -schaft · -tion · -tät · -ik · -ei · -in · -ie · -ur
            </div>
            <div style={{ color: 'var(--ink-secondary)' }}>
              <strong>Gruppen:</strong> ~90% der Nomen auf <span className="font-mono-tab font-semibold">-e</span>{' '}
              (Lampe), Zahlen, Blumen, Bäume, Motorräder, Schiffe.
            </div>
          </div>

          {/* DAS */}
          <div className="rounded-[6px] px-[8px] py-[6px]" style={{ backgroundColor: 'var(--sage-bg)' }}>
            <div className="flex items-baseline justify-between mb-[3px]">
              <span className="font-display font-extrabold text-[8.5pt]" style={{ color: 'var(--sage-ink)' }}>
                DAS · Neutrum
              </span>
              <span className="text-[6.5pt] font-medium" style={{ color: 'var(--sage-ink)', opacity: 0.8 }}>
                sächlich
              </span>
            </div>
            <div className="font-mono-tab font-semibold text-[7pt] mb-[3px]" style={{ color: 'var(--sage-ink)' }}>
              -chen · -lein · -ment · -um · -tum · -ma · -o · Ge-
            </div>
            <div style={{ color: 'var(--ink-secondary)' }}>
              <strong>Gruppen:</strong> Verben als Nomen <span className="italic">(das Essen)</span>, Farben,
              Sprachen, Metalle, Brüche <span className="italic">(das Drittel)</span>.
            </div>
          </div>
        </div>
      </section>

      {/* ZONE C: Pronomen-Kompendium (9 Persons Horizontal Table) */}
      <section aria-label="Pronomen-Kompendium">
        <SectionHeader
          index="1.3"
          title="Pronomen-Kompendium"
          note="Alle 9 Personen · Possessivartikel deklinieren exakt wie ein / eine / ein"
        />

        <table className="editorial-table text-[7.3pt] leading-[1.22]">
          <thead>
            <tr>
              <th className="w-[14.5%] text-[7pt]" style={{ color: 'var(--ink-muted)' }}>
                Typ / Fall
              </th>
              {['ich', 'du', 'er', 'sie (Sg)', 'es', 'wir', 'ihr', 'sie (Pl)', 'Sie (höfl.)'].map(
                (p) => (
                  <th
                    key={p}
                    className="text-center text-[7.4pt]"
                    style={{ backgroundColor: 'var(--paper-mist)', color: 'var(--ink)' }}
                  >
                    {p}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            <tr>
              <th className="font-display font-bold text-[7.2pt]" style={{ color: 'var(--rose-ink)' }}>
                Akkusativ
              </th>
              {['mich', 'dich', 'ihn', 'sie', 'es', 'uns', 'euch', 'sie', 'Sie'].map((v, i) => (
                <td
                  key={i}
                  className="text-center font-medium"
                  style={{
                    backgroundColor: i <= 2 ? 'rgba(252, 236, 235, 0.42)' : 'transparent',
                    color: i <= 2 ? 'var(--rose-ink)' : 'var(--ink)',
                  }}
                >
                  {v}
                </td>
              ))}
            </tr>
            <tr>
              <th className="font-display font-bold text-[7.2pt]" style={{ color: 'var(--sky-ink)' }}>
                Dativ
              </th>
              {['mir', 'dir', 'ihm', 'ihr', 'ihm', 'uns', 'euch', 'ihnen', 'Ihnen'].map((v, i) => (
                <td
                  key={i}
                  className="text-center font-medium"
                  style={{
                    backgroundColor: i !== 5 && i !== 6 ? 'rgba(231, 242, 250, 0.42)' : 'transparent',
                    color: i !== 5 && i !== 6 ? 'var(--sky-ink)' : 'var(--ink)',
                  }}
                >
                  {v}
                </td>
              ))}
            </tr>
            <tr>
              <th className="font-display font-bold text-[7.2pt]" style={{ color: 'var(--ink)' }}>
                Possessiv
              </th>
              {['mein-', 'dein-', 'sein-', 'ihr-', 'sein-', 'unser-', 'euer-*', 'ihr-', 'Ihr-'].map(
                (v, i) => (
                  <td key={i} className="text-center">
                    {v}
                  </td>
                )
              )}
            </tr>
            <tr data-a2="true">
              <th className="font-display font-bold text-[7.2pt]" style={{ color: 'var(--lav-ink)' }}>
                <span className="inline-flex items-center gap-[3px]">
                  Reflexiv <A2Badge />
                </span>
              </th>
              {['mich / mir', 'dich / dir', 'sich', 'sich', 'sich', 'uns', 'euch', 'sich', 'sich'].map(
                (v, i) => (
                  <td
                    key={i}
                    className="text-center text-[7pt]"
                    style={{
                      backgroundColor: 'rgba(239, 235, 249, 0.35)',
                      color: i <= 1 ? 'var(--lav-ink)' : 'var(--ink)',
                      fontWeight: i <= 1 ? 600 : 400,
                    }}
                  >
                    {v}
                  </td>
                )
              )}
            </tr>
          </tbody>
        </table>
        <div className="mt-[3px] flex items-center justify-between text-[6.7pt]" style={{ color: 'var(--ink-muted)' }}>
          <span>
            <strong style={{ color: 'var(--ink-secondary)' }}>*euer-</strong> verliert das „e“ bei Endung: <em>eure Tasche, euren Hund</em>.
          </span>
          <span data-a2="true">
            <strong style={{ color: 'var(--lav-ink)' }}>Reflexiv Dativ</strong> nur bei 2. Objekt: <em>Ich wasche <strong>mir</strong> die Hände.</em>
          </span>
        </div>
      </section>

      {/* ZONE D: Split Bottom Band — 1.4 Adjektiv-Endungen (62%) | 1.5 Negation Fork (38%) */}
      <div className="grid grid-cols-[1.62fr_1fr] gap-[11px] items-start">
        {/* 1.4 Adjektiv-Endungen: 2-Step Visual Decision SVG + Compact Table */}
        <section aria-label="Adjektiv-Endungen" data-a2="true">
          <SectionHeader
            index="1.4"
            title="Adjektiv-Endungen (2-Regeln-Formel)"
            isA2
          />

          {/* 2-Step Decision Flowchart SVG */}
          <svg
            viewBox="0 0 412 114"
            className="w-full h-auto block mb-[5px]"
            role="img"
            aria-label="Zwei-Schritt Entscheidungsdiagramm für Adjektivendungen"
          >
            <defs>
              <marker id="arr-ink" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto">
                <path d="M0,1 L7,4 L0,7 Z" fill="#646D77" />
              </marker>
            </defs>

            {/* Step 1 Gate */}
            <rect x="2" y="3" width="218" height="36" rx="5" fill="#EFEBF9" stroke="#B09EE0" strokeWidth="1" />
            <text x="11" y="15" fontSize="8" fontWeight="700" fill="#4B397A" fontFamily="Plus Jakarta Sans, sans-serif">
              REGEL 1 · Dativ, Genitiv oder Plural mit Artikel?
            </text>
            <text x="11" y="29" fontSize="7.4" fill="#434B54" fontFamily="DM Sans, sans-serif">
              z. B. mit dem / einem / keinen / den alten …
            </text>

            {/* YES Branch from Rule 1 */}
            <line x1="220" y1="21" x2="262" y2="21" stroke="#646D77" strokeWidth="1.1" markerEnd="url(#arr-ink)" />
            <rect x="229" y="12" width="22" height="14" rx="3" fill="#FAF8F4" />
            <text x="240" y="21.5" textAnchor="middle" fontSize="7" fontWeight="700" fill="#1B4F72" fontFamily="DM Sans, sans-serif">
              JA
            </text>
            <rect x="266" y="3" width="144" height="36" rx="5" fill="#E7F2FA" stroke="#8FC1E3" strokeWidth="1" />
            <text x="338" y="16" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#1B4F72" fontFamily="IBM Plex Mono, monospace">
              IMMER -en
            </text>
            <text x="338" y="30" textAnchor="middle" fontSize="7.2" fill="#1B4F72" fontFamily="DM Sans, sans-serif">
              mit dem neu<tspan fontWeight="700">en</tspan> Auto
            </text>

            {/* NO Branch down to Rule 2 */}
            <line x1="110" y1="39" x2="110" y2="57" stroke="#646D77" strokeWidth="1.1" markerEnd="url(#arr-ink)" />
            <rect x="115" y="42" width="28" height="12" rx="2" fill="#FAF8F4" />
            <text x="129" y="50" textAnchor="middle" fontSize="6.8" fontWeight="700" fill="#8B2C2B" fontFamily="DM Sans, sans-serif">
              NEIN
            </text>

            {/* Step 2 Gate */}
            <rect x="2" y="60" width="166" height="50" rx="5" fill="#FFFFFF" stroke="#DDD7CC" strokeWidth="1" />
            <text x="10" y="73" fontSize="8" fontWeight="700" fill="#1F2429" fontFamily="Plus Jakarta Sans, sans-serif">
              REGEL 2 · Artikel-Signal da?
            </text>
            <text x="10" y="86" fontSize="7.2" fill="#434B54" fontFamily="DM Sans, sans-serif">
              Zeigt der Artikel (der/die/das/den)
            </text>
            <text x="10" y="98" fontSize="7.2" fill="#434B54" fontFamily="DM Sans, sans-serif">
              schon eindeutig das Genus?
            </text>

            {/* Branch 2A: Signal present -> -e */}
            <path d="M168 74 L208 74" stroke="#646D77" strokeWidth="1.1" markerEnd="url(#arr-ink)" />
            <text x="188" y="70" textAnchor="middle" fontSize="6.8" fontWeight="700" fill="#1E563B" fontFamily="DM Sans, sans-serif">
              JA
            </text>
            <rect x="212" y="57" width="198" height="24" rx="4" fill="#E8F5EE" stroke="#8CC7A7" strokeWidth="0.9" />
            <text x="220" y="71.5" fontSize="7.8" fill="#1E563B" fontFamily="DM Sans, sans-serif">
              <tspan fontFamily="IBM Plex Mono, monospace" fontWeight="700">-e</tspan>
              <tspan> (Akk. m: -en) · </tspan>
              <tspan fontStyle="italic">der gut</tspan>
              <tspan fontWeight="700" fontStyle="italic">e</tspan>
              <tspan fontStyle="italic"> Wein</tspan>
            </text>

            {/* Branch 2B: Naked article -> pass signal */}
            <path d="M168 97 L208 97" stroke="#646D77" strokeWidth="1.1" markerEnd="url(#arr-ink)" />
            <text x="188" y="93" textAnchor="middle" fontSize="6.8" fontWeight="700" fill="#7A5108" fontFamily="DM Sans, sans-serif">
              „NACKT“
            </text>
            <rect x="212" y="85" width="198" height="27" rx="4" fill="#FDF4DC" stroke="#E2BF6B" strokeWidth="0.9" />
            <text x="220" y="97" fontSize="7.4" fontWeight="700" fill="#7A5108" fontFamily="DM Sans, sans-serif">
              Signal ans Adjektiv: <tspan fontFamily="IBM Plex Mono, monospace">-er / -e / -es</tspan>
            </text>
            <text x="220" y="108" fontSize="7" fill="#7A5108" fontFamily="DM Sans, sans-serif">
              ein gut<tspan fontWeight="700">er</tspan> Wein · ein alt<tspan fontWeight="700">es</tspan> Haus · kalt<tspan fontWeight="700">es</tspan> Wasser
            </text>
          </svg>

          {/* Compact Lookup Table */}
          <table className="editorial-table text-[6.9pt] leading-[1.18]">
            <thead>
              <tr>
                <th className="w-[24%]" style={{ color: 'var(--ink-muted)' }}>
                  Artikeltyp
                </th>
                <th className="text-center" style={{ color: 'var(--sky-ink)' }}>
                  Mask (m)
                </th>
                <th className="text-center" style={{ color: 'var(--rose-ink)' }}>
                  Fem (f)
                </th>
                <th className="text-center" style={{ color: 'var(--sage-ink)' }}>
                  Neut (n)
                </th>
                <th className="text-center" style={{ color: 'var(--amber-ink)' }}>
                  Pl.
                </th>
              </tr>
            </thead>
            <tbody className="font-mono-tab">
              <tr>
                <th className="font-body font-semibold text-[6.9pt]">Nom · der / ein</th>
                <td className="text-center">
                  -e / <strong style={{ color: 'var(--amber-ink)' }}>-er</strong>
                </td>
                <td className="text-center">-e / -e</td>
                <td className="text-center">
                  -e / <strong style={{ color: 'var(--amber-ink)' }}>-es</strong>
                </td>
                <td className="text-center">-en / -en</td>
              </tr>
              <tr>
                <th className="font-body font-semibold text-[6.9pt]" style={{ color: 'var(--rose-ink)' }}>
                  Akk · den / einen
                </th>
                <td className="text-center font-semibold" style={{ color: 'var(--rose-ink)' }}>
                  -en / -en
                </td>
                <td className="text-center">-e / -e</td>
                <td className="text-center">
                  -e / <strong style={{ color: 'var(--amber-ink)' }}>-es</strong>
                </td>
                <td className="text-center">-en / -en</td>
              </tr>
              <tr>
                <th className="font-body font-semibold text-[6.9pt]" style={{ color: 'var(--sky-ink)' }}>
                  Dat &amp; Gen (mit Art.)
                </th>
                <td colSpan={4} className="text-center font-semibold" style={{ backgroundColor: 'rgba(231, 242, 250, 0.5)', color: 'var(--sky-ink)' }}>
                  immer -en (alle Genera &amp; Plural)
                </td>
              </tr>
              <tr>
                <th className="font-body font-semibold text-[6.9pt]" style={{ color: 'var(--ink-secondary)' }}>
                  Ohne Artikel (Ø)
                </th>
                <td colSpan={4} className="text-center font-body text-[6.7pt]" style={{ color: 'var(--ink-secondary)' }}>
                  Adjektiv übernimmt Artikel-Endung: <span className="font-mono-tab font-semibold">Nom -er/-e/-es/-e · Dat -em/-er/-em/-en</span>
                </td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* 1.5 Negation (kein vs. nicht) Visual Decision Fork */}
        <section aria-label="Negation kein vs nicht">
          <SectionHeader index="1.5" title="Negation: kein vs. nicht" />

          <svg
            viewBox="0 0 248 205"
            className="w-full h-auto block"
            role="img"
            aria-label="Entscheidungsgabel für kein versus nicht"
          >
            {/* Top Root Question */}
            <rect x="34" y="2" width="180" height="24" rx="5" fill="#F3EFE7" stroke="#DDD7CC" strokeWidth="0.9" />
            <text x="124" y="16.5" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#1F2429" fontFamily="Plus Jakarta Sans, sans-serif">
              Was möchtest du verneinen?
            </text>

            {/* Fork Paths */}
            <path d="M90 26 L60 44" stroke="#E2BF6B" strokeWidth="1.3" fill="none" />
            <path d="M158 26 L188 44" stroke="#E89D98" strokeWidth="1.3" fill="none" />
            <circle cx="60" cy="44" r="2.2" fill="#7A5108" />
            <circle cx="188" cy="44" r="2.2" fill="#8B2C2B" />

            {/* Left Branch: KEIN */}
            <rect x="2" y="48" width="116" height="154" rx="6" fill="#FDF4DC" />
            <text x="60" y="63" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#7A5108" fontFamily="Plus Jakarta Sans, sans-serif">
              kein-
            </text>
            <line x1="12" y1="69" x2="108" y2="69" stroke="#E2BF6B" strokeWidth="0.8" />
            <text x="10" y="82" fontSize="7.4" fontWeight="700" fill="#1F2429" fontFamily="DM Sans, sans-serif">
              Nomen mit „ein“
            </text>
            <text x="10" y="93" fontSize="7.4" fontWeight="700" fill="#1F2429" fontFamily="DM Sans, sans-serif">
              oder ohne Artikel (Ø)
            </text>
            <text x="10" y="106" fontSize="6.9" fill="#7A5108" fontFamily="DM Sans, sans-serif">
              Dekliniert wie ein / eine
            </text>

            {/* Examples for kein */}
            <rect x="8" y="114" width="104" height="25" rx="4" fill="#FFFFFF" />
            <text x="13" y="124" fontSize="7" fill="#5C636B" fontFamily="DM Sans, sans-serif">
              ein Auto →
            </text>
            <text x="13" y="134" fontSize="7.4" fill="#1F2429" fontFamily="DM Sans, sans-serif">
              Ich habe <tspan fontWeight="700" fill="#7A5108">kein</tspan> Auto.
            </text>

            <rect x="8" y="143" width="104" height="25" rx="4" fill="#FFFFFF" />
            <text x="13" y="153" fontSize="7" fill="#5C636B" fontFamily="DM Sans, sans-serif">
              Ø Zeit (unzählbar) →
            </text>
            <text x="13" y="163" fontSize="7.4" fill="#1F2429" fontFamily="DM Sans, sans-serif">
              Wir haben <tspan fontWeight="700" fill="#7A5108">keine</tspan> Zeit.
            </text>

            <rect x="8" y="172" width="104" height="24" rx="4" fill="#FFFFFF" />
            <text x="13" y="182" fontSize="7" fill="#5C636B" fontFamily="DM Sans, sans-serif">
              Akkusativ Mask. →
            </text>
            <text x="13" y="192" fontSize="7.4" fill="#1F2429" fontFamily="DM Sans, sans-serif">
              Er hat <tspan fontWeight="700" fill="#7A5108">keinen</tspan> Hunger.
            </text>

            {/* Right Branch: NICHT */}
            <rect x="126" y="48" width="120" height="154" rx="6" fill="#FCECEB" />
            <text x="186" y="63" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#8B2C2B" fontFamily="Plus Jakarta Sans, sans-serif">
              nicht
            </text>
            <line x1="136" y1="69" x2="236" y2="69" stroke="#E89D98" strokeWidth="0.8" />
            <text x="134" y="82" fontSize="7.3" fontWeight="700" fill="#1F2429" fontFamily="DM Sans, sans-serif">
              Alles andere:
            </text>
            <text x="134" y="93" fontSize="7" fill="#434B54" fontFamily="DM Sans, sans-serif">
              Verb · Adjektiv · Adverb ·
            </text>
            <text x="134" y="103" fontSize="7" fill="#434B54" fontFamily="DM Sans, sans-serif">
              der/mein+Nomen · Namen
            </text>

            {/* Placement rules for nicht */}
            <rect x="132" y="111" width="108" height="27" rx="4" fill="#FFFFFF" />
            <text x="137" y="122" fontSize="6.8" fontWeight="700" fill="#8B2C2B" fontFamily="DM Sans, sans-serif">
              1. Ganzes Verb → Ende
            </text>
            <text x="137" y="133" fontSize="7.2" fill="#1F2429" fontFamily="DM Sans, sans-serif">
              Ich schlafe <tspan fontWeight="700" fill="#8B2C2B">nicht</tspan>.
            </text>

            <rect x="132" y="141" width="108" height="27" rx="4" fill="#FFFFFF" />
            <text x="137" y="152" fontSize="6.8" fontWeight="700" fill="#8B2C2B" fontFamily="DM Sans, sans-serif">
              2. Vor Adjektiv / Ort
            </text>
            <text x="137" y="163" fontSize="7.2" fill="#1F2429" fontFamily="DM Sans, sans-serif">
              Er ist <tspan fontWeight="700" fill="#8B2C2B">nicht</tspan> müde.
            </text>

            <rect x="132" y="171" width="108" height="26" rx="4" fill="#FFFFFF" />
            <text x="137" y="182" fontSize="6.8" fontWeight="700" fill="#8B2C2B" fontFamily="DM Sans, sans-serif">
              3. Vor der / mein / Präp.
            </text>
            <text x="137" y="192" fontSize="7.1" fill="#1F2429" fontFamily="DM Sans, sans-serif">
              Das ist <tspan fontWeight="700" fill="#8B2C2B">nicht</tspan> mein Buch.
            </text>
          </svg>
        </section>
      </div>
    </A4Sheet>
  );
}
