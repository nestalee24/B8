# B8 — Building Infinity: Work Plan (GoHighLevel edition)

**Window:** Day 1 Mon 7 Dec 2026 → Day 112 Sun 28 Mar 2027 (16 weeks)
**Target:** $15k billed in Month 4 (March 2027) → ~$10k take-home
**Strategy source:** `B8_Agency_Skyscraper_Plan.pdf`, re-dated to start 7 Dec (summary in `docs/01-business-context.md`)

---

## 1. The calendar

Work started **today, Mon 7 Dec 2026 = Day 1**. Every date in the original plan moves one week later.

| Month | Weeks | Dates | Revenue target | Gate |
|---|---|---|---|---|
| 1 | 1–4 | 7 Dec → 3 Jan | $1,000 | Sun 3 Jan: ≥ 8 calls booked, 2 paid audits |
| 2 | 5–8 | 4 Jan → 31 Jan | $5,500 | Sun 31 Jan: 1 Sprint signed, 1 measured result |
| 3 | 9–12 | 1 Feb → 28 Feb | $13,000 | Sun 28 Feb: ≥ $8k, else reset the $10k date |
| 4 | 13–16 | 1 Mar → 28 Mar | $15,000 | Sun 28 Mar: $15k billed, ≥ $30k open pipeline for Month 5 |

**Checkpoints:** end of Week 4 (Sun 3 Jan) · Week 6 (Sun 17 Jan) · Week 8 (Sun 31 Jan) · Week 12 (Sun 28 Feb).

**Holidays inside Month 1:** Jamhuri Day (Sat 12 Dec), Christmas (Fri 25 Dec), Boxing Day (Sat 26 Dec), New Year's Day (Fri 1 Jan). Weeks 3–4 run quiet in enterprise inboxes: use them for warm network, building and content, not for judging reply rates.

---

## 2. What GoHighLevel does — and doesn't — do for B8

GHL is the **CRM and client-facing plumbing**. It does not replace the agent squad or the custom site.

| Job | Owner | Notes |
|---|---|---|
| Website (positioning, demos, Scorecard UI) | Next.js site built in Claude Code | Embeds GHL calendar; posts Scorecard results to GHL |
| CRM, contacts, pipeline ("B8 HQ v1") | GHL | Replaces building B8 HQ → frees ~15–20 systems hours |
| Booking | GHL Calendars | Replaces Cal.com |
| Nurture, reminders, no-show recovery | GHL Workflows | Email + WhatsApp ($10/mo add-on) |
| Proposals, SOWs, NDAs, e-signature | GHL Documents & Contracts | CLOSER drafts → you approve → GHL sends |
| Invoices (50% upfront) | GHL Invoices | Confirm a payment gateway that works for a Kenyan entity first |
| SCOUT, DOSSIER, SCRIBE, VOICE, PULSE | n8n + Claude API + Supabase | Write results into GHL via API / MCP |
| Cold email sending | Dedicated cold-email tool, **not GHL** | Replies pushed into GHL |
| LinkedIn | You, by hand | No automation tools |
| Client demo sandbox (Kit 1) | GHL sub-account #2 | Starter allows up to 3 sub-accounts |

**Plan choice:** trial on **Starter ($97/mo)**. Unlimited ($297) only matters once you resell GHL to clients.
**Claude Code:** HighLevel's official MCP server (`services.leadconnectorhq.com/mcp/anthropic/v2`, OAuth) is wired in `.mcp.json`. Site and n8n use a Private Integration Token kept in env.

**Trial dates:** starts today (Mon 7 Dec) · **decide Fri 18 Dec** · last free day Sun 20 Dec · billing Mon 21 Dec. Set the 18 Dec reminder now. Test rule in section 5: GHL must pay for itself.

**Working hours (from 7 Dec):** US is the main market. Client-facing work runs on **US Eastern time**: calls 09:30–16:30 ET = 17:30–00:30 Nairobi; cold calls 09:00–11:30 prospect-local. Nairobi mornings are deep work, building and content. Dates below are unchanged; times in the GHL, agent and ad docs are now ET.

---

## 3. Week 1 · Mon 7 → Sun 13 Dec — Foundation + GHL core

