import React from "react";
import { useFluxPath } from "../store/FluxPathStore";

export const MMUPanel: React.FC = () => {
  const { mmu } = useFluxPath();

  return (
    <div className="fp-card">
      <h2 className="fp-card-title">MMU</h2>
      {mmu ? (
        <>
          <div className="fp-row">
            <span>Status</span>
            <span className="fp-pill">{mmu.status}</span>
          </div>
          <div className="fp-row">
            <span>Active Slot</span>
            <span>{mmu.active_slot ?? "-"}</span>
          </div>
          <div className="fp-slot-list">
            {mmu.slots.map((slot) => (
              <div
                key={slot.slot}
                className={`fp-slot ${slot.active ? "fp-slot-active" : ""}`}
              >
                <span>Slot {slot.slot}</span>
                <span>{slot.material ?? "Empty"}</span>
              </div>
            ))}
          </div>
        </>
      ) : (
        <p className="fp-muted">No MMU data yet.</p>
      )}
    </div>
  );
};
