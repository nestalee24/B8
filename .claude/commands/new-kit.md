---
description: Scaffold a new B8 Kit with its five required parts
---
Create `kits/<slug>/` for the kit named in $ARGUMENTS, following docs/01-business-context.md (Kits) and docs/06-agent-squad.md conventions.

Every kit ships five parts:
1. `workflow/` — n8n workflow template (credentials stripped) + `prompts/*.md`
2. `evals/` — eval set format (`cases.jsonl`: input, expected, pass criteria) with 3 example cases and a runner script; target 20–50 real cases before go-live
3. `SPEC.md` (one page) + `roi-calculator` (hours lost × loaded cost × % removed vs fee)
4. `RUNBOOK.md` — what to monitor, what breaks, who to call, off switch
5. `DEMO.md` — 90-second demo script with metric overlay beats

Use only illustrative numbers, clearly labelled. Ask me before assuming client-specific details.
