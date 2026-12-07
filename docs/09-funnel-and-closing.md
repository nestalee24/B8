# Lead Funnel + Closing System (v0.1, draft for discussion)

**One idea:** every channel feeds two doors, the **Bottleneck Scorecard** and the **20-minute Bottleneck Call**. GHL runs everything after a door opens. B8 runs its own Lead Response Agent (Kit 1) on its own leads, which makes it a demo as well as a process.

```
 LinkedIn (you, by hand) ─┐
 Cold email (tool) ───────┤                       ┌─► Scorecard ──┐
 Meta / IG (retarget) ────┼─► site / DM / reply ──┤               ├─► Bottleneck Call ─► Audit ─► Sprint ─► Run
 Warm + referrals ────────┤                       └─► Book page ──┘        (GHL)        (GHL Documents + Invoices)
 YouTube / content ───────┘
```

## 1. Channels: role and weekly target

| Channel | Role | Target (from plan) | Owner |
|---|---|---|---|
| **Cold calls (US #1)** | Enterprise ops leads after a cold email; SMB receptionist prospects | 40–60 dials/day, Mon–Thu | You, by hand, GHL dialer (§6) |
| **Receptionist demo line (US #2)** | Prospects hear the product live | — | GHL Voice AI (`docs/10-ai-receptionist.md`) |
| Warm network + founding offer | First 2 clients | 30 messages Week 1 | You |
| LinkedIn | Main enterprise channel | 5 posts + 15 connection requests/day | You, by hand (no automation tools) |
| Cold email | Volume to named accounts | 100 → 250/wk | SCOUT → DOSSIER → SCRIBE → you approve → cold-email tool |
| Meta / IG | Retargeting + Scorecard test; **AI Receptionist ads to local US business owners** (good fit) | Gated (`docs/07-social-and-ads.md` §5) | GHL + Ads Manager |
| YouTube + shorts | Proof (demos, Bottleneck Autopsies) | 1 long + 3 shorts/wk | VOICE drafts, you post |
| Referral partners | From Week 5 | — | You |

## 2. Closing system: stages, time limits, automation

Pipelines are unchanged (`data/ghl/pipelines.json`).

| Stage | Time limit | What happens | Automation |
|---|---|---|---|
| New lead | **First reply < 5 min in working hours**; < 1 h otherwise | Instant email + booking link; you get a mobile push | WF-01, WF-07, WF-08 |
| Replied | Same day | You reply and offer a call | WF-06 (task) |
| Call booked | Brief ready ≤ 10 min | DOSSIER brief as a GHL note; reminders 24 h + 1 h | WF-02 |
| No-show | Re-book within 2 h | Nudge + re-book link | WF-03 |
| Call held | Notes ≤ 1 h; proposal **≤ 24 h** | CLOSER drafts the Audit proposal → you approve → GHL Documents | WF-04 |
| Audit proposed | Day 2 / 3 / 7 follow-ups | Viewed alert; unsigned → task, then email | WF-10 |
| Audit won | Deposit paid before kickoff | Sign + 50% deposit invoice → Delivery pipeline | WF-05, WF-11 |
| Readout done | Within 1 week | Sprint proposal; testimonial + case-study + intro request (founding terms) | WF-12 |
| Lost / not now | — | Monthly useful email; re-engage at 90 days | WF-13 |

**Rule (CLAUDE.md #3):** anything an AI writes to a lead is a draft until you approve it. In GHL, run Conversation AI in **Suggestive mode**: it drafts, you tap send. Switch to Auto-pilot only for an agent that has hit ≥ 90% accepted unedited across 50 items (decision #14).

## 3. GHL features: use now / later / skip

| Feature | When | What it does for B8 |
|---|---|---|
| **Conversations** (unified inbox) + **LeadConnector mobile app** | Now | Email, FB/IG DMs, web chat, calls, voicemail in one place; push alerts make the 5-minute reply possible |
| **Calendars** | Now | Already specified in `docs/03-ghl-setup.md`; add US-friendly slots if decision #12 = US |
| **Workflows** | Now | WF-01 → WF-13 (`automations/ghl/workflows.md`) |
| **Facebook/IG integration + Lead Ads sync** | With Meta setup | DMs, comments and Lead Ad submissions land as contacts |
| **Conversation AI** (Suggestive mode) | Week 2 | Drafts DM/web-chat replies that qualify and offer the booking link. Paid add-on; check price in Billing |
| **Documents & Contracts** | Week 1 (already planned) | Proposal → e-sign; attach the deposit as a product so signing leads to payment (if your plan supports it) |
| **Invoices / Payments** | After Stripe (LLC) | Deposit + balance invoices, payment reminders, recurring invoices for Run |
| **Reporting + attribution** | Now | Source → booked → won by channel; feeds PULSE |
| **Social Planner** | Optional | Schedule your own LinkedIn/IG/FB posts. Fine: the "by hand" rule covers outreach, not scheduling your own posts |
| **Trigger links** | Now | Tag who clicked a demo/case-study link in nurture emails |
| **Reputation / review requests** | After first readout | Workflow asks for testimonial + review (founding client obligation) |
| **Voice AI** (answers the US number) | After A2P + a tested script | After-hours answering that qualifies and books. Must say it's an AI assistant |
| **Missed-call text-back** | After A2P (LLC) | Texts back missed US callers |
| Funnels / website builder, memberships, courses, communities, SaaS mode | Skip | Site is Next.js; the rest isn't B8's business |

## 4. What gets built, in order

1. GHL core (Week 1 plan) + Conversations + mobile app + FB/IG connection
2. WF-01 → WF-06 (already specified), then WF-07, WF-10, WF-11
3. Site + Scorecard → GHL (`/build-site`)
4. Kit 1, the Lead Response Agent, on B8's own inbound: Scorecard/Lead Ad → personalised first reply drafted by Claude in < 5 min → approved → sent. This becomes the flagship demo
5. Consent banner + Pixel + CAPI events; then the Meta test once the spend gate is met
6. WF-08 Conversation AI (Suggestive) on DMs + web chat
7. After the LLC: Stripe, A2P, WF-09 missed-call text-back, Voice AI

## 5. The numbers that tell us it works (PULSE adds these)

- Lead → first reply time (median, minutes)
- Lead → booked call %
- Show rate
- Call → proposal within 24 h %
- Proposal → won %
- Cost per booked call (paid channels only)
- Days from first touch to deposit paid

## 6. Cold calling (US #1)

**Who:** (a) enterprise contacts 1–2 days after cold-email touch 1 ("I sent you a note about {process}"); (b) small businesses for the AI Receptionist, after a missed-call audit. Script: `copy/cold-call-script.md`.

**When:** 09:00–11:30 and 16:00–17:00 in the **prospect's** local time, Mon–Thu. That's 17:00–19:30 Nairobi for ET prospects, 20:00–22:30 for PT. (The legal window is 8 am–9 pm; staying in business hours is tighter on purpose.)

**How (GHL):** click-to-call or the Power Dialer (if on your plan) from a smart list. Recording on, with the notice said at the start. Disposition logged on every call → WF-14.

**Rules (not legal advice; verify before volume):**
- **Business lines first.** Calls to businesses are largely outside the National Do Not Call rules, but a mobile number belonging to a person isn't safe. Scrub any mobile/personal number against the **National DNC Registry** (needs a registry account), or skip it.
- **No autodialer, prerecorded or AI voice** calls to mobiles without prior express consent (TCPA; the FCC treats AI voices as artificial). You dial, you talk.
- **Internal DNC:** anyone who says stop → `dnc` tag at once, never called or emailed again.
- **Some states** have their own telemarketing rules (e.g. Florida, Oklahoma, Maryland). Check before calling consumers there; B2B is usually exempt, but confirm.
- **Recording:** say it every time (all-party-consent states).
- **Caller ID health:** register US #1 with the Free Caller Registry (major US carriers' analytics). Set CNAM to "B8" where GHL allows. Complete GHL's Trust Center / SHAKEN business profile when the LLC exists. Stay ≤ ~80 dials/day per number. If answer rates drop sharply, check for a "Spam Likely" label.

**Targets to calibrate by Week 4:** connect rate, connect → meeting %, meetings/week from calls.

## 7. Receptionist funnel (short version)

List (one niche, 3–5 metros) → missed-call audit from US #1 → cold call / email with their own result → "call our demo line" (US #2) → 15-min demo → GHL invoice (setup) + subscription → live in ≤ 5 working days. Pipeline *B8 Receptionist*; full detail in `docs/10-ai-receptionist.md`.
