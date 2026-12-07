# B8 — Building Infinity: Work Plan (GoHighLevel edition)

**Window:** Mon 7 Dec 2026 → Sun 21 Mar 2027 (Weeks 2–16 of the Skyscraper Plan)
**Target:** $15k billed in Month 4 → ~$10k take-home
**Source of truth for strategy:** `B8_Agency_Skyscraper_Plan.pdf` (summarised in `docs/01-business-context.md`)
**This doc adds:** where GoHighLevel (GHL) fits, the 14-day trial schedule, the keep/cancel decision, and the week-by-week work.

---

## 1. Where we are today

Today is **Mon 7 Dec = Day 8, start of Week 2**. Week 1 (30 Nov – 6 Dec) is behind us.

### Week 1 catch-up check — tick what's done, do the rest this week
- [ ] Six decisions answered (see `docs/decisions.md`)
- [ ] Two outreach domains bought, mailboxes created, **warm-up started** (blocks cold email in Week 3 — highest priority if not done)
- [ ] Entity, business bank, USD receiving route confirmed; accountant call booked
- [ ] Brand kit v1 (wordmark, palette, LinkedIn banner); LinkedIn rebuilt around the bottleneck promise; BBS name retired
- [ ] Flagship demo 1 (Lead Response Agent) recorded with metric overlay
- [ ] 30 warmest contacts + 100 target accounts listed → `data/private/`
- [ ] 30 warm Founding Client messages sent
- [ ] Bottleneck Autopsy #1 posted on LinkedIn

**Week 4 gate (Sun 27 Dec):** ≥ 8 discovery calls booked and 2 paid audits (~$1k).

---

## 2. What GoHighLevel does — and doesn't — do for B8

The PDF stack was Next.js + Supabase + n8n + Cal.com + Claude API + a cold-email tool. GHL slots in as the **CRM and client-facing plumbing**. It does not replace the agent squad or the custom site.

| Job | Owner in this setup | Notes |
|---|---|---|
| Website (positioning, demos, Scorecard UI) | **Next.js site** built in Claude Code | Embeds GHL calendar + posts Scorecard results to GHL |
| CRM, contacts, pipeline ("B8 HQ v1") | **GHL** | Replaces building B8 HQ in Weeks 3–4 → frees ~15–20 systems hours |
| Booking (Bottleneck Call, Readout, Kickoff) | **GHL Calendars** | Replaces Cal.com |
| Inbound nurture, reminders, no-show recovery | **GHL Workflows** | Email + WhatsApp (WhatsApp is a $10/mo add-on) |
| Proposals, SOWs, NDAs, e-signature | **GHL Documents & Contracts** | CLOSER agent drafts → you approve → GHL sends |
| Invoices (50% upfront) | **GHL Invoices** | Needs a payment gateway that works for a Kenyan entity — confirm before relying on it |
| Web chat / inbound qualification (GATE) | GHL chat widget + n8n/Claude | GHL's own AI Employee is a paid add-on; skip it during the trial |
| SCOUT, DOSSIER, SCRIBE, VOICE, PULSE | **n8n + Claude API + Supabase** | Write results into GHL via API / MCP |
| **Cold email sending** | **Dedicated cold-email tool, NOT GHL** | Sending to sourced lists from GHL's shared email risks the account; replies are pushed into GHL |
| LinkedIn | You, by hand | No automation tools (account risk) |
| Client demo sandbox (Kit 1) | **GHL sub-account #2** | Starter allows up to 3 sub-accounts |

**Plan choice:** Start the trial on **Starter ($97/mo)**. One B8 location plus a demo sub-account is all we need; Unlimited ($297) only matters once you resell GHL to clients.

**Claude Code connection:** HighLevel runs an official MCP server for Claude at `https://services.leadconnectorhq.com/mcp/anthropic/v2` (OAuth). It's pre-wired in `.mcp.json`. Server-side code (site, n8n) uses a **Private Integration Token** from Settings → Private Integrations, kept in `.env`.

---

## 3. The 14-day GHL trial — day by day

Assumes sign-up **today, Mon 7 Dec**. Billing starts on day 15 (**Mon 21 Dec**). **Decide by Fri 18 Dec.** Put a phone reminder on 18 Dec now.

