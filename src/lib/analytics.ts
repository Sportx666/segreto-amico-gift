// Lightweight Plausible wrapper. Safe no-op when the script hasn't loaded
// (or is blocked) — calls are queued by the snippet in index.html.
import { attributionProps } from '@/lib/attribution';

declare global {
  interface Window {
    plausible?: (
      event: string,
      opts?: { props?: Record<string, string | number | boolean>; callback?: () => void }
    ) => void;
  }
}

export type AnalyticsProps = Record<string, string | number | boolean>;

export function trackEvent(name: string, props?: AnalyticsProps): void {
  try {
    window.plausible?.(name, props ? { props } : undefined);
  } catch {
    // ignore — analytics must never break the app
  }
}

/** Custom goal names. Each one must also be created as a Goal in the Plausible dashboard. */
export const GOALS = {
  signup: 'Signup',
  eventCreated: 'Event Created',
  inviteShared: 'Invite Shared',
  eventJoined: 'Event Joined',
  drawDone: 'Draw Done',
} as const;

/**
 * Track a conversion goal. First-touch attribution (utm_source / utm_medium /
 * utm_campaign / utm_content, fbclid=yes) is added to the props automatically.
 */
export function trackGoal(name: string, props: AnalyticsProps = {}): void {
  trackEvent(name, { ...attributionProps(), ...props });
}
