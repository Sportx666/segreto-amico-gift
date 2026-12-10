import { trackGoal, GOALS } from '@/lib/analytics';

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
