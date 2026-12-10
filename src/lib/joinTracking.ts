import { trackGoal, GOALS } from '@/lib/analytics';

/**
 * join-event redirects existing members with `message: 'already_member'` and does
 * not create a membership. That response must not count as an Event Joined conversion.
 */
export function shouldTrackJoin(
  data: { redirect?: string | null; message?: string | null } | null | undefined,
): data is { redirect: string; message?: string | null } {
  return typeof data?.redirect === 'string' && data.redirect.length > 0 && data.message !== 'already_member';
}

/**
 * Fires "Event Joined" once per joined event per browser, so re-opening the same
 * invite link (which also redirects to the event) doesn't inflate the goal.
 */
export function trackJoinOnce(redirectPath: string, method: 'link' | 'code'): void {
  const key = `as_joined_${redirectPath}`;
  try {
    if (window.localStorage.getItem(key)) return;
    window.localStorage.setItem(key, '1');
  } catch {
    // storage unavailable: fall through and track
  }
  trackGoal(GOALS.eventJoined, { method });
}
