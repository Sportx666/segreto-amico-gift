import { beforeEach, describe, expect, it } from 'vitest';
import {
  ATTRIBUTION_TTL_MS,
  attributionMetadata,
  attributionProps,
  captureAttribution,
  getAttribution,
} from '../attribution';

describe('attribution (first touch, 30 days)', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('captures utm params and fbclid presence (not the id)', () => {
    const a = captureAttribution(
      '?utm_source=facebook&utm_medium=paid&utm_campaign=natale-2026&utm_content=ad1&fbclid=ABC123',
      '/',
      1000
    );
    expect(a).toMatchObject({
      utm_source: 'facebook',
      utm_medium: 'paid',
      utm_campaign: 'natale-2026',
      utm_content: 'ad1',
      fbclid: true,
    });
    expect(window.localStorage.getItem('as_attribution_v1')).not.toContain('ABC123');
    expect(attributionProps(a)).toEqual({
      utm_source: 'facebook',
      utm_medium: 'paid',
      utm_campaign: 'natale-2026',
      utm_content: 'ad1',
      fbclid: 'yes',
    });
  });

  it('does nothing without campaign params', () => {
    expect(captureAttribution('?foo=bar', '/', 1000)).toBeNull();
    expect(getAttribution(1000)).toBeNull();
  });

  it('keeps the first touch and does not overwrite it', () => {
    captureAttribution('?utm_source=facebook', '/', 1000);
    captureAttribution('?utm_source=google', '/', 2000);
    expect(getAttribution(3000)?.utm_source).toBe('facebook');
  });

  it('expires after 30 days and then accepts a new first touch', () => {
    captureAttribution('?utm_source=facebook', '/', 1000);
    const later = 1000 + ATTRIBUTION_TTL_MS + 1;
    expect(getAttribution(later)).toBeNull();
    captureAttribution('?utm_source=google', '/', later);
    expect(getAttribution(later + 1)?.utm_source).toBe('google');
  });

  it('builds user metadata with an ISO first-touch date', () => {
    const a = captureAttribution('?utm_source=facebook&fbclid=x', '/regali', Date.UTC(2026, 11, 1));
    expect(attributionMetadata(a)).toMatchObject({
      utm_source: 'facebook',
      fbclid: true,
      landing_path: '/regali',
      first_touch_at: '2026-12-01T00:00:00.000Z',
    });
  });
});
