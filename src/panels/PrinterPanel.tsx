import React from "react";
import { useFluxPath } from "../store/FluxPathStore";

export const PrinterPanel: React.FC = () => {
  const { printer } = useFluxPath();

  return (
    <div className="fp-card">
      <h2 className="fp-card-title">Printer</h2>
      {printer ? (
        <>
          <div className="fp-row">
            <span>Status</span>
            <span className="fp-pill">{printer.status}</span>
          </div>

          <div className="fp-row">
            <span>Progress</span>
            <span>{(printer.progress * 100).toFixed(1)}%</span>
          </div>

          <div className="fp-row">
            <span>Nozzle</span>
            <span>
              {printer.temperature.nozzle.toFixed(1)} C /{" "}
              {printer.temperature.target_nozzle.toFixed(1)} C
            </span>
          </div>

          <div className="fp-row">
            <span>Bed</span>
            <span>
              {printer.temperature.bed.toFixed(1)} C /{" "}
              {printer.temperature.target_bed.toFixed(1)} C
            </span>
          </div>
        </>
      ) : (
        <p className="fp-muted">No printer data yet.</p>
      )}
    </div>
  );
};