| Day | Date | GHL build | Done when |
|---|---|---|---|
| 1 | Mon 7 Dec | Sign up (Starter). Business profile: B8 — Building Infinity, Africa/Nairobi, USD. Invite no one else. Create Private Integration Token (scopes: contacts, opportunities, calendars, custom fields, tags, conversations, locations read). Add to `.env`. Run `npm run ghl:check` then `npm run ghl:bootstrap` | Custom fields + tags exist |
| 2 | Tue 8 Dec | Create the 2 pipelines by hand (`data/ghl/pipelines.json`). Calendars: *Bottleneck Call 20m*, *Discovery 45m*, *Audit Readout 30m*, *Sprint Kickoff 60m*. Connect Google Calendar + Meet/Zoom. Buffers + Nairobi working hours | Test booking lands in the pipeline |
| 3 | Wed 9 Dec | Email: connect a **dedicated sending subdomain of the main domain** for nurture only (SPF/DKIM/DMARC). Signatures. Main inbox stays on your normal mailbox provider | Test email passes to Gmail + Outlook inbox |
| 4 | Thu 10 Dec | Workflows WF-01 → WF-04 (`automations/ghl/workflows.md`): Scorecard intake, booking confirmation/reminders, no-show recovery, post-call stage move | Each workflow fired once with a test contact |
| 5 | Fri 11 Dec | Import warm contacts + first 100 target accounts (CSV from `data/private/`). Tag sources. Smart lists: *Warm*, *Founding offer sent*, *Replied*, *Booked* | Every warm contact is in GHL with a stage |
| 6 | Sat 12 Dec | Documents & Contracts: Audit proposal, Sprint SOW, NDA, Founding Client agreement (copy from `copy/`). Products: Audit $1,000 / $500 founding, Sprint $4,000 / $2,500 founding, Run $2,000/mo. Check which payment gateways your entity can actually use | One test proposal signed by you from a second email |
| 7 | Sun 13 Dec | **Rest** | |
| 8 | Mon 14 Dec | n8n ↔ GHL: webhook on *appointment booked* → DOSSIER writes the Bottleneck Brief as a GHL note within 10 min | Brief appears on a test booking |
| 9 | Tue 15 Dec | Cold-email tool → n8n → GHL: positive replies create/update contact, stage *Replied*, task for you | Seeded reply shows in GHL |
| 10 | Wed 16 Dec | Demo sub-account: build Kit 1 (Lead Response Agent) inside it: form → instant reply → qualify → book. Record the 90-sec demo | Demo video saved, metric overlay done |
| 11 | Thu 17 Dec | Reporting: GHL dashboard (pipeline value by stage, calls booked, show rate). PULSE pulls GHL opportunities into Supabase for the Monday scorecard | Scorecard draft generated |
| 12 | **Fri 18 Dec** | **Keep / cancel decision** (section 4) | Decision logged in `docs/decisions.md` |
| 13 | Sat 19 Dec | If keep: tidy, document every workflow in repo. If cancel: export contacts + opportunities CSV, switch site booking to Cal.com, move pipeline to Supabase | |
| 14 | Sun 20 Dec | Last trial day. Cancel before midnight if not keeping | |

Rule for the whole trial: **build only what Weeks 2–4 actually need.** No funnels, no SaaS mode, no courses, no reputation tools.

---

## 4. Keep or cancel on Fri 18 Dec

**Money first.** The PDF's tool budget was $183/mo. Adding GHL Starter at $97, while dropping Cal.com (free), the separate website hosting line ($20) and the buffer ($15), lands around **$245/mo**. Paying annually for Starter cuts its cost but needs ~$970 upfront — not now.

Keep GHL only if **all** of these are true on 18 Dec:
1. At least 3 real discovery calls were booked through a GHL calendar.
2. The pipeline is the place you actually look each morning (not a spreadsheet beside it).
3. It saved you the B8 HQ build (~15–20 hours) **and** you'd otherwise spend those hours building it.
4. You accept ~$45/mo over the original budget until the first audit is paid (one founding audit covers ~10 months of it).

If any is false → cancel and run the fallback stack (Cal.com + Supabase tracker + n8n). Everything in this repo is written so the site and agents don't depend on GHL being there: GHL access sits behind `lib/crm/` in the site and a single n8n sub-workflow.

---

## 5. Weeks 2–4 — Foundation & founding clients (7 Dec → 27 Dec)

Daily shape (from the plan): 07:30 deep work · 09:30 agent approvals · 10:00 calls/follow-ups · 13:30 build · 16:30 content · 18:00 admin. Saturday 5h, Sunday off.

