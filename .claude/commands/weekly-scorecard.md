---
description: Build this week's PULSE scorecard
---
Build the Monday scorecard for the week starting $ARGUMENTS (default: this Monday, America/New_York).

Pull: GHL opportunities by stage and value, appointments booked/held/no-show (MCP or API); Supabase `outreach_drafts` sent/replied, `hours_log`, `kpi_weekly` history.
Compare against targets in docs/01-business-context.md (base-case ramp, funnel, content, hours by phase from docs/00-work-plan.md).
Apply the decision rules (Week 4/6/8/12 checkpoints) and say plainly which one triggers, if any.
Output: one page — 5 numbers that matter, red/amber/green vs target, 3 actions for the week. Append the row to Supabase `kpi_weekly` only after I approve.
