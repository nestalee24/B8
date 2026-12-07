# Agent Squad Spec (n8n + Claude API + Supabase)

Rule for all seven: a human approves anything that leaves the building until the agent's output has been accepted unedited ≥ 90% across 50 items. Track acceptance in `agent_reviews`.

| Agent | Trigger | Input | Output | Writes to | Your checkpoint | KPI |
|---|---|---|---|---|---|---|
| **SCOUT** | Daily 06:00 EAT | Job boards, news, company data (free tiers) | Scored target accounts with signal + reason | Supabase `accounts` | Approve weekly list (Mon) | 150 qualified/wk |
| **DOSSIER** | GHL *appointment booked* webhook; or account approved | Account + contact | One-page Bottleneck Brief: likely pain, evidence, hypothesis, number to test | Supabase `briefs` + GHL note | Skim before call | Ready ≤ 10 min after booking |
| **SCRIBE** | Approved accounts | Brief + `copy/cold-email-sequence.md` | First line + 4-touch sequence | Supabase `outreach_drafts` → cold-email tool after approval | Approve each batch | Reply ≥ 3% |
| **VOICE** | New demo / project note / metric | Notes, metrics, transcripts | LinkedIn, X, YouTube drafts | Supabase `content_drafts` | You edit and post | 5 LinkedIn/wk |
| **GATE** | Site chat, Scorecard, WhatsApp | Conversation | Qualification + booking link | GHL contact + tags | Review booked calls daily | 30% conv → booked |
| **CLOSER** | GHL stage → *Call held* | Call notes | Audit/Sprint proposal draft; follow-ups | GHL Documents (draft) | Approve every proposal | Sent ≤ 24h |
| **PULSE** | Mon 07:00 EAT | GHL opportunities, Supabase KPIs, hours log, cash | One-page scorecard | Supabase `kpi_weekly` + email/WhatsApp to you | Fri review | Every Monday |

## Build order
Week 3: SCOUT → DOSSIER → SCRIBE. Week 4: PULSE. Weeks 5–6: CLOSER, VOICE. GATE v0 ships with the site; WhatsApp channel later.

## Conventions
- Prompts live in `automations/prompts/<agent>.md`, versioned. n8n workflow exports in `automations/n8n/<agent>.json` (strip credentials before commit).
- Every Claude call logs model, tokens, cost and correlation ID to `agent_runs`.
- Off switch: each workflow checks `agent_settings.enabled` first.
