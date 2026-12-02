import React from 'react';

export type A2Mode = 'all' | 'highlight' | 'dim';

interface A4SheetProps {
  id: string;
  pageNumber: 1 | 2 | 3 | 4;
  title: string;
  subtitle: string;
  duplexLabel: string;
  showGuides: boolean;
  children: React.ReactNode;
}

export function A2Badge({ className = '' }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center px-[4px] py-[0.5px] rounded-[3px] text-[6.5pt] font-display font-bold tracking-wide align-middle leading-[1.2] ${className}`}
      style={{
        backgroundColor: 'var(--lav-bg)',
        color: 'var(--lav-ink)',
        border: '0.5px solid var(--lav-stroke)',
      }}
    >
      A2
    </span>
  );
}

export function SectionHeader({
  index,
  title,
  note,
  isA2 = false,
}: {
  index: string;
  title: string;
  note?: string;
  isA2?: boolean;
}) {
  return (
    <div
      className="flex items-baseline justify-between pb-[3px] mb-[6px]"
      style={{ borderBottom: '0.75px solid var(--rule)' }}
    >
      <div className="flex items-baseline gap-[5px]">
        <span
          className="font-mono-tab text-[7.5pt] font-semibold"
          style={{ color: 'var(--ink-muted)' }}
        >
          {index}
        </span>
        <h2
          className="font-display text-[9.6pt] font-bold tracking-[-0.015em] leading-none"
          style={{ color: 'var(--ink)' }}
        >
          {title}
        </h2>
        {isA2 && <A2Badge className="ml-[2px]" />}
      </div>
      {note && (
        <span
          className="text-[7pt] font-medium"
          style={{ color: 'var(--ink-muted)' }}
        >
          {note}
        </span>
      )}
    </div>
  );
}

export function A4Sheet({
  id,
  pageNumber,
  title,
  subtitle,
  duplexLabel,
  showGuides,
  children,
}: A4SheetProps) {
  const isRecto = pageNumber % 2 === 1;
  const folio = `0${pageNumber} / 04`;

  return (
    <section
      id={id}
      data-page={pageNumber}
      aria-label={`Seite ${pageNumber}: ${title}`}
      className="a4-sheet flex"
      style={{
        paddingTop: '7.5mm',
        paddingBottom: '6.5mm',
        paddingLeft: isRecto ? '10mm' : '6mm',
        paddingRight: isRecto ? '6mm' : '10mm',
      }}
    >
      {/* Optional Non-Printing Duplex Alignment Guides */}
      {showGuides && (
        <div
          aria-hidden="true"
          className="no-print pointer-events-none absolute inset-0 z-20"
        >
          {/* Binding gutter guide */}
          <div
            className="absolute top-0 bottom-0"
            style={{
              left: isRecto ? '10mm' : 'auto',
              right: isRecto ? 'auto' : '10mm',
              width: '0px',
              borderLeft: '1px dashed rgba(27, 79, 114, 0.45)',
            }}
          />
          <span
            className="absolute top-[2mm] text-[6.5pt] font-mono-tab px-1 rounded"
            style={{
              left: isRecto ? '1.5mm' : 'auto',
              right: isRecto ? 'auto' : '1.5mm',
              color: '#1B4F72',
              backgroundColor: 'rgba(231, 242, 250, 0.85)',
            }}
          >
            Bindung 10mm
          </span>
          {/* GoodNotes margin guide */}
          <div
            className="absolute top-0 bottom-0"
            style={{
              right: isRecto ? '21mm' : 'auto',
              left: isRecto ? 'auto' : '21mm',
              width: '0px',
              borderLeft: '1px dashed rgba(122, 81, 8, 0.4)',
            }}
          />
        </div>
      )}

      {/* Verso (Pages 2 & 4): Outer-Left GoodNotes Margin Strip */}
      {!isRecto && (
        <aside
          aria-label="Notizen Randspalte"
          className="goodnotes-rail shrink-0 flex flex-col justify-between items-center mr-[3.5mm] py-[2mm]"
          style={{
            width: '13.5mm',
            borderRight: '0.75px solid var(--rule-subtle)',
          }}
        >
          <span
            className="font-display text-[6pt] font-semibold tracking-[0.14em] uppercase"
            style={{
              color: '#A59E92',
              writingMode: 'vertical-rl',
              transform: 'rotate(180deg)',
            }}
          >
            Notizen · GoodNotes
          </span>
          <span
            className="font-mono-tab text-[6pt]"
            style={{ color: '#B3ACA0' }}
          >
            S.{pageNumber}
          </span>
        </aside>
      )}

      {/* Main Content Canvas (177mm exact width, 283mm exact height) */}
      <div className="flex-1 flex flex-col justify-between min-w-0 h-full">
        {/* Editorial Mirrored Masthead */}
        <header
          className="shrink-0 pb-[5px] mb-[6px]"
          style={{ borderBottom: '1px solid #C8C0B2' }}
        >
          {isRecto ? (
            <div className="flex items-end justify-between gap-3">
              <div>
                <div
                  className="font-display text-[6.5pt] font-bold tracking-[0.12em] uppercase leading-none mb-[2.5px]"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  DEUTSCH A1 • A2 GRAMMATIK-KOMPASS
                </div>
                <h1
                  className="font-display text-[14pt] font-extrabold tracking-[-0.025em] leading-[1.08]"
                  style={{ color: 'var(--ink)' }}
                >
                  {title}
                </h1>
              </div>
              <div className="text-right shrink-0">
                <div
                  className="font-mono-tab text-[10pt] font-semibold leading-none"
                  style={{ color: 'var(--ink)' }}
                >
                  {folio}
                </div>
                <div
                  className="text-[6.6pt] mt-[2px]"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {duplexLabel} · {subtitle}
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-end justify-between gap-3">
              <div className="text-left shrink-0">
                <div
                  className="font-mono-tab text-[10pt] font-semibold leading-none"
                  style={{ color: 'var(--ink)' }}
                >
                  {folio}
                </div>
                <div
                  className="text-[6.6pt] mt-[2px]"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {duplexLabel} · {subtitle}
                </div>
              </div>
              <div className="text-right">
                <div
                  className="font-display text-[6.5pt] font-bold tracking-[0.12em] uppercase leading-none mb-[2.5px]"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  DEUTSCH A1 • A2 GRAMMATIK-KOMPASS
                </div>
                <h1
                  className="font-display text-[14pt] font-extrabold tracking-[-0.025em] leading-[1.08]"
                  style={{ color: 'var(--ink)' }}
                >
                  {title}
                </h1>
              </div>
            </div>
          )}
        </header>

        {/* Page Body */}
        <div className="flex-1 flex flex-col justify-between min-h-0">
          {children}
        </div>

        {/* Mirrored Duplex Running Footer with Semantic Color Legend */}
        <footer
          className="shrink-0 pt-[4px] mt-[5px] flex items-center justify-between text-[6.4pt]"
          style={{
            borderTop: '0.75px solid var(--rule)',
            color: 'var(--ink-muted)',
          }}
        >
          {isRecto ? (
            <>
              <div className="flex items-center gap-[9px]">
                <span className="inline-flex items-center gap-[3px]">
                  <span
                    className="inline-block w-[7px] h-[7px] rounded-[2px]"
                    style={{
                      backgroundColor: 'var(--sky-bg)',
                      border: '0.75px solid var(--sky-stroke)',
                    }}
                  />
                  <strong style={{ color: 'var(--sky-ink)' }}>Mask / Dativ</strong>
                </span>
                <span className="inline-flex items-center gap-[3px]">
                  <span
                    className="inline-block w-[7px] h-[7px] rounded-[2px]"
                    style={{
                      backgroundColor: 'var(--rose-bg)',
                      border: '0.75px solid var(--rose-stroke)',
                    }}
                  />
                  <strong style={{ color: 'var(--rose-ink)' }}>Fem / Akk</strong>
                </span>
                <span className="inline-flex items-center gap-[3px]">
                  <span
                    className="inline-block w-[7px] h-[7px] rounded-[2px]"
                    style={{
                      backgroundColor: 'var(--sage-bg)',
                      border: '0.75px solid var(--sage-stroke)',
                    }}
                  />
                  <strong style={{ color: 'var(--sage-ink)' }}>Neutrum</strong>
                </span>
                <span className="inline-flex items-center gap-[3px]">
                  <span
                    className="inline-block w-[7px] h-[7px] rounded-[2px]"
                    style={{
                      backgroundColor: 'var(--amber-bg)',
                      border: '0.75px solid var(--amber-stroke)',
                    }}
                  />
                  <strong style={{ color: 'var(--amber-ink)' }}>Pl / Tipp</strong>
                </span>
                <span className="inline-flex items-center gap-[3px]">
                  <span
                    className="inline-block w-[7px] h-[7px] rounded-[2px]"
                    style={{
                      backgroundColor: 'var(--lav-bg)',
                      border: '0.75px solid var(--lav-stroke)',
                    }}
                  />
                  <strong style={{ color: 'var(--lav-ink)' }}>Wechsel / A2</strong>
                </span>
              </div>
              <span className="font-mono-tab">
                Seite {pageNumber} von 4 · {duplexLabel}
              </span>
            </>
          ) : (
            <>
              <span className="font-mono-tab">
                Seite {pageNumber} von 4 · {duplexLabel}
              </span>
              <div className="flex items-center gap-[9px]">
                <span className="inline-flex items-center gap-[3px]">
                  <span
                    className="inline-block w-[7px] h-[7px] rounded-[2px]"
                    style={{
                      backgroundColor: 'var(--sky-bg)',
                      border: '0.75px solid var(--sky-stroke)',
                    }}
                  />
                  <strong style={{ color: 'var(--sky-ink)' }}>Mask / Dativ</strong>
                </span>
                <span className="inline-flex items-center gap-[3px]">
                  <span
                    className="inline-block w-[7px] h-[7px] rounded-[2px]"
                    style={{
                      backgroundColor: 'var(--rose-bg)',
                      border: '0.75px solid var(--rose-stroke)',
                    }}
                  />
                  <strong style={{ color: 'var(--rose-ink)' }}>Fem / Akk</strong>
                </span>
                <span className="inline-flex items-center gap-[3px]">
                  <span
                    className="inline-block w-[7px] h-[7px] rounded-[2px]"
                    style={{
                      backgroundColor: 'var(--sage-bg)',
                      border: '0.75px solid var(--sage-stroke)',
                    }}
                  />
                  <strong style={{ color: 'var(--sage-ink)' }}>Neutrum</strong>
                </span>
                <span className="inline-flex items-center gap-[3px]">
                  <span
                    className="inline-block w-[7px] h-[7px] rounded-[2px]"
                    style={{
                      backgroundColor: 'var(--amber-bg)',
                      border: '0.75px solid var(--amber-stroke)',
                    }}
                  />
                  <strong style={{ color: 'var(--amber-ink)' }}>Pl / Tipp</strong>
                </span>
                <span className="inline-flex items-center gap-[3px]">
                  <span
                    className="inline-block w-[7px] h-[7px] rounded-[2px]"
                    style={{
                      backgroundColor: 'var(--lav-bg)',
                      border: '0.75px solid var(--lav-stroke)',
                    }}
                  />
                  <strong style={{ color: 'var(--lav-ink)' }}>Wechsel / A2</strong>
                </span>
              </div>
            </>
          )}
        </footer>
      </div>

      {/* Recto (Pages 1 & 3): Outer-Right GoodNotes Margin Strip */}
      {isRecto && (
        <aside
          aria-label="Notizen Randspalte"
          className="goodnotes-rail shrink-0 flex flex-col justify-between items-center ml-[3.5mm] py-[2mm]"
          style={{
            width: '13.5mm',
            borderLeft: '0.75px solid var(--rule-subtle)',
          }}
        >
          <span
            className="font-display text-[6pt] font-semibold tracking-[0.14em] uppercase"
            style={{
              color: '#A59E92',
              writingMode: 'vertical-rl',
            }}
          >
            Notizen · GoodNotes
          </span>
          <span
            className="font-mono-tab text-[6pt]"
            style={{ color: '#B3ACA0' }}
          >
            S.{pageNumber}
          </span>
        </aside>
      )}
    </section>
  );
}
