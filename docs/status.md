# Where Nativo stands

Status: 9 December 2026. **Start here** in a new session. Update this page
at the end of each piece of work.

## What is live

> **Deploys failed from 15 November to 9 December 2026** because Cloudflare
> rejected the `CLOUDFLARE_API_TOKEN` GitHub secret. The owner replaced the
> token on 9 December; the deploy then succeeded and the plant import loaded
> 64 plants. Tokens can expire: if deploys fail with authentication error
> 10000 again, replace the token (steps in
> [operating-without-local.md](operating-without-local.md)).

grownativo.com runs on two Cloudflare Workers, deployed from `main`:

- `nativeplants-web`: the site (`apps/web`, React Router v7).
- `nativeplants-api`: the API (`apps/api`, Hono). No public address
  (`workers_dev = false`); the site reaches it through its `API` service
  binding.

What a visitor can do today:

1. Type an address on `/start`.
2. See the report on `/report`: zone, frost dates, soil, sun, and a yard
   estimate from county lot records and an aerial photo.
3. Plan a bed on `/plan`, by hand or with **"Draw a plan for me"**, and check
   it against the Utah rebate rules.
4. Open the **plan document** (`/plan/document?p=…`), ready to upload to
   Utah Water Savers: drawing with dimensions, plants, a project description
   in the gardener's voice, drip irrigation, rules and steps. A screen-only
   "How to apply" box lists what to upload. Print it, or have it emailed (once
   Resend is set up).
5. Save plants to **My plant list** (`/list`, stored in the browser).
6. Read the content pages: About, FAQ, rebates, two guides, privacy, terms.

The reviewer works on `/admin/review`, behind Cloudflare Access.

## Pull requests in this stretch

| PR | What it added | Doc |
|---|---|---|
| #24 | Content pages, privacy, terms, launch polish, location-neutral landing copy | [launch-review.md](launch-review.md) |
| #25 | The garden game with plant sprites (the user's branch) | — |
| #26 | The plant review page, photo candidates, sprite checks | [plant-review.md](plant-review.md) |
| #28 | The yard estimate from an address | [yard-estimate.md](yard-estimate.md) |
| #29 | Cloudflare Access values for the review page | [plant-review.md](plant-review.md) |
| #30 | Rate limits and error alerts | [launch-review.md](launch-review.md#rate-limits-and-error-alerts-added-15-november-2026) |
| #31 | The plan generator, plan document and plan email | [plan-pack.md](plan-pack.md) |

## Accounts and settings

| What | Value |
|---|---|
| Neon project | `cool-term-95598834` |
| Database the live site reads | Neon branch **`dev`** (`br-winter-flower-ae0lr1gs`), through Hyperdrive `df4a5c68e1464a9db5e7080829fce511` |
| Neon `production` branch | `br-withered-waterfall-aezm0f3t`. Has the schema, but **no plants**. Not used by the site yet |
| Migrations | 0000 to 0003 applied on both branches |
| Cloudflare Access | Team `apostrophe.cloudflareaccess.com`, application covering `/admin/*`. The AUD is in `apps/api/wrangler.toml` |
| Planner plants | `PLANNER_PLANTS = "drafts"` in `apps/api/wrangler.toml` |
| Email sender | `EMAIL_FROM = "Nativo <plans@grownativo.com>"` in `apps/api/wrangler.toml` |

**Secrets** (set in the Cloudflare dashboard, never in the repo):

| Secret | Worker | State |
|---|---|---|
| `REVIEWER_EMAILS` | `nativeplants-api` | Set |
| `RESEND_API_KEY` | `nativeplants-api` | **Not set.** Until it is, the email form shows an error and sends nothing |
| `ALERT_WEBHOOK_URL` | both | Not set (optional). Errors still go to Workers Logs |

**Database contents** (dev branch, last checked 9 December 2026): 64 plants,
all drafts; 128 photo candidates (first 33 only); 0 review decisions; 0
published.

## What is left for launch

**For the owner (not code):**

- Ask a Utah Water Savers technician, through the portal, whether a plan like
  ours is acceptable. Send a sample of a real yard.
- Rebates are four programs, not one (research, 9 December:
  [reports/Wasatch Front lawn rebate programs.md](../reports/Wasatch%20Front%20lawn%20rebate%20programs.md)).
  Our $2 rate matches no Wasatch Front city. Confirm the open questions in
  that report by phone or email, especially whether Weber Basin (Davis and
  Weber counties) is closed until 3 March 2027.