| Day | Business | GHL trial | Done when |
|---|---|---|---|
| **Mon 7 Dec** (Day 1) | Answer the six decisions (`docs/decisions.md`). **Buy 2 outreach domains, create mailboxes, start warm-up today** | Day 1: sign up (Starter), profile (B8, Africa/Nairobi, USD), Private Integration Token → `.env`, `npm run ghl:check`, `npm run ghl:bootstrap -- --apply` | Warm-up running; custom fields + tags exist |
| **Tue 8 Dec** | Confirm entity, bank, USD receiving route; book accountant call. List 30 warmest contacts → `data/private/` | Day 2: build 2 pipelines by hand; calendars (Bottleneck Call 20m, Discovery 45m, Audit Readout 30m, Sprint Kickoff 60m); connect Google Calendar + Meet/Zoom | Test booking lands in the pipeline |
| **Wed 9 Dec** | Brand kit v1 (wordmark, palette, LinkedIn banner). Rebuild LinkedIn around the bottleneck promise; retire BBS. **Send 15 warm Founding Client messages** with the booking link | Day 3: email on a subdomain of the main domain (SPF/DKIM/DMARC), nurture only | Test email lands in Gmail + Outlook inbox |
| **Thu 10 Dec** | Start site build in Claude Code (`/build-site`). **Send 15 more warm messages** | Day 4: workflows WF-01 → WF-04 (`automations/ghl/workflows.md`) | Each workflow fired once with a test contact |
| **Fri 11 Dec** | Publish Bottleneck Autopsy #1 on LinkedIn. List 100 target accounts (manual SCOUT) | Day 5: import warm contacts + 100 accounts; smart lists Warm / Founding offer sent / Replied / Booked | Every warm contact has a stage |
| **Sat 12 Dec** (5h, Jamhuri Day) | Record flagship demo 1 (Lead Response Agent) with metric overlay | Day 6: Documents (Audit proposal, Sprint SOW, NDA, Founding Client agreement); products Audit $1,000/$500, Sprint $4,000/$2,500, Run $2,000/mo; check usable payment gateways | Test proposal signed from a 2nd email |
| **Sun 13 Dec** | **Off** | Day 7 | |

Week 1 hours (55): sales 18 · systems 20 · content 10 · delivery 4 · admin 3.

---

## 4. Week 2 · Mon 14 → Sun 20 Dec — Agents online, site live, GHL decision

| Day | Business | GHL trial | Done when |
|---|---|---|---|
| **Mon 14 Dec** | Follow up every warm non-reply from Wed/Thu. SCOUT v1 on n8n | Day 8: appointment booked → n8n DOSSIER → brief as GHL note in ≤ 10 min | Brief on a test booking |
| **Tue 15 Dec** | DOSSIER + SCRIBE v1; SCRIBE first-line prompt tested on 20 accounts | Day 9: cold-email tool → n8n → GHL (replies → stage Replied + task) | Seeded reply shows in GHL |
| **Wed 16 Dec** | Site: Scorecard → GHL working; intake assistant | Day 10: demo sub-account — build Kit 1 there | Kit 1 runs end to end in the demo account |
| **Thu 17 Dec** | Readiness Pack v1 drafts: NDA, MSA, SOW, DPA, security overview | Day 11: GHL dashboard; PULSE pulls opportunities into Supabase | Scorecard draft generated |
| **Fri 18 Dec** | Friday review of the first scorecard | **Day 12: keep / cancel decision** (section 5) | Logged in `docs/decisions.md` |
| **Sat 19 Dec** | Ship site v1 live | Day 13: keep → document workflows in repo; cancel → export contacts + opportunities, switch site booking to Cal.com | |
| **Sun 20 Dec** | **Off** | Day 14: last free day — cancel before midnight if not keeping | |

Every day: discovery calls as they book; founding Audit proposal out within 24h of each call; 5 LinkedIn posts across the week; 15 LinkedIn connection requests a day by hand.

**GHL rule for both weeks:** build only what Weeks 1–4 need. No funnels, SaaS mode, courses or reputation tools.

---

## 5. Keep or cancel GHL on Fri 18 Dec: it must pay for itself

**Founder's rule (7 Dec):** if GHL isn't helping us get clients or close them within the 14-day trial, cancel.

**Monthly cost to beat:** Starter $97 + 2 US numbers + call minutes + Voice AI / Conversation AI usage. Read the real total in GHL → Billing on Thu 17 Dec, then write it here: $____.

