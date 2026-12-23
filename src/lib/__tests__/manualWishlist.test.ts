import { describe, expect, it } from 'vitest';
import { prepareManualWishlistItem } from '../manualWishlist';

describe('manual wishlist entry', () => {
  it('allows a title without a URL', () => {
    const result = prepareManualWishlistItem({ title: ' A warm scarf ', url: ' ', notes: '' });
    expect(result).toEqual({ ok: true, item: { title: 'A warm scarf', raw_url: null, affiliate_url: null, asin: null, notes: null } });
  });
  it('includes notes at entry', () => {
    const result = prepareManualWishlistItem({ title: 'Scarf', url: '', notes: ' Blue, please\nSize M ' });
    expect(result.ok && result.item.notes).toBe('Blue, please\nSize M');
  });
  it('allows a valid URL without a title', () => {
    const result = prepareManualWishlistItem({ title: '', url: 'example.com/gift', notes: '' });
    expect(result.ok && result.item.raw_url).toBe('https://example.com/gift');
  });
  it('rejects an invalid URL when supplied', () => {
    expect(prepareManualWishlistItem({ title: 'Gift', url: 'javascript:alert(1)', notes: '' })).toEqual({ ok: false, error: 'invalid_url' });
  });
  it('rejects an entry with neither a title nor a URL', () => {
    expect(prepareManualWishlistItem({ title: ' ', url: '', notes: 'notes alone' })).toEqual({ ok: false, error: 'missing_content' });
  });
});