- Rachel's review of the 64 plants (0 done): the first 33, and 31 added on
  6 December from the research (see
  [plant-draft-review-2026-12.md](plant-draft-review-2026-12.md)). Then set
  `PLANNER_PLANTS = "published"`.
- The 31 new plants have no photo candidates yet (the 128 candidates are for
  the first 33), so their review page shows no photos.
- Resend: verify `grownativo.com` in Resend, then add `RESEND_API_KEY` on
  `nativeplants-api`. Steps in [plan-pack.md](plan-pack.md).
- Optional: `ALERT_WEBHOOK_URL` on both Workers.
- Site facts in `apps/web/app/content/site.ts`: `CONTACT_EMAIL`,
  `LEGAL_NAME`, `GOVERNING_STATE`, `PLANT_REVIEWER`.
- A lawyer's read of privacy and terms; the founder story; the current Utah
  rate and participating communities; the HOA wording. Full list in
  [launch-review.md](launch-review.md).
- Plant calls: which Globemallow species, and a photo for Mountain snowberry.
- Flip the draft flags on the reviewed pages.
- A check on a real phone, and a test restore of a database backup.

**To build, next** (the order agreed on 9 December):

1. **The plan on the real property outline**, from the county parcel and the
   house footprint the yard estimate already fetches, so the drawing shows
   the house, the street and north.
2. **One-click PDF download** (Cloudflare Browser Rendering), so phones get a
   clean file to upload.
3. **Selling the plan.** Stripe Checkout, one-off payments, no accounts.
   Proposed split, prices to test:
   - Free: report, planner, rebate check.
   - Plan pack ($29–49): "Draw a plan for me", the plan document and email.
   - Reviewed plan ($99–149): the plan pack plus Rachel's review.

   Needs a Stripe test account; ask for the key with the credential form, not
   in chat. Design notes in [plan-pack.md](plan-pack.md).
4. Later: approved photos copied to R2, guides 3 to 6, tidier Neon branch
   names (live reads `dev`).

**Parked by decision:** photo upload, while the address estimate gives the
square footage ([scope.md](scope.md)).

**Per-program rebates (19 December 2026):** five program files in
`data/rebates/` (Central Utah main $3 and rural $1.50, Jordan Valley $3,
Weber Basin $2.50 and $1.25), each with its communities and its own rules in
the program's words. The site finds the program from the official city
boundary (UGRC), not the postal city (`GET /v1/public/rebates/for-place`).
Weber Basin is marked paused (its portal said closed until 3 March 2027).
Unlisted places (unincorporated Salt Lake and Davis counties) get the shared
Utah Water Savers terms and a "we could not confirm" note. **After merging,
run Actions → Run ingestion with `rebates`**, or every address falls back.

**Address lookup (19 December 2026):** the Census geocoder misses some Utah
streets (a real American Fork grid address had no match in any spelling).
Lookups now fall back to Utah's official address points (UGRC) when Census
finds nothing or is down (`wasatchGeocoder` in `packages/sources`).

**Researched, not started:** moving the API to Bun and SQLite (or Cloudflare
D1). Findings in [bun-sqlite-research.md](bun-sqlite-research.md).

**Plant list research (5 December 2026):** a second pass read Conservation
Garden Park's plant database, USU Extension's lists, Plant Select and county
records. It recommends 31 natives to add (33 to about 64), with 28 more on a
bench (about 92), sorted into ready for review, needs a check, and rejected.
It also lists problems with plants already on the sheet. Report in
[reports/Wasatch Front native plants verified.md](../reports/Wasatch%20Front%20native%20plants%20verified.md);
notes in `research_notes/`. The 31 are now in the plant sheet as drafts
(64 rows), with a note for Rachel on which values are sourced and which are
estimates: [plant-draft-review-2026-12.md](plant-draft-review-2026-12.md). Red Butte sale lists, Reddit, Localscapes and the Utah Native
Plant Society could not be read. Pages are read with a curl helper, because
the cloud environment's web page tool ignores its allowed sites.

## Working in this repo

- Design rules and project scope: `CLAUDE.md` and [design/nativo/README.md](../design/nativo/README.md). This repo is registered with Pfeiffer as `nativo`.
- Checks before a push: `pnpm check` (typecheck and tests).
- Run the site locally: `pnpm --filter @np/web dev`.
- Database changes: write a Drizzle migration in `packages/db`; apply it to
  both Neon branches and record it in `drizzle.__drizzle_migrations`.
- Never put personal emails or keys in the repo.
