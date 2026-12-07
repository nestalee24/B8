# GoHighLevel Setup Spec

Config-as-code lives in `data/ghl/`. Custom fields and tags are created by `npm run ghl:bootstrap`; pipelines and calendars are created by hand in the UI (pipeline creation isn't something we automate) and then their IDs are pulled back with `npm run ghl:check` into `data/ghl/ids.local.json` (gitignored).

## Account
- Plan: **Starter** trial, started Mon 7 Dec 2026 → decide Fri 18 Dec → billing Mon 21 Dec
- Location 1: **B8 — Building Infinity** (live business)
- Location 2: **B8 Demo Lab** (Kit demos; fake data only)
- Timezone Africa/Nairobi · Currency USD · Date format DD/MM/YYYY

## Auth
| Consumer | Method | Where the secret lives |
|---|---|---|
| Claude Code (you, interactive) | Official MCP, OAuth — `.mcp.json` | Nowhere in repo |
| Website server routes | Private Integration Token (PIT), location-scoped | `website/.env.local` / host env |
| n8n | Same PIT or a second PIT with narrower scopes | n8n credentials store |
| Scripts in `scripts/ghl/` | PIT | root `.env` |

API base `https://services.leadconnectorhq.com`, header `Version: 2021-07-28`. Rate limit ~100 requests / 10 s per resource — batch and back off.

## Pipelines
See `data/ghl/pipelines.json`.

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

Working hours Mon–Fri 10:00–12:30 & 14:00–16:00 EAT (protects the 07:30 deep-work block). Offer a few 17:00–19:00 EAT slots for UK/EU and a 18:00–19:00 slot for US East.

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

Invoices: 50% deposit. Confirm which payment gateway your Kenyan entity can actually connect before sending the first one; bank transfer instructions on the invoice are the fallback.

## Email
- Nurture/transactional from GHL on a **subdomain of the main domain** with SPF, DKIM, DMARC.
- **Cold email never sends from GHL.** It goes from the two secondary outreach domains via the cold-email tool.
- Every email: truthful sender, physical address, one-click opt-out.

## Workflows
See `automations/ghl/workflows.md`.
