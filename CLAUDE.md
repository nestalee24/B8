# B8 — Building Infinity

AI automation agency. We find the single bottleneck choking an enterprise team's operations or sales, kill it with AI automation in ~3 weeks, and prove it with a number agreed before work starts. Founder-led. **US is the primary market**; the team works from Nairobi on US Eastern hours. Sells two things: (1) bottleneck automation (Audit → Sprint → Run) to US companies' ops and sales teams, with regional offices and African enterprises as the warm-network segment; (2) the productised **B8 AI Receptionist** for US phone-heavy small businesses.

**Plan window:** Day 1 Mon 7 Dec 2026 → Day 112 Sun 28 Mar 2027. Target $15k billed in Month 4.

## Read first
| File | When |
|---|---|
| `docs/00-work-plan.md` | What we're doing this week and why |
| `docs/01-business-context.md` | Offer, pricing, ICP, targets, hard rules — before any copy or feature |
| `docs/02-brand.md` | Before any UI, content or asset |
| `docs/03-ghl-setup.md` | Before touching GoHighLevel |
| `docs/04-architecture.md` | Before wiring systems together |
| `docs/05-website-brief.md` | Building `website/` |
| `docs/06-agent-squad.md` | Building anything in `automations/` |
| `docs/07-social-and-ads.md` | Social accounts, Meta ads, pixel + consent |
| `docs/08-us-entity.md` | Wyoming LLC, EIN, bank, Stripe, compliance dates |
| `docs/09-funnel-and-closing.md` | Lead funnel, closing stages, GHL feature plan, cold calling |
| `docs/10-ai-receptionist.md` | AI Receptionist package: offer, demo line, delivery |
| `docs/11-lead-engine.md` | Lead engine: scout → enrich → draft → reach, costs, next steps |
| `docs/decisions.md` | Log every non-trivial decision here |

## Repo map
```
docs/            strategy + specs (source of truth)
data/schema/     Supabase SQL
data/ghl/        GHL config-as-code (pipelines, custom fields, tags)
data/templates/  CSV headers + Scorecard questions
data/private/    REAL contact/client data — gitignored, never commit
copy/            sales copy, sequences, contract clauses
website/         Next.js site (to build)
automations/     n8n exports, GHL workflow docs, agent prompts
scripts/         GHL bootstrap/check, secret guard
```

## Stack
Next.js (App Router, TS, Tailwind, Geist) · GoHighLevel (CRM, calendars, workflows, docs, invoices) · n8n on VPS · Supabase · Claude API · separate cold-email tool.
GHL from Claude Code: the `highlevel` MCP server in `.mcp.json` (OAuth — run `/mcp` to sign in). From code: Private Integration Token in env, API v2, header `Version: 2021-07-28`.

## Rules
1. **Brand voice:** lead with the client's pain and a number. Never "leverage", "transform", "cutting-edge", "solutions". Every result shown as baseline → result in mono.
2. **Never invent results, clients or testimonials.** Illustrative numbers must be labelled as illustrative.
3. **Human approval:** anything that leaves the building (emails, proposals, posts) is a draft until the founder approves.
4. **GHL is swappable.** Site talks to CRM only via `website/lib/crm/` (`CRM_PROVIDER=ghl|supabase`). n8n writes to GHL only via the `crm-upsert-contact` sub-workflow.
5. **Cold email never sends from GHL.** Only from the secondary outreach domains via the cold-email tool.
6. **Secrets** only in env files / n8n credentials. **Personal data** only in `data/private/`, GHL or Supabase. This repo is **public** until the founder says otherwise — assume anything committed is world-readable.
7. **Production standards** for client builds: staging + prod, retries + idempotency + rate limits, correlation-ID logs, human fallback + off switch, least privilege, eval set must pass before go-live.
8. **Compliance:** Kenya Data Protection Act, GDPR/PECR, CAN-SPAM. Opt-out on every marketing email; honour `dnc` tag everywhere.
9. Currency USD; business timezone **America/New_York (ET)** for calendars, schedules, ads and reporting; **US spelling** in all external copy.
10. **Honest location:** B8 is US-facing, not US-located. Never claim a US office, staff or address we don't have; no proxies/VPNs to fake account location (see `docs/07-social-and-ads.md`).

## Commands
- `npm run ghl:check` — verify token, save pipeline/calendar IDs to `data/ghl/ids.local.json`
- `npm run ghl:bootstrap [-- --apply]` — create custom fields + tags
- `git config core.hooksPath .githooks` — once per clone, enables the secret guard
- Slash commands in `.claude/commands/`: `/build-site`, `/ghl-sync`, `/new-kit`, `/weekly-scorecard`
