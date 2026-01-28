import React, { createContext, useContext, useEffect, useState } from "react";
import { api, PrinterState, MMUState, SystemInfo, JobQueue } from "../api/client";

type SocketStatus = "DISCONNECTED" | "CONNECTING" | "CONNECTED" | "ERROR";

interface FluxPathContextValue {
  printer: PrinterState | null;
  mmu: MMUState | null;
  system: SystemInfo | null;
  jobs: JobQueue | null;
  wsStatus: SocketStatus;
}

const FluxPathContext = createContext<FluxPathContextValue | undefined>(undefined);

export const FluxPathProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [printer, setPrinter] = useState<PrinterState | null>(null);
  const [mmu, setMMU] = useState<MMUState | null>(null);
  const [system, setSystem] = useState<SystemInfo | null>(null);
  const [jobs, setJobs] = useState<JobQueue | null>(null);
  const [wsStatus, setWsStatus] = useState<SocketStatus>("DISCONNECTED");

  useEffect(() => {
    let cancelled = false;

    const fetchInitial = async () => {
      try {
        const [ps, ms, si, jq] = await Promise.all([
          api.printerState(),
          api.mmuState(),
          api.systemInfo(),
          api.jobQueue()
        ]);
        if (!cancelled) {
          setPrinter(ps);
          setMMU(ms);
          setSystem(si);
          setJobs(jq);
        }
      } catch {
        // ignore for now
      }
    };

    fetchInitial();

    const interval = setInterval(() => {
      api.systemInfo()
        .then((si) => {
          if (!cancelled) setSystem(si);
        })
        .catch(() => {});
    }, 5000);

    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    const url = "ws://localhost:8000/ws/printer";
    setWsStatus("CONNECTING");
    const ws = new WebSocket(url);

    ws.onopen = () => {
      setWsStatus("CONNECTED");
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === "printer_state") {
          setPrinter((prev) => {
            return {
              status: data.status,
              progress: data.progress,
              current_job: prev?.current_job ?? null,
              temperature: {
                nozzle: data.temperature.nozzle,
                bed: data.temperature.bed,
                target_nozzle: data.temperature.target_nozzle,
                target_bed: data.temperature.target_bed
              }
            };
          });
        }
      } catch {
        // ignore malformed messages
      }
    };

    ws.onerror = () => {
      setWsStatus("ERROR");
    };

    ws.onclose = () => {
      setWsStatus("DISCONNECTED");
    };

    return () => {
      ws.close();
    };
  }, []);

  const value: FluxPathContextValue = {
    printer,
    mmu,
    system,
    jobs,
    wsStatus
  };

  return <FluxPathContext.Provider value={value}>{children}</FluxPathContext.Provider>;
};

export const useFluxPath = (): FluxPathContextValue => {
  const ctx = useContext(FluxPathContext);
  if (!ctx) {
    throw new Error("useFluxPath must be used within a FluxPathProvider");
  }
  return ctx;
};
