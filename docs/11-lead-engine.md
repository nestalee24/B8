# Lead Engine v1: find → enrich → reach → close

Written Wed 23 Dec 2026 (Day 17). Builds on `docs/09-funnel-and-closing.md` (closing) and `docs/06-agent-squad.md` (agents).

**Principle:** machines find, enrich and draft. You approve and talk. Nothing leaves the building without your yes (CLAUDE.md #3). No automated calls.

---

## 0. Where we are

| Item | Status | Blocks |
|---|---|---|
| GHL keep/cancel (due Fri 18 Dec) | **Not recorded**: log the outcome in `docs/decisions.md` #7 | Where leads land |
| Domain + handle (#11) | Not recorded | Site, email, demo-line page |
| US numbers #1 / #2 | Not recorded | Cold calls, demo line |
| Cold-email tool + 2 outreach domains warming (#9) | Not recorded | Email sends |
| US postal address for email footer | Not set | **CAN-SPAM: no cold email without it** |
| Data sources | **Ready via Composio** (Google Maps, Hunter, job boards), pay per use; wallet needs credits | Pilot |

## 1. Two engines, one GHL

### Engine A: AI Receptionist leads (run first: shortest path to cash, and one client pays for GHL)

| Step | What | Tool | Cost (Composio instant prices, 23 Dec) |
|---|---|---|---|
| A1 Scout | One niche × one metro per batch, e.g. "HVAC contractor in Dallas, TX". Pull name, phone, website, rating, reviews, opening hours | Google Maps text search, 20 results/request | ~$0.035 per 20 → **~$2 per 1,000 businesses** |
| A2 Filter | Operational; 10–400 reviews (enough calls, owner still reachable); has a phone; **closed evenings or weekends** = after-hours gap (the pitch) | Script | — |
| A3 Enrich | Owner/manager email from the website domain; verify before sending | Hunter domain search + verifier | ~$0.024 + $0.012 each → **~$18 per 500** |
| A4 Load | Upsert into GHL, pipeline *B8 Receptionist* → *New lead*, tags `offer:receptionist`, `niche:*`, `src:cold-call`/`src:cold-email`; fields `b8_prospect_timezone`, `b8_missed_call_audit` | `website/lib/crm` adapter / `scripts/leads/` | — |
| A5 Missed-call audit | You call 20–30 of them from US #1 at peak or after-hours and log answered/voicemail | GHL dialer, by hand | Call minutes |
| A6 Draft | SCRIBE writes a 3-touch email from their real signal ("Google lists you closed Saturdays" / "I called at 6:40 pm, voicemail") | Claude API → `outreach_drafts` | ~cents |
| A7 Reach | You approve → cold-email tool sends from outreach domains. Calls from the GHL smart list. Demo line in every touch | Cold-email tool + GHL | — |
| A8 Close | Replies/demo-line calls → WF-14/15 → demo → invoice → WF-16 | GHL | — |

**Volume target:** 50 new businesses/day loaded, 30 calls/day, 30 emails/day/inbox. Calibrate on the first 200.

### Engine B: Enterprise Audit leads

| Step | What | Tool | Cost |
|---|---|---|---|
| B1 Signal | US job posts from the last 7 days: "sales operations", "SDR", "accounts payable clerk", "reporting analyst", "customer support specialist" at 200+ employee companies | Job-search API (Indeed/LinkedIn/Google Jobs) | ~$0.002 per 10 requests |
| B2 Account | Company domain + size + industry | Hunter company enrichment | ~$0.004 each |
| B3 Person | Head of Ops / RevOps / CX / Finance Ops by department + seniority | Hunter domain search + verifier | ~$0.036 each |
| B4 Brief | DOSSIER one-pager with the job post as evidence | Claude (`automations/prompts/dossier.md`) | ~cents |
| B5 Draft | SCRIBE day-1 email: "I noticed {Company} is hiring for {role}…" (`copy/cold-email-sequence.md`) | Claude | ~cents |
| B6 Reach | You approve → cold-email tool; call 1–2 days after touch 1 (script A) | Cold-email tool + GHL | — |
| B7 Close | Reply → WF-06 → Bottleneck Call → WF-02 → CLOSER → WF-04/10/11 | GHL | — |

**Volume target:** 150 accounts/week (plan's SCOUT KPI), ~250 touches/week from Week 7.

## 2. Where it runs

- **Phase 1 (now → mid-Jan): on demand from Claude Code.**
  - You say "run Engine A for plumbers in Phoenix". I pull, filter and enrich through Composio, write the list to `data/private/leads/` (gitignored), draft the emails, and load approved rows into GHL.
  - Cheapest and fastest to change while we learn what works.
- **Phase 2 (once a batch has booked calls): n8n on the VPS, on a schedule.**
  - Engine B at 05:00 ET daily, Engine A batches Mon/Wed.
  - Data goes to Supabase (`accounts`, `contacts`, `briefs`, `outreach_drafts`), then into GHL only through `crm-upsert-contact`.
- **Not GitHub Actions:** the repo is public, so run logs would be too.

## 3. Rules the engine enforces

- **Dedupe** on phone / domain before loading. Never re-contact a `dnc` (checked against GHL before every batch).
- **Business contact data only.** Skip personal mobiles unless scrubbed against the National DNC Registry.
- Every email has a real sender, a postal address and an opt-out. Sends happen in the recipient's business hours.
- Store the source of every lead (`b8_source_channel`, Maps/job URL) for the privacy notice and for removal requests.
- Spend cap per batch, stated before running. Composio wallet top-up is manual.

## 4. Next steps, in order

| # | Step | Owner | When |
|---|---|---|---|
| 1 | Add Composio credits ($10 covers several pilot batches), or connect your own Google Maps + Hunter keys | You | Today |
| 2 | Record: GHL kept?, domain, numbers, cold-email tool, outreach-domain warm-up start date | You | Today |
| 3 | Set up a US postal address for email footers (virtual mailbox; no LLC needed) | You | This week |
| 4 | **Pilot Engine A:** 1 niche × 2 metros, ~100 businesses, filtered + enriched; review the list together | Me | As soon as #1 is done (~$5) |
| 5 | `scripts/leads/`: scout, filter, enrich, draft, GHL import (repeatable, dry-run by default) | Me | Pilot week |
| 6 | Missed-call audits + first 30 calls from US #1 | You | Mon 28 Dec (owners pick up between holidays) |
| 7 | First approved emails out | You approve | Mon 4 Jan (inboxes back; domains ~4 weeks warm) |
| 8 | **Pilot Engine B:** 50 accounts from this week's job posts + briefs + drafts | Me | Week of 4 Jan |
| 9 | Site live with `/receptionist` + Scorecard, so every touch has a landing page | Me (`/build-site`) | Before 4 Jan sends |
| 10 | Move the winning engine to n8n on a schedule | Me | Mid-Jan |

**Decision rule:** after 200 receptionist contacts and 100 enterprise contacts, compare booked calls per 100. Put next month's hours into the winner. Week-4 gate: ≥ 8 calls booked.
