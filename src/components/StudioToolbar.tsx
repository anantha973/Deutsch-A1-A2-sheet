import React from 'react';
import { Printer, ZoomIn, ZoomOut, Ruler, X } from 'lucide-react';
import type { A2Mode } from './A4Sheet';

interface StudioToolbarProps {
  activePage: number;
  onJumpToPage: (page: number) => void;
  zoom: number;
  onZoomChange: (zoom: number) => void;
  a2Mode: A2Mode;
  onA2ModeChange: (mode: A2Mode) => void;
  showGuides: boolean;
  onToggleGuides: () => void;
  printTipOpen: boolean;
  onOpenPrintTip: () => void;
  onClosePrintTip: () => void;
  onTriggerPrint: () => void;
}

const PAGES = [
  { num: 1, label: '01 · Nomen & Kasus' },
  { num: 2, label: '02 · Präpositionen' },
  { num: 3, label: '03 · Verbsystem' },
  { num: 4, label: '04 · Satzbau' },
];

const ZOOM_STEPS = [0.75, 0.9, 1, 1.15, 1.25];

export function StudioToolbar({
  activePage,
  onJumpToPage,
  zoom,
  onZoomChange,
  a2Mode,
  onA2ModeChange,
  showGuides,
  onToggleGuides,
  printTipOpen,
  onOpenPrintTip,
  onClosePrintTip,
  onTriggerPrint,
}: StudioToolbarProps) {
  const stepZoom = (dir: -1 | 1) => {
    const idx = ZOOM_STEPS.findIndex((z) => Math.abs(z - zoom) < 0.02);
    const currentIdx = idx === -1 ? 2 : idx;
    const nextIdx = Math.min(ZOOM_STEPS.length - 1, Math.max(0, currentIdx + dir));
    onZoomChange(ZOOM_STEPS[nextIdx]);
  };

  return (
    <div className="no-print sticky top-0 z-40">
      {/* Primary Top Bar: 3-Zone Editorial Contract */}
      <header
        className="w-full px-6 py-3 flex items-center justify-between gap-8"
        style={{
          backgroundColor: 'rgba(250, 248, 244, 0.95)',
          backdropFilter: 'blur(8px)',
          borderBottom: '1px solid var(--rule)',
        }}
      >
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#page-1"
          onClick={(e) => {
            e.preventDefault();
            onJumpToPage(1);
          }}
          className="font-display text-[15px] font-bold tracking-[-0.02em] whitespace-nowrap shrink-0"
          style={{ color: 'var(--ink)' }}
        >
          Deutsch A1–A2 Grammatik-Kompass
        </a>

        {/* Zone 2: 4 Clean Single-Line Page Jump Links */}
        <nav
          aria-label="Seitenauswahl"
          className="hidden lg:flex items-center gap-6 text-[13px] font-medium"
        >
          {PAGES.map((p) => {
            const isActive = activePage === p.num;
            return (
              <button
                key={p.num}
                type="button"
                onClick={() => onJumpToPage(p.num)}
                className="relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                style={{
                  color: isActive ? 'var(--ink)' : 'var(--ink-muted)',
                  fontWeight: isActive ? 700 : 500,
                }}
              >
                {p.label}
                {isActive && (
                  <span
                    className="absolute left-0 right-0 -bottom-[1px] h-[2px] rounded-full"
                    style={{ backgroundColor: 'var(--ink)' }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onOpenPrintTip}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-[13px] font-display font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            style={{
              backgroundColor: 'var(--ink)',
              color: '#FAF8F4',
            }}
          >
            <Printer className="w-4 h-4" />
            Export A4 PDF
          </button>
        </div>
      </header>

      {/* Secondary Studio Utility Rail (Zoom · A2 Focus · Duplex Guides · Mobile Page Select) */}
      <div
        className="w-full px-6 py-2 flex flex-wrap items-center justify-between gap-4 text-[12px]"
        style={{
          backgroundColor: 'rgba(243, 239, 231, 0.92)',
          backdropFilter: 'blur(8px)',
          borderBottom: '1px solid var(--rule)',
        }}
      >
        {/* Left: Compact Page Switcher on Narrow Screens + Format Spec */}
        <div className="flex items-center gap-3">
          <div className="flex lg:hidden items-center gap-1 p-0.5 rounded-md bg-white/70 border border-[#DDD7CC]">
            {PAGES.map((p) => (
              <button
                key={p.num}
                type="button"
                onClick={() => onJumpToPage(p.num)}
                className="px-2 py-1 rounded text-[11px] font-mono-tab font-semibold cursor-pointer whitespace-nowrap"
                style={{
                  backgroundColor: activePage === p.num ? 'var(--ink)' : 'transparent',
                  color: activePage === p.num ? '#FAF8F4' : 'var(--ink-secondary)',
                }}
              >
                S.{p.num}
              </button>
            ))}
          </div>
          <span
            className="hidden sm:inline text-[12px]"
            style={{ color: 'var(--ink-muted)' }}
          >
            4 × A4 Hochformat · 2 Duplex-Bögen · GoodNotes-Randspalte
          </span>
        </div>

        {/* Right: Workspace Controls */}
        <div className="flex items-center gap-4 flex-wrap">
          {/* A2 Focus Segmented Control */}
          <div className="flex items-center gap-2">
            <span
              className="text-[11px] font-medium whitespace-nowrap"
              style={{ color: 'var(--ink-muted)' }}
            >
              Niveau:
            </span>
            <div
              role="group"
              aria-label="A2 Fokus Modus"
              className="inline-flex items-center p-0.5 rounded-md"
              style={{
                backgroundColor: '#EAE4DA',
              }}
            >
              {(
                [
                  { id: 'all', label: 'A1 + A2' },
                  { id: 'highlight', label: 'A2 hervorheben' },
                  { id: 'dim', label: 'Nur A1 Fokus' },
                ] as const
              ).map((item) => {
                const active = a2Mode === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onA2ModeChange(item.id)}
                    className="px-2.5 py-1 rounded text-[11.5px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    style={{
                      backgroundColor: active ? '#FFFFFF' : 'transparent',
                      color: active ? 'var(--ink)' : 'var(--ink-secondary)',
                      boxShadow: active ? '0 1px 2px rgba(0,0,0,0.06)' : 'none',
                    }}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Duplex Guides Toggle */}
          <button
            type="button"
            onClick={onToggleGuides}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11.5px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            style={{
              backgroundColor: showGuides ? 'var(--sky-bg)' : '#FFFFFF',
              color: showGuides ? 'var(--sky-ink)' : 'var(--ink-secondary)',
              border: `1px solid ${showGuides ? 'var(--sky-stroke)' : 'var(--rule)'}`,
            }}
          >
            <Ruler className="w-3.5 h-3.5" />
            Duplex-Hilfslinien
          </button>

          {/* Zoom Controls */}
          <div
            className="inline-flex items-center rounded-md overflow-hidden"
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid var(--rule)',
            }}
          >
            <button
              type="button"
              onClick={() => stepZoom(-1)}
              aria-label="Verkleinern"
              className="px-2 py-1 hover:bg-[#F3EFE7] transition-colors cursor-pointer"
              style={{ color: 'var(--ink-secondary)' }}
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onZoomChange(1)}
              className="px-2 py-1 font-mono-tab text-[11.5px] font-medium hover:bg-[#F3EFE7] transition-colors cursor-pointer min-w-[46px] text-center"
              style={{
                color: 'var(--ink)',
                borderLeft: '1px solid var(--rule-subtle)',
                borderRight: '1px solid var(--rule-subtle)',
              }}
              title="Auf 100% zurücksetzen"
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              onClick={() => stepZoom(1)}
              aria-label="Vergrößern"
              className="px-2 py-1 hover:bg-[#F3EFE7] transition-colors cursor-pointer"
              style={{ color: 'var(--ink-secondary)' }}
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Non-blocking Print Settings Quick Confirmation Strip */}
      {printTipOpen && (
        <div
          role="region"
          aria-label="PDF Export Einstellungen"
          className="w-full px-6 py-2.5 flex flex-wrap items-center justify-between gap-4 text-[12.5px]"
          style={{
            backgroundColor: 'var(--amber-bg)',
            borderBottom: '1px solid var(--amber-stroke)',
            color: 'var(--amber-ink)',
          }}
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <strong className="font-display font-bold">
              Perfekter 4-Seiten A4-PDF-Export:
            </strong>
            <span>1. Papierformat: <strong>A4</strong></span>
            <span>2. Ränder: <strong>Keine (None)</strong></span>
            <span>3. <strong>Hintergrundgrafiken</strong> aktivieren</span>
            <span>4. Duplexdruck: <strong>Lange Kante wenden</strong></span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onTriggerPrint}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-[12px] font-display font-semibold cursor-pointer whitespace-nowrap"
              style={{
                backgroundColor: 'var(--ink)',
                color: '#FAF8F4',
              }}
            >
              <Printer className="w-3.5 h-3.5" />
              Jetzt drucken / PDF speichern
            </button>
            <button
              type="button"
              onClick={onClosePrintTip}
              aria-label="Hinweis schließen"
              className="p-1.5 rounded-md hover:bg-black/5 cursor-pointer"
              style={{ color: 'var(--amber-ink)' }}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
