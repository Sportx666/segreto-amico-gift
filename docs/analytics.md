# Analytics & attribution

## Plausible custom goals

The app sends these custom events to Plausible (`script.tagged-events.js`, domain `amicosegreto.fun`).
In the Plausible dashboard go to **Site settings → Goals → Add goal → Custom event** and create each one
using the exact name below:

| Goal (exact name) | Fired when | Props |
|---|---|---|
| `Signup` | A brand-new account signs in for the first time (magic link, Google, Facebook, Discord) | `method` + attribution |
| `Event Created` | An organiser creates an event | `has_budget`, `has_date`, `has_cover` + attribution |
| `Invite Shared` | Invite link shared (WhatsApp button, copy link, native share, email) | `method` (`whatsapp`/`copy`/`native_share`/`email`), `source` (`post_create_modal`/`banner`/`members_tab`) + attribution |
| `Event Joined` | Someone joins an event through an invite link or code (once per event per browser) | `method` (`link`/`code`) + attribution |
| `Draw Done` | The organiser runs the draw successfully | `participants` + attribution |

Existing goals `CTA Impression` and `CTA Click` are unchanged.

### Custom properties

Attribution props are attached to every goal above. To break results down by them, add them under
**Site settings → Custom Properties** (they only appear in reports once registered):

`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `fbclid` (value `yes` when the visit came from a Meta click),
plus `method`, `source`, `participants`.

## First-touch attribution

`src/lib/attribution.ts` runs at app start (`main.tsx`). If the landing URL has `utm_source`, `utm_medium`,
`utm_campaign`, `utm_content` or `fbclid`, it stores them in `localStorage` (`as_attribution_v1`) for **30 days**.
First touch wins: while a valid record exists it is not overwritten. For `fbclid` only the *presence* is
stored, never the click id.

At signup the same values are saved in the Supabase auth **user metadata** (no database schema change):

- magic link: sent with `signInWithOtp({ options: { data: { attribution } } })` (applies to new users only);
- all sign-up methods (incl. OAuth): after the first sign-in `auth.updateUser({ data: { attribution, signup_tracked: true } })`.

To read it back (SQL, read-only): `select raw_user_meta_data->'attribution' from auth.users`.

## Ad pixels

No Meta Pixel ID exists in the code, so no Meta Pixel/`CompleteRegistration` event was added. Once a Pixel is
installed, fire `fbq('track', 'CompleteRegistration')` from `handleNewSignup` in `src/lib/signupTracking.ts`.
