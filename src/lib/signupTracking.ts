import type { User } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import { trackGoal, GOALS } from '@/lib/analytics';
import { attributionMetadata, attributionProps, getAttribution } from '@/lib/attribution';

const NEW_USER_WINDOW_MS = 24 * 60 * 60 * 1000;

let internalUserUpdate = false;

/** True while this module is writing attribution metadata (AuthProvider ignores that USER_UPDATED). */
export const isInternalUserUpdate = (): boolean => internalUserUpdate;

/**
 * Called on every SIGNED_IN session. For a brand-new account (created in the last
 * 24 h and not yet marked) it:
 *  1. fires the Plausible "Signup" goal with first-touch attribution props, and
 *  2. stores the attribution in the auth user metadata (`attribution`, `signup_tracked`)
 *     — user_metadata only, no database schema change.
 * Works for magic link, password and OAuth sign-ups, and only ever runs once per user.
 */
export async function handleNewSignup(user: User): Promise<void> {
  try {
    const meta = (user.user_metadata ?? {}) as Record<string, unknown>;
    if (meta.signup_tracked) return;

    const createdAt = new Date(user.created_at).getTime();
    if (!Number.isFinite(createdAt) || Date.now() - createdAt > NEW_USER_WINDOW_MS) return;

    const guardKey = `as_signup_tracked_${user.id}`;
    try {
      if (window.localStorage.getItem(guardKey)) return;
      window.localStorage.setItem(guardKey, '1');
    } catch {
      // ignore storage errors
    }

    // Prefer this browser's first touch; fall back to what the magic-link request
    // stored in the metadata (the link may be opened on another device).
    const local = getAttribution();
    const stored = (meta.attribution ?? null) as Record<string, unknown> | null;
    const props: Record<string, string> = local ? attributionProps(local) : {};
    if (!local && stored) {
      for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content']) {
        const v = stored[key];
        if (typeof v === 'string' && v) props[key] = v;
      }
      if (stored.fbclid) props.fbclid = 'yes';
    }

    const provider = (user.app_metadata?.provider as string | undefined) ?? 'email';
    trackGoal(GOALS.signup, { ...props, method: provider });

    // Persist attribution on the user (only if not already saved by signInWithOtp options.data).
    const data: Record<string, unknown> = { signup_tracked: true };
    if (!stored) data.attribution = attributionMetadata(local) ?? { direct: true };

    internalUserUpdate = true;
    try {
      await supabase.auth.updateUser({ data });
    } finally {
      internalUserUpdate = false;
    }
  } catch (error) {
    // analytics must never break sign-in
    console.warn('Signup tracking failed', error);
  }
}
