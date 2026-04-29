# Carmelica's Certiport Networking platform 💗

A 5-day cram-study site built by Dami for Carmelica.
Next.js 16 + Tailwind v4 + TypeScript, designed to deploy on Vercel.

## What's inside

- **Auth** — name dropdown ("Carmelica") + date password (the day we met).
  HTTP-only cookie session, all study routes protected by `proxy.ts`.
- **Course** — 19 lessons covering all 5 official Certiport ITS Networking
  domains, with comparison tables, callouts, and key-term flashcards.
- **5 mock tests** — 200 questions total (40 each), distributed by the
  official exam weights (Fundamentals 14% / Infrastructures 15% /
  Hardware 22% / Protocols 26% / Troubleshooting 23%). Question types match
  the real exam: single, multi-select, true/false, ordering, matching.
- **Test engine** — 50-minute timer, question palette, flag-for-review,
  submit confirmation, instant scoring + per-question explanations.
- **Stats** — domain mastery, sub-objective heatmap (weakest topics to
  review), best-score-per-test, "ready when 80%+ on every test".
- **Persistence** — `localStorage` saves every attempt, time-per-question,
  and lesson completion. There's a "delete history" button on `/istoric`.
- **Romanian UI** — every label, button, and toast in Romanian.
- **Floating LED hearts**, shimmering love banner, confetti bursts on
  passing a test or finishing a lesson.

## Run locally

```bash
npm install
npm run dev    # http://localhost:3000
```

Login: name = `Carmelica`, password = `31 / 05 / 2025` (the day we met).

## Deploy to Vercel

```bash
npm i -g vercel@latest
vercel               # first run links the project
vercel --prod        # ships to production
```

### Cross-device sync (Upstash Redis)

Without server storage, progress is saved in `localStorage` per device.
That means tests done on Carmelica's phone don't show up on your laptop.

To enable cross-device sync, add a free Upstash Redis through Vercel
Marketplace — this takes ~30 seconds:

1. On the Vercel project page → **Storage** tab → **Create Database**.
2. Pick **Upstash for Redis**, free plan, click Create.
3. **Connect** it to the project. Vercel automatically injects two env
   vars: `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`.
4. Trigger a redeploy (push a commit, or click Redeploy in the UI).

Once done, the top-right of every page shows **"Sincronizat ✓"**.
Without Upstash, it shows **"Doar local"** (orange).

The app keeps working perfectly without Upstash — only cross-device sync
is disabled.

### Local dev with Upstash

Optional. Create `.env.local`:

```
UPSTASH_REDIS_REST_URL=https://...upstash.io
UPSTASH_REDIS_REST_TOKEN=...
```

Get those values from https://console.upstash.com after creating a free
Redis database.

## Where the password lives

`lib/auth.ts` — `PASSWORD = "31052025"`. Change it there if you want a
different one. The login form normalizes any of `31/05/2025`,
`31-05-2025`, `31 05 2025`, or `31052025` to the same value.

## Where the test/course content lives

- Exam objectives: `lib/objectives.ts`
- Course modules: `data/course/m1-fundamentals.ts` … `m5-troubleshooting.ts`
- Tests: `data/tests/test1.ts` … `test5.ts`

Sources for the exam blueprint:
- B.E. Publishing official alignment doc to Certiport's Networking exam
- MeasureUp Pearson INF-101 official practice test mapping (140 items)
- Certiport's `ITS_Networking` filecamp objectives
- Wiley/MOAC 98-366 Networking Fundamentals textbook (predecessor exam)

## File map

```
app/
  page.tsx                       # login
  layout.tsx                     # global layout, fonts, FloatingHearts, Toaster
  api/auth/login                 # POST { name, password } → sets cookie
  api/auth/logout                # POST → clears cookie
  (protected)/
    layout.tsx                   # session guard + TopNav
    dashboard                    # readiness, lesson + test progress
    curs                         # course list + lesson view
    teste                        # test list + runner + results
    istoric                      # all attempts, delete-history
    statistici                   # full stats: domains, sub-objectives, best
components/
  floating-hearts.tsx            # always-on background hearts
  love-banner.tsx                # rotating Romanian love line
  love-confetti.tsx              # burst on milestones
  test-engine.tsx                # timer, palette, all 5 question types
  lesson-renderer.tsx            # block-based markdown-ish renderer
  ui/                            # button, card, input, dialog, etc.
lib/
  auth.ts                        # session cookie helpers
  objectives.ts                  # 5 official domains + sub-objectives
  storage.ts                     # localStorage progress/attempts
  messages-ro.ts                 # all Romanian copy + love messages
data/
  course/                        # 19 lessons across 5 modules
  tests/                         # 5 tests × 40 questions = 200 total
proxy.ts                         # Next.js 16 middleware (auth gate)
```

cu drag, Dami pentru Carmelica 💗
