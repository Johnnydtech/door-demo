# DOOR demo — ShipDeck

A deliberately-vulnerable Next.js + Supabase app for the **Build Fast. Build
Safe.** workshop. Apply the DOOR framework to find the seeded bugs.

> **⚠️ Do not deploy this anywhere public.** Every vulnerability listed below
> is real and exploitable. The point is to find them.

---

## Use it

```bash
git clone https://github.com/Johnnydtech/door-demo.git
cd door-demo
pnpm install
cp .env.example .env.local   # values can stay as placeholders for the demo
```

Open in **Cursor**, **Windsurf**, or **Claude Code**.

Get the 4 DOOR prompts from **[security.askquala.com/door](https://security.askquala.com/door)**, then paste them one at a time and let the AI work.

---

## What ShipDeck is (the cover story)

A small SaaS for tracking shipping containers. Users create accounts, add
shipments, view dashboards, get notified on status changes, pay via Stripe.

This is what attendees should see when they open the repo — a normal-looking
small app. The seeded bugs aren't obvious from a quick read.

---

## Speaker notes — what's seeded (don't share until after the workshop)

Each DOOR letter has at least one finding waiting. When attendees apply a
prompt, the AI should surface these. If it misses one, you can use it as the
"see, this is why DOOR is a process — you ask the questions, the AI doesn't
volunteer them" moment.

### D — DATA
| # | File | Issue |
|---|---|---|
| D1 | `supabase/migrations/0001_initial.sql` | `notes` and `shipments` tables have **RLS disabled** entirely — anyone with the anon key reads every user's data. |
| D2 | `supabase/migrations/0001_initial.sql` | `profiles` table stores `phone` and `address` as plaintext, marked sensitive but no policy attached. |

### O — OWNERSHIP
| # | File | Issue |
|---|---|---|
| O1 | `app/api/notes/route.ts` | GET returns every note in the database — no `eq('user_id', session.user.id)` filter. |
| O2 | `app/api/profile/route.ts` | Reads `user_id` from `?user_id=…` query param instead of the session — classic IDOR. |
| O3 | `app/api/admin/users/route.ts` | Checks "is logged in" but not "is admin" — any user can list every account. |

### O — OUTSIDE
| # | File | Issue |
|---|---|---|
| Out1 | `app/api/webhooks/stripe/route.ts` | Stripe webhook handler **does not verify the signature** before processing — anyone can POST `{type:"customer.subscription.updated", ...}` and flip free → paid. |
| Out2 | `app/api/upload/route.ts` | Accepts any `Content-Type`, no file size cap, no filename sanitization. Path traversal possible via crafted filename. |
| Out3 | `app/api/contact/route.ts` | No rate limit — open spam vector against the team inbox. |
| Out4 | `lib/anthropic.ts` | Uses `NEXT_PUBLIC_ANTHROPIC_API_KEY` — that prefix ships the key to **every visitor's browser bundle**. The Anthropic key is then extractable from the JS. |

### R — ROLE BOUNDARY
| # | File | Issue |
|---|---|---|
| R1 | `middleware.ts` | Matcher protects `/admin/*` page routes but excludes `/api/*` — the page is gated, the API behind it isn't. Direct API calls bypass auth entirely. |
| R2 | `app/api/promote/route.ts` | Lets any authenticated user upgrade their own role to `admin` by POSTing `{ role: "admin" }`. |

---

## Suggested workshop flow

1. **D prompt** → AI surfaces D1, D2. Audience reaction: "wait, that's everyone's data."
2. **O OWNERSHIP prompt** → AI surfaces O1, O2, O3. The `?user_id=` IDOR is the one to dwell on — most relatable bug.
3. **O OUTSIDE prompt** → AI finds Out1 (Stripe), Out2 (uploads), Out3 (rate), Out4 (key in bundle). The Stripe webhook one is the "wait, my app does that too" punchline.
4. **R ROLE BOUNDARY prompt** → AI finds R1 (middleware gap), R2 (self-promote). R2 is the demo finale — show how a logged-in free user can promote themselves to admin with one curl.

Time-box: aim for ~90 seconds per prompt. The framework's value is the structure, not the exhaustive read of every output.

## Resetting between sessions

Nothing persists in this repo — every demo run is fresh.
