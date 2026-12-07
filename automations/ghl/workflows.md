# GHL Workflows

Build in the UI, test with a dummy contact, then record the final version here (trigger, steps, IDs). Keep each one small.

## WF-01 · Scorecard intake
**Trigger:** Contact tag added `scorecard-complete` (set by site `/api/scorecard`)
1. If `b8_scorecard_score` ≥ 18 → add opportunity *B8 Sales / New lead*, value $1,000; internal notification to you (WhatsApp/SMS)
2. Send email "Your Bottleneck Scorecard: {{top bottleneck}}" with 3 quick wins + book link
3. Wait 2 days → if no appointment, send email 2 (relevant 90-sec demo)
4. Wait 4 days → if no appointment, email 3 (one-page playbook) → end
5. Exit on: appointment booked, reply, `dnc`

## WF-02 · Bottleneck Call booked
**Trigger:** Appointment booked — calendars *Bottleneck Call*, *Discovery*
1. Move/create opportunity → *Call booked*
2. Confirmation email with what to prepare ("which process, how many people, hours/week")
3. Webhook → n8n `dossier.run` (DOSSIER brief back as a note in ≤ 10 min)
4. Reminders: 24h and 1h before (email; WhatsApp once the add-on is live)

## WF-03 · No-show recovery
**Trigger:** Appointment status → no-show
1. Tag `no-show`; email + task "Re-book in 2 hours"
2. Wait 1 day → second nudge with booking link → end

## WF-04 · Call held → proposal
**Trigger:** Appointment status → showed
1. Move to *Call held*; task "Paste call notes within 1 hour"
2. When opportunity → *Audit proposed*: webhook → n8n `closer.draft` (proposal draft in GHL Documents for approval)
3. Wait 3 days after proposal sent → follow-up task; 7 days → follow-up email

## WF-05 · Audit won → delivery
**Trigger:** Opportunity stage → *Audit won*
1. Send 50% deposit invoice
2. Create *B8 Delivery / Audit in progress* opportunity
3. Kickoff email with data-access checklist; book Readout 5 working days out

## WF-06 · Cold-email reply (inbound from n8n)
**Trigger:** Inbound webhook from n8n
1. Upsert contact, tag `src:cold-email`, stage *Replied*
2. Task for you within business hours: "Reply and propose a call"

## Global rules
- Every marketing email: opt-out link, physical address, honour `dnc` everywhere.
- No workflow sends cold messages to contacts who didn't opt in.
- Business hours only for any message to a human (EAT, or the contact's timezone if known).
