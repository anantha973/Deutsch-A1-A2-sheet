import React from 'react';
import { A4Sheet, A2Badge, SectionHeader } from '../A4Sheet';

interface PageProps {
  showGuides: boolean;
}

const MODAL_ROWS = [
  { inf: 'können', sense: 'Fähigkeit', sg13: 'kann', du: 'kannst', pl: 'können', ihr: 'könnt', praet: 'konnte' },
  { inf: 'müssen', sense: 'Pflicht', sg13: 'muss', du: 'musst', pl: 'müssen', ihr: 'müsst', praet: 'musste' },
  { inf: 'wollen', sense: 'Absicht', sg13: 'will', du: 'willst', pl: 'wollen', ihr: 'wollt', praet: 'wollte' },
  { inf: 'dürfen', sense: 'Erlaubnis', sg13: 'darf', du: 'darfst', pl: 'dürfen', ihr: 'dürft', praet: 'durfte' },
  { inf: 'sollen', sense: 'Auftrag / Rat', sg13: 'soll', du: 'sollst', pl: 'sollen', ihr: 'sollt', praet: 'sollte' },
  { inf: 'möchten', sense: 'Wunsch (höfl.)', sg13: 'möchte', du: 'möchtest', pl: 'möchten', ihr: 'möchtet', praet: 'wollte*' },
];

