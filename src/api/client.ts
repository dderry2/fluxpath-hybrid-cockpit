const BASE_URL = "http://localhost:8000";

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`);
  if (!res.ok) {
    throw new Error(`Request failed: ${res.status}`);
  }
  return (await res.json()) as T;
}

export interface PrinterTemperature {
  nozzle: number;
  bed: number;
  target_nozzle: number;
  target_bed: number;
}

export interface PrinterState {
  status: string;
  progress: number;
  current_job: string | null;
  temperature: PrinterTemperature;
}

export interface MMUSlot {
  slot: number;
  material: string | null;
  active: boolean;
}

export interface MMUState {
  status: string;
  active_slot: number | null;
  slots: MMUSlot[];
}

export interface SystemInfo {
  hostname: string;
  os: string;
  uptime_seconds: number;
}

export interface Job {
  id: string;
  name: string;
  status: string;
  progress: number;
}

export interface JobQueue {
  jobs: Job[];
}

export const api = {
  health: () => get<{ status: string }>("/health/"),
  version: () => get<{ version: string; name: string }>("/health/version"),
  printerState: () => get<PrinterState>("/printer/state"),
  printerTemperature: () => get<PrinterTemperature>("/printer/temperature"),
  mmuState: () => get<MMUState>("/mmu/state"),
  systemInfo: () => get<SystemInfo>("/system/info"),
  jobQueue: () => get<JobQueue>("/jobs/queue")
};
