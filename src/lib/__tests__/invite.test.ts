import { describe, expect, it } from 'vitest';
import { buildInviteMessage, buildJoinUrl, buildWhatsAppUrl } from '../invite';

describe('invite helpers', () => {
  it('builds the join url from the current origin', () => {
    expect(buildJoinUrl('ABC123')).toBe(`${window.location.origin}/join/event/ABC123`);
  });

  it('builds a wa.me link with the encoded message', () => {
    const url = buildWhatsAppUrl('Ciao & benvenuto\nhttps://x.y/z');
    expect(url.startsWith('https://wa.me/?text=')).toBe(true);
    expect(decodeURIComponent(url.split('text=')[1])).toBe('Ciao & benvenuto\nhttps://x.y/z');
  });

  it('fills name, details and url in the template', () => {
    const msg = buildInviteMessage({
      template: 'Ti invito a "{name}"!{details}\n{url}',
      budgetTemplate: '\nBudget: {budget}€',
      dateTemplate: '\nData: {date}',
      name: 'Natale in ufficio',
      url: 'https://amicosegreto.fun/join/event/ABC',
      budget: 20,
      date: '2026-12-24',
    });
    expect(msg).toContain('Ti invito a "Natale in ufficio"!');
    expect(msg).toContain('Budget: 20€');
    expect(msg).toContain('24 dicembre 2026');
    expect(msg).toContain('https://amicosegreto.fun/join/event/ABC');
  });
});
