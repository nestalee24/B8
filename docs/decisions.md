# Decision Log

Format: date · decision · why · owner. Newest at top.

## Open — needed in Week 1 (by Mon 7 Dec)
| # | Question | Answer |
|---|---|---|
| 1 | Is B8 registered, with a bank account that can receive USD? | |
| 2 | Which 5–10 enterprises / contacts do you have a warm path to? | (keep names in `data/private/`, not here) |
| 3 | Which proof assets may be shown publicly: Mwalimu Biashara, Spearhead, the B8 intake assistant? | |
| 4 | Study deadlines Dec–Mar (block them now) | |
| 5 | Other ventures on maintenance (~5h/week) until 28 Mar? | |
| 6 | Approve founding prices and the metric guarantee? | |
| 7 | GHL keep or cancel — **due Fri 18 Dec 2026** | |
| 8 | Which payment gateway does GHL invoicing use for a Kenyan entity? | |
| 9 | Cold-email sending tool chosen | |
| 10 | Make this GitHub repo private? (it is public as of 7 Dec) | |
| 11 | Main domain + one social handle (reserve everywhere the same day) | Checked 7 Dec (Verisign RDAP). **b8.com taken** (since 1996, renewed to 2027; aftermarket only). Unregistered .com: **hireb8.com** (recommended, handle @hireb8), buildwithb8.com, b8ops.com, teamb8.com, withb8.com, heyb8.com, b8agency.com, b8works.com, b8automation.com, b8growth.com. Taken: b8hq, getb8, b8labs, b8ai, b8infinity, b8systems, b8studio. Confirm at checkout (premium/reserved names can still be blocked) |
| 12 | Is the US now the **primary market**? | **Yes (7 Dec).** Applied everywhere; see Made |
| 13 | Meta Pixel / LinkedIn Insight Tag behind a consent banner? (website brief currently says no cross-site tracking) | Recommend: yes, consent-gated + CAPI for consented leads only |
| 14 | Conversation AI mode | Recommend: Suggestive (drafts) until ≥ 90% accepted unedited across 50 |
| 15 | Meta ad test budget + kill rule | Proposed: $10–15/day × 14 days after spend gate; stop at $300 with < 1 booked call |
| 16 | AI Receptionist price: $750 setup + $397/mo proposed; setup waived for first 3 | |
| 17 | Before buying numbers: can GHL LC Phone numbers be ported out? Voice AI on BYO Twilio? (ask GHL support) | |
| 18 | Trademark check on "B8" (USPTO, classes 35/42) before spending on brand | |

## Made
- 2026-12-23 · Lead engine v1 = two engines (AI Receptionist from Google Maps; enterprise Audit from job-post signals) run on demand from Claude Code via Composio, then n8n. Receptionist first. (`docs/11-lead-engine.md`) · Cheapest data, shortest path to cash.
- 2026-12-07 · **US is the primary market.** Business timezone America/New_York, US spelling, calendar hours in ET, founder works US hours from Nairobi. · Founder decision.
- 2026-12-07 · **Wyoming LLC deferred** until after the first client. A2P SMS and Stripe wait for it; voice works now. · Founder decision.
- 2026-12-07 · **Two US numbers:** #1 main + cold calling (by hand); #2 AI Receptionist demo line (Voice AI). · Founder decision.
- 2026-12-07 · **New productised offer: B8 AI Receptionist** for US small businesses, own page, pipeline and outreach. · Fast cash; one client pays for GHL.
- 2026-12-07 · **GHL must pay for itself in the 14-day trial** (rule in `docs/00-work-plan.md` §5). · Founder decision.
- 2026-12-07 · **No proxy/VPN location spoofing** for social or ad accounts; US-facing via settings and targeting only. · Ban risk + honesty rule.
- 2026-12-07 · Founder to buy main domain + US phone now; form a Wyoming LLC after the first signed client (runbook `docs/08-us-entity.md`). · US company for payments (Stripe), US trust and A2P SMS; team stays in Nairobi.
- 2026-12-07 · Funnel = all channels feed Scorecard or Bottleneck Call; GHL runs closing (`docs/09-funnel-and-closing.md`). Meta is for retargeting + Scorecard testing, not cold enterprise targeting. · Meta can't target enterprise job titles well.
- 2026-12-07 · Plan re-dated: Day 1 = Mon 7 Dec 2026, Day 112 = Sun 28 Mar 2027. Every date in the original plan moves one week later. · Work actually started 7 Dec.
- 2026-12-07 · Start GHL **Starter** trial; GHL = CRM, calendars, workflows, docs & invoices. Agents stay on n8n + Claude + Supabase. Cold email never sends from GHL. · Keeps the agent squad portable and protects GHL email reputation.
- 2026-12-23 · Website v1 built in `website/` with three MetalForge free-edition effects (crystal diamond hero, glass folders for sample deliverables, Liftoff pixel rocket CTA). Keep the "made with MetalForge" footer credit unless we buy Pro. Deliverable images are labeled samples; every result on the site is labeled illustrative. · Distinctive look without stock imagery; honesty rule.
- 2026-12-23 · AI Receptionist stays off the home page and main nav (footer link + its own `/receptionist` page). · Positioning guard in `docs/10-ai-receptionist.md`.
