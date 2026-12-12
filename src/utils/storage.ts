export function safeLoadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function safeSaveJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Handle QuotaExceededError gracefully without crashing
    try {
      if (key === "polyglot_bn_lesson_cache" && typeof value === "object" && value !== null) {
        const entries = Object.entries(value as Record<string, unknown>);
        const trimmed = Object.fromEntries(entries.slice(-15));
        localStorage.setItem(key, JSON.stringify(trimmed));
      }
    } catch {
      // Ignore storage write failure
    }
  }
}

export function safeGetItem(key: string, fallback = ""): string {
  try {
    return localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
}

export function safeSetItem(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Ignore storage write failure
  }
}
