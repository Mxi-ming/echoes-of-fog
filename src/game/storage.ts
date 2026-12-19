import { sanitizeCoreState } from "./state";
import type { CoreState } from "./types";

export const SAVE_KEY = "echoes-of-fog.save.v1";
export const SAVE_VERSION = 1;

function getStorage(): Storage | null {
  try {
    if (typeof localStorage === "undefined") return null;
    return localStorage;
  } catch {
    return null;
  }
}

export function loadCoreFromStorage(): CoreState | null {
  const storage = getStorage();
  if (!storage) return null;
  try {
    const raw = storage.getItem(SAVE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    const envelope = parsed as { version?: unknown; core?: unknown };
    if (envelope.version !== SAVE_VERSION || !envelope.core) return null;
    return sanitizeCoreState(envelope.core);
  } catch {
    return null;
  }
}

export function saveCoreToStorage(state: CoreState): boolean {
  const storage = getStorage();
  if (!storage) return false;
  try {
    storage.setItem(SAVE_KEY, JSON.stringify({ version: SAVE_VERSION, core: state }));
    return true;
  } catch {
    return false;
  }
}

export function clearSavedRun(): void {
  try {
    getStorage()?.removeItem(SAVE_KEY);
  } catch {
    // 忽略不可用存储；内存进度仍在。
  }
}
