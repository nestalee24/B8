# n8n — B8 agent squad

Self-hosted n8n on a small VPS (Docker). Specs in `docs/06-agent-squad.md`; prompts in `automations/prompts/`.

## Layout
```
automations/n8n/
  scout.json        # exports — credentials stripped before commit
  dossier.json
  scribe.json
  pulse.json
  closer.json
  voice.json
  gate.json
  crm-upsert-contact.json   # the ONLY sub-workflow that writes to GHL
```

## Credentials (set in n8n, never in exports)
- Anthropic API key
- Supabase URL + service role key
- GHL Private Integration Token (+ location ID)
- Cold-email tool API key

## Conventions
- First node of every workflow: read `agent_settings.enabled`; stop if false.
- Pass a `correlation_id` through every node; log to `agent_runs`.
- Retries with exponential backoff on HTTP nodes; respect GHL ~100 requests / 10 s.
- Anything that leaves the building goes to a `*_drafts` table with status `draft` and waits for approval.
- n8n ≥ 1.104 can also call HighLevel's MCP server (`https://services.leadconnectorhq.com/mcp/`, streamable HTTP, PIT auth) via the MCP Client node.
