import { describe, expect, it } from 'vitest';
import { shouldTrackJoin } from '../joinTracking';

describe('shouldTrackJoin', () => {
  it('tracks a new membership from join-event', () => {
    expect(shouldTrackJoin({ redirect: '/events/1' })).toBe(true);
  });

  it('does not track when join-event returns already_member', () => {
    expect(shouldTrackJoin({ redirect: '/events/1', message: 'already_member' })).toBe(false);
  });

  it('does not track without a redirect', () => {
    expect(shouldTrackJoin({ message: 'already_member' })).toBe(false);
    expect(shouldTrackJoin(null)).toBe(false);
  });
});
