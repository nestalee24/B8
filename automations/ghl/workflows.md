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

## WF-07 · Meta Lead Ad submitted
**Trigger:** Facebook Lead Form submitted (GHL Facebook integration)
1. Upsert contact; tags `src:meta-ads`; `b8_consent_basis` = Opt-in (form must carry the consent line)
2. Immediately: email with Scorecard result/link + booking link; push notification to you
3. Conversion API event `Lead`
4. Then hand over to WF-01 nurture (exit on booking, reply, `dnc`)

## WF-08 · Inbound DM / web chat
**Trigger:** Customer replied (channel: Facebook, Instagram, Live Chat)
1. Tag `src:meta-dm` (FB/IG) if no `src:*` tag yet
2. Conversation AI in **Suggestive mode** drafts a reply (GATE rules, `automations/prompts/gate.md`); you approve in the app
3. Booking link sent → WF-02 takes over on booking

## WF-09 · Missed call on the US number *(after A2P registration)*
**Trigger:** Call status = missed / voicemail
1. Tag `src:inbound-call` if new; task "Call back within 1 hour (working hours)"
2. After A2P only: SMS "Sorry I missed you — book a time here: {link}. Reply STOP to opt out."

## WF-10 · Proposal follow-up
**Trigger:** Document/contract sent
1. Viewed → push notification to you
2. Not signed after 2 days → task "Call about the proposal"; 3 days → follow-up email (draft, you approve); 7 days → final email
3. Signed → WF-11

## WF-11 · Signed → deposit paid
**Trigger:** Document signed
1. Send 50% deposit invoice (if not collected on signing)
2. Invoice paid → opportunity *Audit won* (or *Sprint in progress*), Conversion API `Purchase` with value → WF-05 kickoff
3. Unpaid after 3 days → reminder; 7 days → task for you

## WF-12 · Readout done → proof + next step
**Trigger:** Delivery opportunity → *Readout done*
1. Task: send Sprint proposal within 48 h (CLOSER draft)
2. Founding clients: drafted request for baseline/result metrics, testimonial, case-study permission, one peer intro — you approve and send

## WF-13 · Lost / not now nurture
**Trigger:** Opportunity → *Lost / not now* (reason ≠ No pain)
1. Monthly email with one Bottleneck Autopsy or demo (opt-out on every email)
2. Day 90: task "Re-open: has {process} changed?"

## WF-14 · Cold-call disposition
**Trigger:** `b8_call_outcome` changed
- Connected – interested → send booking link email (draft, you approve) + move to *Call booked* once booked
- Connected – not now → task in 30 days; stage *Lost / not now* reason Timing
- Voicemail / No answer → retry task in 2 working days, max 3 attempts, alternate morning/afternoon in prospect's time zone
- Wrong number → clear phone, task to research
- DNC → tag `dnc`, remove from all workflows and lists, never contact again

## WF-15 · Receptionist demo line call
**Trigger:** Call ended on US #2 (Voice AI)
1. Upsert contact, tag `src:demo-line`, `offer:receptionist`; pipeline *B8 Receptionist* → *New lead* (or *Demo booked* if the AI booked)
2. Call summary + recording link as a note; push notification to you
3. Not booked → email (draft, you approve) with the booking link next business morning, caller's time zone

## WF-16 · Receptionist won → live
**Trigger:** *B8 Receptionist* → *Won* (setup invoice paid)
1. Create sub-account checklist task; intake form email; book 30-min intake call
2. Start monthly subscription on go-live date; 20-call eval set must pass before forwarding is switched on
3. Day 30: report (calls answered, bookings, after-hours) + testimonial request (founding clients)

## Global rules
- Every marketing email: opt-out link, physical address, honour `dnc` everywhere.
- No workflow sends cold messages to contacts who didn't opt in.
- Business hours only for any message to a human (the contact's timezone if known, else ET).
