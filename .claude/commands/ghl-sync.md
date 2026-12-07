---
description: Check GoHighLevel matches the config in data/ghl/
---
Compare the live GoHighLevel location against `data/ghl/pipelines.json`, `custom-fields.json`, `tags.json` and `docs/03-ghl-setup.md`.

Use the `highlevel` MCP server if connected; otherwise run `npm run ghl:check`.
Report a table: item · expected · found · action. Do NOT create, edit or delete anything in GHL without my explicit yes — propose the exact changes first. For custom fields and tags, the fix is `npm run ghl:bootstrap -- --apply`. Pipelines and calendars I create by hand; give me click-by-click steps.

$ARGUMENTS
