---
description: Build or extend the B8 website from the brief
---
Read CLAUDE.md, docs/02-brand.md and docs/05-website-brief.md. Then build (or continue building) the Next.js site in `website/`.

Steps:
1. If `website/` has no app yet, scaffold Next.js (App Router, TypeScript, Tailwind, ESLint) and install Geist + Geist Mono. Add brand tokens from docs/02-brand.md as CSS variables and Tailwind theme colours.
2. Create `website/lib/crm/index.ts` with a `CrmAdapter` interface (`upsertContact`, `addTags`, `setCustomFields`, `createOpportunity`, `addNote`) and two implementations: `ghl.ts` (API v2, PIT from env, `Version: 2021-07-28`, retry on 429) and `supabase.ts`. Select by `CRM_PROVIDER`.
3. Build pages in the order the brief lists. Scorecard reads `data/templates/scorecard-questions.json`.
4. `POST /api/scorecard`: validate (zod), compute score + top bottleneck, require consent, store in Supabase `scorecard_responses`, upsert CRM contact with tags `src:scorecard`, `scorecard-complete`, and custom fields, return the result.
5. Intake assistant route uses `automations/prompts/gate.md`.
6. Run lint + build. Fix all errors. Summarise what's done and what's left.

$ARGUMENTS