### Week 2 · 7–13 Dec — GHL core + site build starts
| Track | Do this | Hours |
|---|---|---|
| GHL | Trial days 1–7 above | 10 |
| Website | Claude Code: build site v1 (`docs/05-website-brief.md`) — home, Scorecard, Kits, Founding Client page, book-a-call | 14 |
| Sales | Finish 30 warm messages; follow up every non-reply after 3 days; aim for 4 calls booked | 12 |
| Outbound | Domains warming; write SCRIBE's first-line prompt; source 150 accounts (manual SCOUT) | 5 |
| Content | 5 LinkedIn posts (2 Bottleneck Autopsies), 1 short | 8 |
| Admin | Accountant, bank/USD route, Kenya DPA registration check | 3 |

### Week 3 · 14–20 Dec — Agents online, outbound begins
| Track | Do this | Hours |
|---|---|---|
| GHL | Trial days 8–14 + decision | 8 |
| Agents | SCOUT, DOSSIER, SCRIBE v1 on n8n (`docs/06-agent-squad.md`) | 12 |
| Website | Ship v1 live; Scorecard posting to GHL; Claude intake assistant | 8 |
| Outbound | **~100 cold touches** (≤30/inbox/day), 15 LinkedIn requests/day by hand | 8 |
| Sales | Discovery calls; first founding Audit proposals out within 24h of each call | 10 |
| Content | 5 posts, demo 1 published, YouTube long video #1 | 9 |

### Week 4 · 21–27 Dec — Close the founding audits
Holiday week: enterprise inboxes go quiet. Lean on warm network + regional offices, keep outbound at ~100 but don't judge reply rate on this week alone.
- Close founding Audit #1 and #2 ($500 each, 50% upfront via GHL invoice)
- Readiness Pack v1: NDA, MSA, SOW, DPA, security overview (lawyer review queued)
- Kit 1 hardened from the demo sub-account
- **Gate check Sun 27 Dec:** ≥ 8 calls booked, 2 paid audits. If < 8 calls: rewrite the message, narrow to one segment, check deliverability before adding volume.

---

## 6. Weeks 5–16 — run the machine

| Phase | Weeks | Dates | Main work | GHL role | Gate |
|---|---|---|---|---|---|
| Prove & publish | 5–8 | 28 Dec → 24 Jan | Deliver 3 audits, sign first Sprint ($2,500 founding), case-study draft, outbound 200+/wk, partner calls start, Kit 2 (Ops Reporting) | Delivery pipeline live; SOW + invoice from GHL; review request after each readout | 1 Sprint signed + 1 measured result · ~$5.5k |
| Scale | 9–12 | 25 Jan → 21 Feb | 2 Sprints, first Run retainer, Kits 2–3, regional MSA conversation | Run retainers as recurring invoices; WhatsApp add-on if a client kit needs it | ~$13k |
| Compound | 13–16 | 22 Feb → 21 Mar | 2 Sprints + 2 retainers, Kit 4 (WhatsApp + M-Pesa), contractor trial, 3 case studies | Contractor gets a limited GHL user; Month 5 pipeline ≥ $30k | $15k billed |

Decision rules stay as written in the plan: Week 6 no paid audit → free 30-min mini-audits to 5 warm accounts; Week 8 no Sprint → add mid-sized companies as a cash bridge; Week 12 under $8k → reset the $10k date from actuals.

---

## 7. What to build in Claude Code, in order

1. **Website v1** — `website/` (Next.js). Prompt: *"Read CLAUDE.md and docs/05-website-brief.md. Build site v1."*
2. **GHL bridge** — `website/lib/crm/` + `scripts/ghl/`. Scorecard → contact + tags + opportunity.
3. **Supabase schema** — apply `data/schema/supabase.sql`.
4. **Agents** — `automations/n8n/` SCOUT → DOSSIER → SCRIBE first, then PULSE, CLOSER, VOICE, GATE.
5. **Kit 1** — Lead Response Agent template (n8n + GHL demo sub-account).

Use the slash commands in `.claude/commands/` (`/build-site`, `/ghl-sync`, `/new-kit`, `/weekly-scorecard`).

---

## 8. Weekly rhythm (every week, Weeks 2–16)
- **Mon:** PULSE scorecard lands → set the week's 3 outcomes
- **Daily 09:30:** approve agent output (accounts, drafts, proposals) — nothing leaves without you
- **Fri pm:** scorecard review against `docs/01-business-context.md` targets; log decisions in `docs/decisions.md`
- **Sun:** off
