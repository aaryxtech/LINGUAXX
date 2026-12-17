export type HistoryToolId =
  | "translator"
  | "grammar"
  | "rewrite"
  | "transliteration";

export interface RecentHistoryMeta {
  sourceLang?: string;
  targetLang?: string;
  detectedLanguage?: string;
  romanization?: string;
  notes?: string;
  language?: string;
  summary?: string;
  style?: string;
  length?: string;
  toneSummary?: string;
  alternatives?: string[];
  scriptId?: string;
  direction?: "to-native" | "to-latin";
  phoneticGuide?: string;
}

export interface RecentHistoryItem {
  id: string;
  tool: HistoryToolId;
  title: string;
  inputText: string;
  outputText: string;
  meta?: RecentHistoryMeta;
  timestamp: number;
}

const UNIFIED_HISTORY_KEY = "linguax_recent_history_v1";
const LEGACY_TRANSLATOR_KEY = "linguax_translator_history_v1";
const DRAFT_PREFIX = "linguax_draft_v1_";
const MAX_HISTORY_ITEMS = 40;
export const HISTORY_UPDATED_EVENT = "linguax-history-updated";

function notifyHistoryUpdated() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(HISTORY_UPDATED_EVENT));
  }
}

export function loadAllHistory(): RecentHistoryItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(UNIFIED_HISTORY_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed as RecentHistoryItem[];
      }
    }

    // One-time migration from legacy translator-only history if present
    const legacyRaw = localStorage.getItem(LEGACY_TRANSLATOR_KEY);
    if (legacyRaw) {
      const legacy = JSON.parse(legacyRaw);
      if (Array.isArray(legacy) && legacy.length > 0) {
        const migrated: RecentHistoryItem[] = legacy.map((item) => ({
          id: String(item.id || Date.now()),
          tool: "translator",
          title: `${item.sourceLang || "Auto"} → ${item.targetLang || "Target"}`,
          inputText: String(item.sourceText || ""),
          outputText: String(item.translatedText || ""),
          meta: {
            sourceLang: item.sourceLang,
            targetLang: item.targetLang,
            detectedLanguage: item.sourceLang,
          },
          timestamp: Number(item.timestamp) || Date.now(),
        }));
        localStorage.setItem(UNIFIED_HISTORY_KEY, JSON.stringify(migrated));
        return migrated;
      }
    }
  } catch {
    // Ignore storage read errors
  }
  return [];
}

export function addHistoryItem(
  entry: Omit<RecentHistoryItem, "id" | "timestamp">
): RecentHistoryItem[] {
  const item: RecentHistoryItem = {
    ...entry,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: Date.now(),
  };
  const current = loadAllHistory();
  const next = [item, ...current].slice(0, MAX_HISTORY_ITEMS);
  try {
    localStorage.setItem(UNIFIED_HISTORY_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage write errors
  }
  notifyHistoryUpdated();
  return next;
}

export function removeHistoryItem(id: string): RecentHistoryItem[] {
  const next = loadAllHistory().filter((item) => item.id !== id);
  try {
    localStorage.setItem(UNIFIED_HISTORY_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage write errors
  }
  notifyHistoryUpdated();
  return next;
}

export function clearAllHistory(): void {
  try {
    localStorage.removeItem(UNIFIED_HISTORY_KEY);
    localStorage.removeItem(LEGACY_TRANSLATOR_KEY);
  } catch {
    // Ignore storage errors
  }
  notifyHistoryUpdated();
}

export function clearToolHistory(tool: HistoryToolId): RecentHistoryItem[] {
  const next = loadAllHistory().filter((item) => item.tool !== tool);
  try {
    localStorage.setItem(UNIFIED_HISTORY_KEY, JSON.stringify(next));
    if (tool === "translator") {
      localStorage.removeItem(LEGACY_TRANSLATOR_KEY);
    }
  } catch {
    // Ignore storage errors
  }
  notifyHistoryUpdated();
  return next;
}

export function loadDraft<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(`${DRAFT_PREFIX}${key}`);
    if (!raw) return fallback;
    return { ...fallback, ...(JSON.parse(raw) as Partial<T>) };
  } catch {
    return fallback;
  }
}

export function saveDraft<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(`${DRAFT_PREFIX}${key}`, JSON.stringify(value));
  } catch {
    // Ignore storage errors
  }
}
