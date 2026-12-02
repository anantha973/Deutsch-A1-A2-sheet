/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState, useCallback } from 'react';
import type { A2Mode } from './components/A4Sheet';
import { StudioToolbar } from './components/StudioToolbar';
import { Page1NomenKasus } from './components/pages/Page1NomenKasus';
import { Page2Praepositionen } from './components/pages/Page2Praepositionen';
import { Page3Verbsystem } from './components/pages/Page3Verbsystem';
import { Page4Satzbau } from './components/pages/Page4Satzbau';

// Standard 96dpi pixel equivalent of A4 (210mm x 297mm)
const A4_WIDTH_PX = 793.7;
const A4_HEIGHT_PX = 1122.5;
const SHEET_GAP_PX = 36;

export default function App() {
  const [activePage, setActivePage] = useState<number>(1);
  const [zoom, setZoom] = useState<number>(1);
  const [a2Mode, setA2Mode] = useState<A2Mode>('all');
  const [showGuides, setShowGuides] = useState<boolean>(false);
  const [printTipOpen, setPrintTipOpen] = useState<boolean>(false);

  // Track active page while scrolling
  useEffect(() => {
    const sheets = Array.from(document.querySelectorAll<HTMLElement>('.a4-sheet[data-page]'));
    if (sheets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let bestPage = activePage;
        let maxRatio = 0;
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio > maxRatio) {
            maxRatio = entry.intersectionRatio;
            const num = Number(entry.target.getAttribute('data-page'));
            if (!Number.isNaN(num)) bestPage = num;
          }
        }
        if (maxRatio > 0) {
          setActivePage(bestPage);
        }
      },
      { threshold: [0.25, 0.5, 0.75] }
    );

    sheets.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleJumpToPage = useCallback((page: number) => {
    setActivePage(page);
    const el = document.getElementById(`page-${page}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleTriggerPrint = useCallback(() => {
    setPrintTipOpen(false);
    // Allow React to hide the tip strip cleanly before opening the print dialog
    requestAnimationFrame(() => {
      window.print();
    });
  }, []);

  // Total unscaled stack height (4 A4 sheets + 3 gaps) so scaled wrapper maintains exact scroll height
  const totalUnscaledHeight = A4_HEIGHT_PX * 4 + SHEET_GAP_PX * 3;
  const scaledHeight = totalUnscaledHeight * zoom;
  const scaledWidth = A4_WIDTH_PX * zoom;

  return (
    <div
      className="min-h-screen flex flex-col"
      data-a2-mode={a2Mode}
      style={{ backgroundColor: 'var(--desk)' }}
    >
      <StudioToolbar
        activePage={activePage}
        onJumpToPage={handleJumpToPage}
        zoom={zoom}
        onZoomChange={setZoom}
        a2Mode={a2Mode}
        onA2ModeChange={setA2Mode}
        showGuides={showGuides}
        onToggleGuides={() => setShowGuides((prev) => !prev)}
        printTipOpen={printTipOpen}
        onOpenPrintTip={() => setPrintTipOpen(true)}
        onClosePrintTip={() => setPrintTipOpen(false)}
        onTriggerPrint={handleTriggerPrint}
      />

      {/* Archival Desk Preview Stage (stripped completely in @media print) */}
      <main className="print-canvas-wrapper flex-1 flex flex-col items-center py-8 px-4 overflow-x-auto">
        <div
          className="print-zoom-frame relative"
          style={{
            width: `${scaledWidth}px`,
            height: `${scaledHeight}px`,
          }}
        >
          <div
            className="print-zoom-frame flex flex-col items-center"
            style={{
              gap: `${SHEET_GAP_PX}px`,
              width: `${A4_WIDTH_PX}px`,
              transform: `scale(${zoom})`,
              transformOrigin: 'top left',
            }}
          >
            <Page1NomenKasus showGuides={showGuides} />
            <Page2Praepositionen showGuides={showGuides} />
            <Page3Verbsystem showGuides={showGuides} />
            <Page4Satzbau showGuides={showGuides} />
          </div>
        </div>
      </main>
    </div>
  );
}