export function Page3Verbsystem({ showGuides }: PageProps) {
  return (
    <A4Sheet
      id="page-3"
      pageNumber={3}
      title="Verbsystem & Zeitformen"
      subtitle="Present, Auxiliaries, Modals, Perfect & Prefixes"
      duplexLabel="Bogen 2 · Vorderseite"
      showGuides={showGuides}
    >
      {/* ZONE A: Präsens Regular Endings + Stem-Vowel Shift Highlight SVG */}
      <section aria-label="Präsens und Vokalwechsel">
        <SectionHeader
          index="3.1"
          title="Präsens & Stammvokalwechsel"
          note="Regelmäßige Endungen · Vokalwechsel nur bei du & er/sie/es"
        />

        <div className="grid grid-cols-[0.92fr_1.08fr] gap-[10px] items-stretch">
          {/* Left: Regular Präsens Endings + Spelling Rules */}
          <div className="flex flex-col justify-between">
            <table className="editorial-table text-[7.3pt] leading-[1.2]">
              <thead>
                <tr>
                  <th style={{ color: 'var(--ink-muted)' }}>Person</th>
                  <th style={{ color: 'var(--sage-ink)' }}>Endung</th>
                  <th style={{ color: 'var(--ink)' }}>machen</th>
                  <th style={{ color: 'var(--ink-muted)' }}>arbeit-en (-t/-d)</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['ich', '-e', 'mache', 'arbeite'],
                  ['du', '-st', 'machst', 'arbeitest (+e)'],
                  ['er / sie / es', '-t', 'macht', 'arbeitet (+e)'],
                  ['wir', '-en', 'machen', 'arbeiten'],
                  ['ihr', '-t', 'macht', 'arbeitet (+e)'],
                  ['sie / Sie', '-en', 'machen', 'arbeiten'],
                ].map(([p, end, ex, spec]) => (
                  <tr key={p}>
                    <th className="font-body font-semibold text-[7.2pt]">{p}</th>
                    <td className="font-mono-tab font-bold" style={{ color: 'var(--sage-ink)' }}>
                      {end}
                    </td>
                    <td>{ex}</td>
                    <td className="text-[6.8pt]" style={{ color: 'var(--ink-secondary)' }}>
                      {spec}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Compact spelling note for -s/-z/-ß */}
            <div
              className="mt-[4px] px-[7px] py-[4px] rounded-[4px] text-[6.8pt] leading-[1.3]"
              style={{ backgroundColor: 'var(--paper-mist)', color: 'var(--ink-secondary)' }}
            >
              <strong style={{ color: 'var(--ink)' }}>Sonderfälle:</strong> Stamm auf{' '}
              <span className="font-mono-tab font-semibold">-t/-d/-chn</span> → <span className="font-mono-tab font-semibold">+e</span>{' '}
              (<em>du redest</em>) · Stamm auf <span className="font-mono-tab font-semibold">-s/-ß/-x/-z</span> →{' '}
              <em>du</em> nur <span className="font-mono-tab font-semibold">-t</span> (<em>du heißt, tanzt</em>).
            </div>
          </div>

          {/* Right: Visual Vowel-Shift Highlight Graphic SVG */}
          <svg
            viewBox="0 0 365 162"
            className="w-full h-auto block"
            role="img"
            aria-label="Vokalwechsel im Präsens nur in der 2. und 3. Person Singular"
          >
            <rect x="0" y="0" width="365" height="162" rx="6" fill="#FFFFFF" stroke="#EAE4DA" strokeWidth="0.9" />

            {/* Column Headers */}
            <text x="12" y="16" fontSize="7.4" fontWeight="700" fill="#646D77" fontFamily="Plus Jakarta Sans, sans-serif">
              Person
            </text>
            <rect x="74" y="4" width="90" height="19" rx="4" fill="#FCECEB" />
            <text x="119" y="16.5" textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#8B2C2B" fontFamily="Plus Jakarta Sans, sans-serif">
              e ➔ i (sprechen)
            </text>

            <rect x="171" y="4" width="90" height="19" rx="4" fill="#EFEBF9" />
            <text x="216" y="16.5" textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#4B397A" fontFamily="Plus Jakarta Sans, sans-serif">
              e ➔ ie (lesen)
            </text>

            <rect x="268" y="4" width="90" height="19" rx="4" fill="#E7F2FA" />
            <text x="313" y="16.5" textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#1B4F72" fontFamily="Plus Jakarta Sans, sans-serif">
              a ➔ ä (fahren)
            </text>

            {/* Row 1: ich (no shift) */}
            <text x="12" y="38" fontSize="8" fill="#646D77" fontFamily="DM Sans, sans-serif">ich</text>
            <text x="119" y="38" textAnchor="middle" fontSize="8.2" fill="#434B54" fontFamily="DM Sans, sans-serif">spreche</text>
            <text x="216" y="38" textAnchor="middle" fontSize="8.2" fill="#434B54" fontFamily="DM Sans, sans-serif">lese</text>
            <text x="313" y="38" textAnchor="middle" fontSize="8.2" fill="#434B54" fontFamily="DM Sans, sans-serif">fahre</text>

            {/* HIGHLIGHT ZONE: ONLY du & er/sie/es shift! */}
            <rect x="6" y="46" width="353" height="46" rx="5" fill="#FDF4DC" stroke="#E2BF6B" strokeWidth="1.2" />
            <text x="12" y="62" fontSize="8.2" fontWeight="800" fill="#7A5108" fontFamily="DM Sans, sans-serif">du</text>
            <text x="119" y="62" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#1F2429" fontFamily="DM Sans, sans-serif">
              spr<tspan fill="#8B2C2B" textDecoration="underline">i</tspan>chst
            </text>
            <text x="216" y="62" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#1F2429" fontFamily="DM Sans, sans-serif">
              l<tspan fill="#4B397A" textDecoration="underline">ie</tspan>st
            </text>
            <text x="313" y="62" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#1F2429" fontFamily="DM Sans, sans-serif">
              f<tspan fill="#1B4F72" textDecoration="underline">ä</tspan>hrst
            </text>

            <line x1="12" y1="69" x2="352" y2="69" stroke="#E2BF6B" strokeWidth="0.6" strokeDasharray="2,2" />

            <text x="12" y="83" fontSize="8.2" fontWeight="800" fill="#7A5108" fontFamily="DM Sans, sans-serif">er/sie/es</text>
            <text x="119" y="83" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#1F2429" fontFamily="DM Sans, sans-serif">
              spr<tspan fill="#8B2C2B" textDecoration="underline">i</tspan>cht
            </text>
            <text x="216" y="83" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#1F2429" fontFamily="DM Sans, sans-serif">
              l<tspan fill="#4B397A" textDecoration="underline">ie</tspan>st
            </text>
            <text x="313" y="83" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#1F2429" fontFamily="DM Sans, sans-serif">
              f<tspan fill="#1B4F72" textDecoration="underline">ä</tspan>hrt
            </text>

            {/* Rows 4-6: wir / ihr / sie (no shift) */}
            <text x="12" y="107" fontSize="8" fill="#646D77" fontFamily="DM Sans, sans-serif">wir / sie</text>
            <text x="119" y="107" textAnchor="middle" fontSize="8.2" fill="#434B54" fontFamily="DM Sans, sans-serif">sprechen</text>
            <text x="216" y="107" textAnchor="middle" fontSize="8.2" fill="#434B54" fontFamily="DM Sans, sans-serif">lesen</text>
            <text x="313" y="107" textAnchor="middle" fontSize="8.2" fill="#434B54" fontFamily="DM Sans, sans-serif">fahren</text>

            <text x="12" y="123" fontSize="8" fill="#646D77" fontFamily="DM Sans, sans-serif">ihr</text>
            <text x="119" y="123" textAnchor="middle" fontSize="8.2" fill="#434B54" fontFamily="DM Sans, sans-serif">sprecht</text>
            <text x="216" y="123" textAnchor="middle" fontSize="8.2" fill="#434B54" fontFamily="DM Sans, sans-serif">lest</text>
            <text x="313" y="123" textAnchor="middle" fontSize="8.2" fill="#434B54" fontFamily="DM Sans, sans-serif">fahrt</text>

            {/* Bottom Key Takeaway Strip */}
            <rect x="6" y="133" width="353" height="23" rx="4" fill="#F3EFE7" />
            <text x="182" y="143.5" textAnchor="middle" fontSize="7.3" fontWeight="700" fill="#7A5108" fontFamily="Plus Jakarta Sans, sans-serif">
              MERKE: Nur du &amp; er/sie/es wechseln den Stammvokal!
            </text>
            <text x="182" y="153" textAnchor="middle" fontSize="6.7" fill="#5C636B" fontFamily="DM Sans, sans-serif">
              Weitere: geben (gibt) · essen (isst) · helfen · nehmen (nimmt) · sehen (sieht) · schlafen (schläft) · laufen (läuft)
            </text>
          </svg>
        </div>
      </section>

      {/* ZONE B: The Big 3 Auxiliaries (sein, haben, werden) */}
      <section aria-label="Die 3 Hilfsverben">
        <SectionHeader
          index="3.2"
          title="Die 3 Hilfsverben: sein · haben · werden"
          note="Präsens & Präteritum · Gesprochen: war & hatte bevorzugt!"
        />

        <table className="editorial-table text-[7.3pt] leading-[1.2]">
          <thead>
            <tr>
              <th className="w-[18%]" style={{ color: 'var(--ink-muted)' }}>
                Verb / Zeitform
              </th>
              <th className="text-center">ich</th>
              <th className="text-center">du</th>
              <th className="text-center">er / sie / es</th>
              <th className="text-center">wir</th>
              <th className="text-center">ihr</th>
              <th className="text-center">sie / Sie</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ backgroundColor: 'rgba(232, 245, 238, 0.45)' }}>
              <th className="font-display font-bold" style={{ color: 'var(--sage-ink)' }}>
                sein <span className="font-body font-normal text-[6.5pt]">(Präs / Prät)</span>
              </th>
              <td className="text-center"><strong>bin</strong> / war</td>
              <td className="text-center"><strong>bist</strong> / warst</td>
              <td className="text-center"><strong>ist</strong> / war</td>
              <td className="text-center"><strong>sind</strong> / waren</td>
              <td className="text-center"><strong>seid</strong> / wart</td>
              <td className="text-center"><strong>sind</strong> / waren</td>
            </tr>
            <tr style={{ backgroundColor: 'rgba(231, 242, 250, 0.45)' }}>
              <th className="font-display font-bold" style={{ color: 'var(--sky-ink)' }}>
                haben <span className="font-body font-normal text-[6.5pt]">(Präs / Prät)</span>
              </th>
              <td className="text-center"><strong>habe</strong> / hatte</td>
              <td className="text-center"><strong>hast</strong> / hattest</td>
              <td className="text-center"><strong>hat</strong> / hatte</td>
              <td className="text-center"><strong>haben</strong> / hatten</td>
              <td className="text-center"><strong>habt</strong> / hattet</td>
              <td className="text-center"><strong>haben</strong> / hatten</td>
            </tr>
            <tr data-a2="true" style={{ backgroundColor: 'rgba(239, 235, 249, 0.38)' }}>
              <th className="font-display font-bold" style={{ color: 'var(--lav-ink)' }}>
                <span className="inline-flex items-center gap-[3px]">
                  werden <A2Badge />
                </span>
              </th>
              <td className="text-center"><strong>werde</strong> / wurde</td>
              <td className="text-center"><strong>wirst</strong> / wurdest</td>
              <td className="text-center"><strong>wird</strong> / wurde</td>
              <td className="text-center"><strong>werden</strong> / wurden</td>
              <td className="text-center"><strong>werdet</strong> / wurdet</td>
              <td className="text-center"><strong>werden</strong> / wurden</td>
            </tr>
          </tbody>
        </table>
        <div
          className="mt-[4px] px-[8px] py-[3px] rounded-[4px] text-[6.9pt] flex items-center justify-between"
          style={{ backgroundColor: 'var(--amber-bg)', color: 'var(--amber-ink)' }}
        >
          <span>
            <strong>Alltags-Tipp:</strong> Im Gespräch nutzt man für <em>sein</em> &amp; <em>haben</em> fast immer{' '}
            <strong>Präteritum</strong> (<em>Ich <strong>war</strong> in Wien · Wir <strong>hatten</strong> Glück</em>).
          </span>
          <span className="font-mono-tab font-semibold shrink-0 ml-2">ich = er/sie/es (war · hatte · wurde)</span>
        </div>
      </section>

      {/* ZONE C: The 6 Modal Verbs */}
      <section aria-label="Die 6 Modalverben">
        <SectionHeader
          index="3.3"
          title="Die 6 Modalverben"
          note="Satzklammer: Modalverb (Pos 2) + Infinitiv (Ende) · ich & er/sie/es ohne Endung!"
        />

        <table className="editorial-table text-[7.3pt] leading-[1.2]">
          <thead>
            <tr>
              <th className="w-[15%]" style={{ color: 'var(--ink)' }}>Infinitiv</th>
              <th className="w-[16%]" style={{ color: 'var(--ink-muted)' }}>Bedeutung</th>
              <th
                className="w-[19%] text-center rounded-t-[4px]"
                style={{ backgroundColor: 'var(--rose-bg)', color: 'var(--rose-ink)' }}
              >
                ich = er/sie/es (Ø!)
              </th>
              <th className="w-[12%] text-center">du</th>
              <th className="w-[13%] text-center">wir / sie·Sie</th>
              <th className="w-[10%] text-center">ihr</th>
              <th
                className="w-[15%] text-center rounded-t-[4px]"
                style={{ backgroundColor: 'var(--lav-bg)', color: 'var(--lav-ink)' }}
                data-a2="true"
              >
                <span className="inline-flex items-center gap-[3px]">
                  Prät. <A2Badge />
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            {MODAL_ROWS.map((row) => (
              <tr key={row.inf}>
                <th className="font-display font-bold">{row.inf}</th>
                <td className="text-[6.9pt]" style={{ color: 'var(--ink-muted)' }}>{row.sense}</td>
                <td
                  className="text-center font-bold"
                  style={{ backgroundColor: 'rgba(252, 236, 235, 0.45)', color: 'var(--rose-ink)' }}
                >
                  {row.sg13}
                </td>
                <td className="text-center">{row.du}</td>
                <td className="text-center">{row.pl}</td>
                <td className="text-center">{row.ihr}</td>
                <td
                  className="text-center font-semibold"
                  style={{ backgroundColor: 'rgba(239, 235, 249, 0.42)', color: 'var(--lav-ink)' }}
                  data-a2="true"
                >
                  {row.praet}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-[2.5px] flex items-center justify-between text-[6.7pt]" style={{ color: 'var(--ink-muted)' }}>
          <span>
            <strong style={{ color: 'var(--rose-ink)' }}>Goldene Modal-Regel:</strong> 1. Person (<em>ich</em>) &amp; 3. Person (<em>er/sie/es</em>) sind identisch und haben <strong>keine Endung</strong>.
          </span>
          <span data-a2="true">
            <strong style={{ color: 'var(--lav-ink)' }}>Präteritum:</strong> ohne Umlaut (*<em>möchten → wollte</em>).
          </span>
        </div>
      </section>

      {/* ZONE D: Perfekt Decision Flow + Partizip II SVG */}
      <section aria-label="Perfekt Entscheidungsbaum und Partizip II">
        <SectionHeader
          index="3.4"
          title="Perfekt — sein vs. haben & Partizip II"
          note="Gesprochene Vergangenheit: Hilfsverb (Pos 2) + Partizip II (Satzende)"
        />

        <svg
          viewBox="0 0 660 154"
          className="w-full h-auto block"
          role="img"
          aria-label="Entscheidungsdiagramm für Perfekt mit sein oder haben und Partizip II Bildung"
        >
          <defs>
            <marker id="arr-p3" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M0,1 L7,4 L0,7 Z" fill="#646D77" />
            </marker>
          </defs>

          {/* LEFT PANEL: sein vs. haben Flowchart */}
          <rect x="0" y="2" width="368" height="150" rx="6" fill="#FFFFFF" stroke="#EAE4DA" strokeWidth="0.9" />
          <text x="12" y="17" fontSize="8.2" fontWeight="700" fill="#1F2429" fontFamily="Plus Jakarta Sans, sans-serif">
            Hilfsverb-Check: sein oder haben?
          </text>

          {/* Decision Diamond/Gate Box */}
          <rect x="12" y="25" width="344" height="39" rx="5" fill="#F3EFE7" stroke="#DDD7CC" strokeWidth="0.9" />
          <text x="184" y="39" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#1F2429" fontFamily="Plus Jakarta Sans, sans-serif">
            Trifft mindestens EINES dieser 3 Kriterien zu?
          </text>
          <text x="184" y="53" textAnchor="middle" fontSize="7.3" fill="#434B54" fontFamily="DM Sans, sans-serif">
            ① Bewegung A ➔ B (gehen, fahren) · ② Zustandswechsel (aufwachen) · ③ sein, bleiben, passieren
          </text>

          {/* Left Branch: JA -> sein */}
          <path d="M98 64 L98 83" stroke="#1E563B" strokeWidth="1.2" markerEnd="url(#arr-p3)" />
          <rect x="82" y="67" width="32" height="12" rx="3" fill="#E8F5EE" />
          <text x="98" y="75.5" textAnchor="middle" fontSize="6.8" fontWeight="800" fill="#1E563B" fontFamily="DM Sans, sans-serif">
            JA
          </text>

          <rect x="12" y="86" width="166" height="58" rx="5" fill="#E8F5EE" stroke="#8CC7A7" strokeWidth="1" />
          <text x="95" y="100" textAnchor="middle" fontSize="9.2" fontWeight="800" fill="#1E563B" fontFamily="Plus Jakarta Sans, sans-serif">
            SEIN + Partizip II
          </text>
          <text x="95" y="114" textAnchor="middle" fontSize="7.3" fill="#1F2429" fontFamily="DM Sans, sans-serif">
            Ich <tspan fontWeight="700" fill="#1E563B">bin</tspan> nach Köln <tspan fontWeight="700">gefahren</tspan>.
          </text>
          <text x="95" y="126" textAnchor="middle" fontSize="7.3" fill="#1F2429" fontFamily="DM Sans, sans-serif">
            Sie <tspan fontWeight="700" fill="#1E563B">ist</tspan> früh <tspan fontWeight="700">aufgewacht</tspan>.
          </text>
          <text x="95" y="138" textAnchor="middle" fontSize="6.8" fill="#1E563B" fontFamily="DM Sans, sans-serif">
            Er <tspan fontWeight="700">ist</tspan> zu Hause <tspan fontWeight="700">geblieben</tspan>.
          </text>

          {/* Right Branch: NEIN -> haben */}
          <path d="M270 64 L270 83" stroke="#1B4F72" strokeWidth="1.2" markerEnd="url(#arr-p3)" />
          <rect x="242" y="67" width="56" height="12" rx="3" fill="#E7F2FA" />
          <text x="270" y="75.5" textAnchor="middle" fontSize="6.8" fontWeight="800" fill="#1B4F72" fontFamily="DM Sans, sans-serif">
            NEIN (~85%)
          </text>

          <rect x="186" y="86" width="170" height="58" rx="5" fill="#E7F2FA" stroke="#8FC1E3" strokeWidth="1" />
          <text x="271" y="100" textAnchor="middle" fontSize="9.2" fontWeight="800" fill="#1B4F72" fontFamily="Plus Jakarta Sans, sans-serif">
            HABEN + Partizip II
          </text>
          <text x="271" y="114" textAnchor="middle" fontSize="7.3" fill="#1F2429" fontFamily="DM Sans, sans-serif">
            Standard für fast alle Verben
          </text>
          <text x="271" y="126" textAnchor="middle" fontSize="7.3" fill="#1F2429" fontFamily="DM Sans, sans-serif">
            + alle Akk.- &amp; reflexiven Verben
          </text>
          <text x="271" y="138" textAnchor="middle" fontSize="7.1" fill="#1B4F72" fontFamily="DM Sans, sans-serif">
            Wir <tspan fontWeight="700">haben</tspan> Deutsch <tspan fontWeight="700">gelernt</tspan>.
          </text>

          {/* RIGHT PANEL: Partizip II 3-Track Builder */}
          <rect x="378" y="2" width="282" height="150" rx="6" fill="#FFFFFF" stroke="#EAE4DA" strokeWidth="0.9" />
          <text x="390" y="17" fontSize="8.2" fontWeight="700" fill="#1F2429" fontFamily="Plus Jakarta Sans, sans-serif">
            Partizip II — Die 3 Bildungs-Muster
          </text>

          {/* Track 1: Regular */}
          <rect x="388" y="26" width="262" height="36" rx="5" fill="#E8F5EE" />
          <text x="396" y="38" fontSize="7.4" fontWeight="700" fill="#1E563B" fontFamily="Plus Jakarta Sans, sans-serif">
            1. Regelmäßig (schwach)
          </text>
          <text x="396" y="53" fontSize="8.2" fontWeight="700" fill="#1F2429" fontFamily="IBM Plex Mono, monospace">
            ge- <tspan fontFamily="DM Sans, sans-serif" fontWeight="400">+ Stamm +</tspan> -t
          </text>
          <text x="536" y="53" fontSize="7.6" fill="#1E563B" fontFamily="DM Sans, sans-serif">
            ➔ <tspan fontWeight="700">gemacht · gekauft</tspan>
          </text>

          {/* Track 2: -ieren & inseparable */}
          <rect x="388" y="68" width="262" height="36" rx="5" fill="#FDF4DC" />
          <text x="396" y="80" fontSize="7.4" fontWeight="700" fill="#7A5108" fontFamily="Plus Jakarta Sans, sans-serif">
            2. Verben auf -ieren &amp; untrennbar
          </text>
          <text x="396" y="95" fontSize="8.2" fontWeight="700" fill="#8B2C2B" fontFamily="IBM Plex Mono, monospace">
            ✗ kein ge- <tspan fill="#1F2429" fontFamily="DM Sans, sans-serif" fontWeight="400">+ Stamm +</tspan> <tspan fill="#7A5108">-t</tspan>
          </text>
          <text x="536" y="95" fontSize="7.6" fill="#7A5108" fontFamily="DM Sans, sans-serif">
            ➔ <tspan fontWeight="700">studiert · bezahlt</tspan>
          </text>

          {/* Track 3: Irregular */}
          <rect x="388" y="110" width="262" height="36" rx="5" fill="#EFEBF9" />
          <text x="396" y="122" fontSize="7.4" fontWeight="700" fill="#4B397A" fontFamily="Plus Jakarta Sans, sans-serif">
            3. Unregelmäßig (stark · oft Vokalwechsel)
          </text>
          <text x="396" y="137" fontSize="8.2" fontWeight="700" fill="#1F2429" fontFamily="IBM Plex Mono, monospace">
            ge- <tspan fontFamily="DM Sans, sans-serif" fontWeight="400">+ Stamm* +</tspan> -en
          </text>
          <text x="526" y="137" fontSize="7.5" fill="#4B397A" fontFamily="DM Sans, sans-serif">
            ➔ <tspan fontWeight="700">gesprochen · gefahren</tspan>
          </text>
        </svg>
      </section>

      {/* ZONE E: Separable vs. Inseparable Prefix Split-Track SVG */}
      <section aria-label="Trennbare und untrennbare Präfixe">
        <SectionHeader
          index="3.5"
          title="Trennbare vs. untrennbare Präfixe"
          note="Betonung entscheidet über Trennung und -ge- im Perfekt"
        />

        <svg
          viewBox="0 0 660 122"
          className="w-full h-auto block"
          role="img"
          aria-label="Vergleich von trennbaren und untrennbaren Verbpräfixen im Satz und im Perfekt"
        >
          <defs>
            <marker id="arr-lav" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M0,1 L7,4 L0,7 Z" fill="#4B397A" />
            </marker>
          </defs>

          {/* TOP TRACK: TRENNBAR (Separable — Stressed) */}
          <rect x="0" y="2" width="660" height="58" rx="6" fill="#EFEBF9" />
          <text x="12" y="16" fontSize="8.4" fontWeight="800" fill="#4B397A" fontFamily="Plus Jakarta Sans, sans-serif">
            TRENNBAR · Präfix BETONT (spaltet sich ab ➔ Satzende)
          </text>
          <text x="12" y="29" fontSize="7.4" fontWeight="600" fill="#4B397A" fontFamily="IBM Plex Mono, monospace">
            ab- · an- · auf- · aus- · ein- · mit- · nach- · vor- · weg- · zu- · zurück-
          </text>

          {/* Visual Split Track Example */}
          <rect x="12" y="35" width="68" height="19" rx="4" fill="#FFFFFF" stroke="#B09EE0" strokeWidth="0.9" />
          <text x="46" y="47.5" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#4B397A" fontFamily="DM Sans, sans-serif">
            auf|stehen
          </text>
          <text x="89" y="47.5" fontSize="8.5" fill="#4B397A">➔</text>

          <rect x="104" y="35" width="320" height="19" rx="4" fill="#FFFFFF" />
          <text x="112" y="47.5" fontSize="8" fill="#1F2429" fontFamily="DM Sans, sans-serif">
            Ich <tspan fontWeight="700" fill="#4B397A">stehe</tspan> jeden Morgen um 7 Uhr{' '}
            <tspan fontWeight="800" fill="#4B397A">auf</tspan>.
          </text>
          {/* Curved split arc from Pos 2 to sentence end */}
          <path d="M138 35 Q215 24 294 35" fill="none" stroke="#4B397A" strokeWidth="1.1" strokeDasharray="3,2" markerEnd="url(#arr-lav)" />

          {/* Perfekt Chip */}
          <rect x="434" y="35" width="214" height="19" rx="4" fill="#FFFFFF" stroke="#B09EE0" strokeWidth="0.8" />
          <text x="541" y="47.5" textAnchor="middle" fontSize="7.6" fill="#1F2429" fontFamily="DM Sans, sans-serif">
            Perfekt (-ge- in der Mitte): <tspan fontWeight="800" fill="#4B397A">auf·ge·standen</tspan>
          </text>

          {/* BOTTOM TRACK: UNTRENNBAR (Inseparable — Unstressed) */}
          <rect x="0" y="66" width="660" height="54" rx="6" fill="#E7F2FA" />
          <text x="12" y="80" fontSize="8.4" fontWeight="800" fill="#1B4F72" fontFamily="Plus Jakarta Sans, sans-serif">
            UNTRENNBAR · Präfix UNBETONT (bleibt fest verbunden · ✗ KEIN ge- im Perfekt!)
          </text>
          <text x="12" y="93" fontSize="7.6" fontWeight="600" fill="#1B4F72" fontFamily="IBM Plex Mono, monospace">
            be- · emp- · ent- · er- · ge- · miss- · ver- · zer-
          </text>

          {/* Glued Track Example */}
          <rect x="12" y="98" width="68" height="17" rx="4" fill="#FFFFFF" stroke="#8FC1E3" strokeWidth="0.9" />
          <text x="46" y="109.5" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#1B4F72" fontFamily="DM Sans, sans-serif">
            ver+stehen
          </text>
          <text x="89" y="109.5" fontSize="8.5" fill="#1B4F72">➔</text>

          <rect x="104" y="98" width="320" height="17" rx="4" fill="#FFFFFF" />
          <text x="112" y="109.5" fontSize="8" fill="#1F2429" fontFamily="DM Sans, sans-serif">
            Ich <tspan fontWeight="800" fill="#1B4F72">verstehe</tspan> die deutsche Grammatik gut.
          </text>

          {/* Perfekt Chip */}
          <rect x="434" y="98" width="214" height="17" rx="4" fill="#FFFFFF" stroke="#8FC1E3" strokeWidth="0.8" />
          <text x="541" y="109.5" textAnchor="middle" fontSize="7.6" fill="#1F2429" fontFamily="DM Sans, sans-serif">
            Perfekt (✗ kein ge-): <tspan fontWeight="800" fill="#1B4F72">verstanden · bezahlt</tspan>
          </text>
        </svg>
      </section>
    </A4Sheet>
  );
}
