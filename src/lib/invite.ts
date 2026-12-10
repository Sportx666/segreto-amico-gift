import { isNativeApp } from '@/lib/nativeApp';
import { getAuthBaseUrl } from '@/lib/auth-urls';

/** Public join link for an event (same shape the share card on the members tab uses). */
export function buildJoinUrl(joinCode: string): string {
  // Inside the Android/iOS app window.location.origin is not a public URL.
  const base = isNativeApp() ? getAuthBaseUrl() : window.location.origin;
  return `${base}/join/event/${joinCode}`;
}

/** wa.me link with the (already translated) message prefilled. */
export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

interface MessageParams {
  template: string;
  budgetTemplate: string;
  dateTemplate: string;
  name: string;
  url: string;
  budget?: number | null;
  date?: string | null;
  locale?: string;
}

/**
 * Date-only values from the event form are calendar days (`YYYY-MM-DD`), not instants.
 * `new Date('2026-12-24')` is midnight UTC, which formats as the previous day west of UTC.
 */
export function parseInviteDate(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (match) {
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const local = new Date(year, month - 1, day);
    if (local.getFullYear() !== year || local.getMonth() !== month - 1 || local.getDate() !== day) {
      return null;
    }
    return local;
  }
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

/** Fills the translated WhatsApp invite template with event details. */
export function buildInviteMessage({
  template,
  budgetTemplate,
  dateTemplate,
  name,
  url,
  budget,
  date,
  locale = 'it-IT',
}: MessageParams): string {
  let details = '';
  if (budget) details += budgetTemplate.replace('{budget}', String(budget));
  if (date) {
    const parsed = parseInviteDate(date);
    if (parsed) {
      const formatted = parsed.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });
      details += dateTemplate.replace('{date}', formatted);
    }
  }
  return template.replace('{name}', name).replace('{details}', details).replace('{url}', url);
}