**Keep** if, by Fri 18 Dec, either is true:
- **A. Paid for itself:** a deal that ran through GHL (booked on a GHL calendar, closed with a GHL document or invoice) has been signed, and its first payment ≥ the monthly cost. One AI Receptionist client at $397/mo clears this on its own.
- **B. Clearly closing:** ≥ 3 real calls booked through GHL **and** ≥ 1 proposal sent from GHL. Then pay **one** month with a hard re-test on **Mon 18 Jan**: revenue through GHL ≥ cost to date, or cancel.

**Cancel** otherwise, before midnight Sun 20 Dec. Fallback: Cal.com + Supabase tracker + n8n. The site and agents reach GHL through one adapter each, so swapping is cheap. Two things don't move easily:
- the phone numbers (see `docs/03-ghl-setup.md` → Phone numbers)
- the AI Receptionist product, which would need a new voice stack (Twilio + a voice-agent platform)

Count tracked in the daily log: calls booked via GHL · proposals sent · deals signed · $ collected.

---

## 6. Weeks 3–4 · Mon 21 Dec → Sun 3 Jan — Close the founding audits

**Week 3 · 21–27 Dec (Christmas week)**
- Outbound starts once domains have had ~2 weeks of warm-up: ~100 touches, sent Mon 21 – Wed 23 Dec (≤ 30 per inbox per day)
- Close founding Audit #1 ($500, 50% upfront via GHL invoice)
- Kit 1 hardened; 90-second demo published
- 3–5 LinkedIn posts, YouTube long video #1
- Christmas Day + Boxing Day off

**Week 4 · 28 Dec → 3 Jan (New Year week)**
- Close founding Audit #2; start delivering Audit #1 if signed
- Outbound ~100 touches, sent Mon 28 – Wed 30 Dec
- PULSE + CLOSER live
- New Year's Day off

**Gate, Sun 3 Jan:** ≥ 8 calls booked, 2 paid audits (~$1k). Under 8 calls → rewrite the message, narrow to one segment, check deliverability before adding volume.

---

## 7. Weeks 5–16 — run the machine

| Phase | Weeks | Dates | Main work | GHL role | Gate |
|---|---|---|---|---|---|
| Prove & publish | 5–8 | 4 Jan → 31 Jan | Deliver 3 audits, first Sprint ($2,500 founding), case-study draft, outbound 200+/wk, partner calls from Week 5, Kit 2 | Delivery pipeline; SOW + invoice; review request after readouts | Sun 31 Jan: 1 Sprint + 1 measured result · ~$5.5k |
| Scale | 9–12 | 1 Feb → 28 Feb | 2 Sprints, first Run retainer, Kits 2–3, regional MSA conversation | Recurring invoices; WhatsApp add-on if a kit needs it | Sun 28 Feb: ~$13k |
| Compound | 13–16 | 1 Mar → 28 Mar | 2 Sprints + 2 retainers, Kit 4, contractor trial, 3 case studies, Month 5 pipeline | Limited user for the contractor | Sun 28 Mar: $15k billed, ≥ $30k pipeline |

Kit timing: Kit 1 Weeks 1–3 · Kit 2 Weeks 5–7 (4–24 Jan) · Kit 3 Weeks 8–10 (25 Jan–14 Feb) · Kit 4 Weeks 9–12 (1–28 Feb).

Decision rules: **Sun 17 Jan** no paid audit → free 30-min mini-audits to 5 warm accounts · **Sun 31 Jan** no Sprint → add mid-sized companies as a cash bridge · **Sun 28 Feb** under $8k → reset the $10k date from actuals.

---

## 8. What to build in Claude Code, in order

1. **Website v1** — `/build-site` (start Thu 10 Dec, live Sat 19 Dec)
2. **GHL bridge** — `website/lib/crm/` (Scorecard → contact + tags + opportunity)
3. **Supabase schema** — apply `data/schema/supabase.sql`
4. **Agents** — SCOUT → DOSSIER → SCRIBE (Week 2), PULSE + CLOSER (Week 4), VOICE + GATE (Weeks 5–6)
5. **Kit 1** — `/new-kit lead-response-agent`

## 9. Weekly rhythm
- **Mon:** PULSE scorecard (`/weekly-scorecard`) → set 3 outcomes
- **Daily 09:30:** approve agent output — nothing leaves without you
- **Fri pm:** scorecard review; log decisions
- **Sat:** 5 hours · **Sun:** off
