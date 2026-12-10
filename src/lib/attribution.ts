/**
 * First-touch marketing attribution.
 *
 * On landing we read utm_source / utm_medium / utm_campaign / utm_content and the
 * *presence* of fbclid (never the click id itself) and keep them in localStorage
 * for 30 days. First touch wins: once something is stored and still valid it is
 * not overwritten. The values are later attached to Plausible events and saved in
 * the Supabase auth user metadata at signup (no database schema change needed).
 */

const STORAGE_KEY = 'as_attribution_v1';
export const ATTRIBUTION_TTL_MS = 30 * 24 * 60 * 60 * 1000;

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'] as const;
type UtmKey = (typeof UTM_KEYS)[number];

export interface Attribution {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  /** true when the landing URL carried an fbclid (Meta click). The id itself is not stored. */
  fbclid?: boolean;
  landing_path?: string;
  /** Epoch ms of the first touch. */
  ts: number;
}

const MAX_VALUE_LENGTH = 100;

function clean(value: string | null): string | undefined {
  if (!value) return undefined;
  // eslint-disable-next-line no-control-regex
  const v = value.replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, MAX_VALUE_LENGTH);
  return v || undefined;
}

function readStorage(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

/** Returns the stored first-touch attribution if it exists and is younger than 30 days. */
export function getAttribution(now: number = Date.now()): Attribution | null {
  const raw = readStorage();
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Attribution;
    if (!parsed || typeof parsed.ts !== 'number') return null;
    if (now - parsed.ts > ATTRIBUTION_TTL_MS) return null;
    return parsed;
  } catch {
    return null;
  }
}

/**
 * Reads the landing URL and stores first-touch attribution when the URL has any
 * campaign parameters and there is no valid attribution yet.
 */
export function captureAttribution(
  search: string = typeof window !== 'undefined' ? window.location.search : '',
  pathname: string = typeof window !== 'undefined' ? window.location.pathname : '/',
  now: number = Date.now()
): Attribution | null {
  const existing = getAttribution(now);
  if (existing) return existing;

  const params = new URLSearchParams(search);
  const found: Attribution = { ts: now };
  let hasAny = false;

  for (const key of UTM_KEYS) {
    const value = clean(params.get(key));
    if (value) {
      found[key as UtmKey] = value;
      hasAny = true;
    }
  }
  if (params.has('fbclid')) {
    found.fbclid = true;
    hasAny = true;
  }
  if (!hasAny) return null;

  found.landing_path = pathname.slice(0, MAX_VALUE_LENGTH);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(found));
  } catch {
    // storage unavailable (private mode): attribution is simply not kept
  }
  return found;
}

/** Plausible-friendly props (strings only, empty values omitted). */
export function attributionProps(attribution: Attribution | null = getAttribution()): Record<string, string> {
  if (!attribution) return {};
  const props: Record<string, string> = {};
  for (const key of UTM_KEYS) {
    const v = attribution[key];
    if (v) props[key] = v;
  }
  if (attribution.fbclid) props.fbclid = 'yes';
  return props;
}

/** Object saved in Supabase auth user_metadata (key: `attribution`). */
export function attributionMetadata(
  attribution: Attribution | null = getAttribution()
): Record<string, string | boolean> | null {
  if (!attribution) return null;
  const data: Record<string, string | boolean> = { ...attributionProps(attribution) };
  if (attribution.fbclid) data.fbclid = true;
  if (attribution.landing_path) data.landing_path = attribution.landing_path;
  data.first_touch_at = new Date(attribution.ts).toISOString();
  return data;
}
