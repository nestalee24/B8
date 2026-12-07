# GoHighLevel Setup Spec

Config-as-code lives in `data/ghl/`. Custom fields and tags are created by `npm run ghl:bootstrap`; pipelines and calendars are created by hand in the UI (pipeline creation isn't something we automate) and then their IDs are pulled back with `npm run ghl:check` into `data/ghl/ids.local.json` (gitignored).

## Account
- Plan: **Starter** trial, started Mon 7 Dec 2026 → decide Fri 18 Dec → billing Mon 21 Dec
- Location 1: **B8 — Building Infinity** (live business)
- Location 2: **B8 Demo Lab** (Kit demos; fake data only)
- Timezone **America/New_York** · Currency USD · Date format MM/DD/YYYY · US spelling

## Auth
| Consumer | Method | Where the secret lives |
|---|---|---|
| Claude Code (you, interactive) | Official MCP, OAuth — `.mcp.json` | Nowhere in repo |
| Website server routes | Private Integration Token (PIT), location-scoped | `website/.env.local` / host env |
| n8n | Same PIT or a second PIT with narrower scopes | n8n credentials store |
| Scripts in `scripts/ghl/` | PIT | root `.env` |

API base `https://services.leadconnectorhq.com`, header `Version: 2021-07-28`. Rate limit ~100 requests / 10 s per resource — batch and back off.

## Pipelines
See `data/ghl/pipelines.json`. Three pipelines: B8 Sales, B8 Delivery, **B8 Receptionist** (separate buyer, separate funnel).

**B8 Sales:** New lead → Contacted → Replied → Call booked → Call held → Audit proposed → Audit won → Lost / not now
**B8 Delivery:** Audit in progress → Readout done → Sprint proposed → Sprint in progress → Sprint live → Run active → Run churned

Opportunity value = expected fee. Lost reasons: No budget · No pain · Timing · Went elsewhere · No response.

## Custom fields (contact)
See `data/ghl/custom-fields.json` — segment, function, bottleneck hypothesis, scorecard score, top bottleneck, hours lost/month, loaded hourly cost, success metric, founding client flag, source channel, dossier URL, consent basis.

## Tags
`src:*` (warm, linkedin, cold-email, scorecard, referral, partner, content, whatsapp, meta-ads, meta-dm, inbound-call, youtube) · `seg:*` (regional-office, african-enterprise, global, mid-sized) · `fn:*` (sales, support, finance, hr, reporting, logistics) · `founding-offer-sent`, `founding-client` · `dnc` (do not contact — honour everywhere).

## Calendars
| Name | Length | Buffer | Notes |
|---|---|---|---|
| Bottleneck Call | 20 min | 10 | Public, embedded on site; Scorecard CTA |
| Discovery | 45 min | 15 | Sent manually after a reply |
| Audit Readout | 30 min | 15 | Internal link per client |
| Sprint Kickoff | 60 min | 15 | Internal |

Working hours (calendar availability, **ET**): Mon–Fri 09:30–12:00 & 13:00–16:30 ET (= 17:30–20:00 & 21:00–00:30 in Nairobi). Prospects on Pacific time see 06:30–13:30 PT, so keep the 12:00–13:00 ET gap for lunch/admin only. Cold-call block: 09:00–11:30 in the *prospect's* local time (see `docs/09-funnel-and-closing.md` §6). Nairobi mornings are deep work and building.

## Phone numbers
| Number | Use | Notes |
|---|---|---|
| **US #1: B8 main** | Cold calling (GHL dialer), inbound returns, number on profiles and site | Voice only until A2P 10DLC (needs EIN → after LLC) |
| **US #2: Receptionist demo line** | GHL Voice AI answers 24/7 as "B8's AI receptionist", qualifies and books a demo | Printed on `/receptionist` and in receptionist outreach |

**Before buying either, ask GHL support:** (1) can LC Phone numbers be ported out if we cancel? (2) does Voice AI work on a bring-your-own Twilio number? If LC Phone numbers can't leave, buy both in your own Twilio account and connect it, so the numbers survive a cancel on 18 Dec.

## Documents & Contracts
Audit proposal · Sprint SOW (with metric guarantee clause) · NDA · Founding Client agreement · Run retainer terms. Source text in `copy/`. Lawyer reviews templates once.

## Products
| Product | Price |
|---|---|
| B8 Audit | $1,000 |
| B8 Audit — Founding | $500 |
| B8 Sprint | $4,000 |
| B8 Sprint — Founding | $2,500 |
| B8 Run | $2,000 / month |
| B8 AI Receptionist: setup | $750 (proposed) |
| B8 AI Receptionist: monthly | $397 / month (proposed) |

Invoices: 50% deposit. Confirm which payment gateway your Kenyan entity can actually connect before sending the first one; bank transfer instructions on the invoice are the fallback.

## Email
- Nurture/transactional from GHL on a **subdomain of the main domain** with SPF, DKIM, DMARC.
- **Cold email never sends from GHL.** It goes from the two secondary outreach domains via the cold-email tool.
- Every email: truthful sender, physical address, one-click opt-out.

## Workflows
See `automations/ghl/workflows.md`.
