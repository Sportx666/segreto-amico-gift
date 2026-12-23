import { normalizeExternalUrl } from './url';
import { withAffiliateTag } from './amazon';

export function prepareManualWishlistItem(input: { title: string; url: string; notes: string }) {
  const title = input.title.trim();
  const raw = input.url.trim();
  const url = raw ? normalizeExternalUrl(raw) : null;
  if (raw && !url) return { ok: false as const, error: 'invalid_url' as const };
  if (!title && !url) return { ok: false as const, error: 'missing_content' as const };
  return {
    ok: true as const,
    item: {
      title,
      raw_url: url,
      affiliate_url: url ? withAffiliateTag(url) : null,
      asin: url?.match(/\/dp\/([A-Z0-9]{10})/)?.[1] || null,
      notes: input.notes.trim() || null,
    },
  };
}