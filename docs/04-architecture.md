# B8 System Architecture

```
                    ┌──────────────────────────┐
  Visitors ───────► │  website/  (Next.js)     │── Claude intake assistant (Claude API)
                    │  Scorecard · Kits · Book │
                    └──────┬───────────┬───────┘
          Scorecard result │           │ embedded calendar
                           ▼           ▼
                    ┌──────────────────────────┐   webhooks    ┌──────────────────────┐
                    │  GoHighLevel (CRM)       │ ────────────► │  n8n (VPS)           │
                    │  contacts · pipelines    │ ◄──────────── │  SCOUT  DOSSIER      │
                    │  calendars · workflows   │   API / MCP   │  SCRIBE CLOSER VOICE │
                    │  docs & contracts · inv. │               │  GATE   PULSE        │
                    └──────────────────────────┘               └──────┬───────────────┘
                                                                      │
              Cold-email tool (2 outreach domains) ── replies ──►  n8n │
                                                                      ▼
                                                     ┌──────────────────────────┐
                                                     │ Supabase (Postgres)      │
                                                     │ accounts · briefs ·      │
                                                     │ outreach · kpi_weekly    │
                                                     └──────────────────────────┘
```

## Systems of record
| Data | Lives in | Why |
|---|---|---|
| People you talk to, deals, bookings, invoices | **GHL** | Where you work day to day |
| Target-account research, briefs, outreach drafts, eval sets, weekly KPIs | **Supabase** | Agent workspace; survives if GHL is cancelled |
| Strategy, specs, prompts, templates, workflow exports | **This repo** | Versioned; Claude Code reads it |
| Real contact/client data files | `data/private/` (gitignored) | Never committed |

## Sync rules
- GHL contact ID is stored on the Supabase `accounts`/`contacts` row (`ghl_contact_id`). Supabase never overwrites GHL stage; GHL never stores raw research.
- One n8n sub-workflow `crm.upsertContact` owns all writes to GHL — swap it out if GHL is cancelled.
- The site talks to the CRM only through `website/lib/crm/index.ts` (adapter: `ghl` | `supabase`), selected by `CRM_PROVIDER`.
- Every agent write is idempotent (keyed on email or domain) and logged with a correlation ID.

## Environments
- `staging` and `production` for every client build (PRODUCTION_REALITY.md standards + 14-point launch checklist).
- B8's own stack: GHL Demo Lab sub-account = staging for workflows.

## Hosting
- Site: a host whose free or paid tier allows commercial use (check terms before launch).
- n8n: small VPS (~$8/mo), Docker, daily backups, behind HTTPS.
