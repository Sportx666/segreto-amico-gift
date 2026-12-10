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
    const parsed = new Date(date);
    if (!Number.isNaN(parsed.getTime())) {
      const formatted = parsed.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });
      details += dateTemplate.replace('{date}', formatted);
    }
  }
  return template.replace('{name}', name).replace('{details}', details).replace('{url}', url);
}
