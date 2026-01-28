import React from "react";
import { MatrixRainBackground } from "../components/MatrixRainBackground";
import { useFluxPath } from "../store/FluxPathStore";
import { PrinterPanel } from "../panels/PrinterPanel";
import { MMUPanel } from "../panels/MMUPanel";
import { SystemPanel } from "../panels/SystemPanel";
import { JobsPanel } from "../panels/JobsPanel";

export const HybridCockpit: React.FC = () => {
  const { wsStatus } = useFluxPath();

  return (
    <div className="fp-root">
      <MatrixRainBackground />

      <div className="fp-cockpit">
        <header className="fp-header">
          <div className="fp-logo">FluxPath</div>
          <div className="fp-status">
            <span className={`fp-status-indicator fp-status-${wsStatus.toLowerCase()}`} />
            <span className="fp-status-text">WS: {wsStatus}</span>
          </div>
        </header>

        <main className="fp-main">
          <section className="fp-main-panel">
            <h1 className="fp-title">Hybrid Cockpit</h1>
            <p className="fp-subtitle">Cinematic control deck for your printer.</p>
            <div className="fp-main-grid">
              <PrinterPanel />
              <MMUPanel />
            </div>
          </section>

          <aside className="fp-side-panel">
            <div className="fp-side-panel-inner">
              <SystemPanel />
              <JobsPanel />
            </div>
          </aside>
        </main>
      </div>
    </div>
  );
};
