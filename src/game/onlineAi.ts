import type { CoreState, OnlineAiConfig } from "./types";

const API_KEY_SESSION = "echoes-of-fog.ai-key.v1";

function session(): Storage | null {
  try {
    if (typeof sessionStorage === "undefined") return null;
    return sessionStorage;
  } catch {
    return null;
  }
}

export function readApiKey(): string {
  try {
    return session()?.getItem(API_KEY_SESSION) ?? "";
  } catch {
    return "";
  }
}

export function writeApiKey(key: string): void {
  try {
    const s = session();
    if (!s) return;
    if (key.trim()) s.setItem(API_KEY_SESSION, key.trim());
    else s.removeItem(API_KEY_SESSION);
  } catch {
    // 关闭浏览器存储时，在线增强不可用；离线模式不受影响。
  }
}

export function onlineConfigFromState(state: CoreState): OnlineAiConfig {
  return {
    enabled: state.settings.onlineAi,
    baseUrl: state.settings.aiBaseUrl,
    model: state.settings.aiModel,
    apiKey: readApiKey(),
  };
}
