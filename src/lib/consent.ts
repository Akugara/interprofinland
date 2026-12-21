// Cookie consent storage. Only strictly necessary storage is used unless the
// visitor opts in; any future analytics or third-party embed must check
// `hasConsent()` before loading.
export const CONSENT_KEY = "ipf-cookie-consent";
export const CONSENT_EVENT = "ipf-consent-change";
export const OPEN_SETTINGS_EVENT = "ipf-open-cookie-settings";
export const CONSENT_VERSION = 1;

export type ConsentChoice = {
  version: number;
  analytics: boolean;
  timestamp: string;
};

export function readConsentRaw(): string | null {
  try {
    return window.localStorage.getItem(CONSENT_KEY);
  } catch {
    return null;
  }
}

export function parseConsent(raw: string | null): ConsentChoice | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<ConsentChoice>;
    if (parsed.version !== CONSENT_VERSION || typeof parsed.analytics !== "boolean") {
      return null;
    }
    return parsed as ConsentChoice;
  } catch {
    return null;
  }
}

export function saveConsent(analytics: boolean) {
  const choice: ConsentChoice = {
    version: CONSENT_VERSION,
    analytics,
    timestamp: new Date().toISOString(),
  };
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(choice));
  } catch {
    // Storage unavailable: the choice simply applies to this page view.
  }
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

export function hasConsent(category: "analytics"): boolean {
  return parseConsent(readConsentRaw())?.[category] === true;
}
