import React from "react";
import { useFluxPath } from "../store/FluxPathStore";

export const SystemPanel: React.FC = () => {
  const { system } = useFluxPath();

  const formatUptime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    return `${hrs}h ${mins}m`;
  };

  return (
    <div className="fp-card fp-card-compact">
      <h2 className="fp-card-title">System</h2>
      {system ? (
        <>
          <div className="fp-row">
            <span>Host</span>
            <span>{system.hostname}</span>
          </div>
          <div className="fp-row">
            <span>OS</span>
            <span>{system.os}</span>
          </div>
          <div className="fp-row">
            <span>Uptime</span>
            <span>{formatUptime(system.uptime_seconds)}</span>
          </div>
        </>
      ) : (
        <p className="fp-muted">No system info yet.</p>
      )}
    </div>
  );
};
