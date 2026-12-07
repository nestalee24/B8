# B8 AI Receptionist: productised package (v0.1)

**What it is:** an AI voice agent (GHL Voice AI) that answers every call to a small business, 24/7. It answers questions from the business's own FAQ, qualifies the caller, books into their calendar, and texts back anyone it misses. The owner gets a summary of every call.

**Why it's in B8:** same promise, smaller buyer. **One bottleneck (missed calls). One number (calls answered / jobs booked). Live in days, not weeks.** It brings in cash faster than an enterprise Audit, and one client at $397/mo covers GHL on its own (see the keep rule in `docs/00-work-plan.md` §5).

**Positioning guard:** keep it on its own landing page (`/receptionist`), its own pipeline and its own outreach. Enterprise buyers shouldn't see "AI receptionist for plumbers" on the home page, and plumbers don't need the Audit ladder.

---

## 1. Who buys

US small businesses where a missed call is a lost job:
- home services (HVAC, plumbing, roofing, electrical, pest control)
- dental + med spa
- law firms (intake)
- real estate + property management
- auto repair

Buyer: owner or office manager. Signals:
- no answer or voicemail when called during the day or after hours
- "call us" as the main CTA on the site
- reviews mentioning "never called back"

**Don't invent stats** about missed-call rates in copy. Use the prospect's own number instead: ask "how many calls a week go to voicemail?", or count them with a missed-call audit (§5).

## 2. Offer (proposed, validate on the first 10 calls)

| | Price | What's included |
|---|---|---|
| **Setup** | $750 one-time | Script + FAQ built from their site and a 30-min intake call, calendar connection, call-forwarding set-up, missed-call text-back, 20-call test set run before go-live |
| **Monthly** | $397/mo, month to month | Hosting in a GHL sub-account, call summaries, monthly tune-up, up to N minutes (set once real per-minute cost is known), overage at cost + margin |
| **Founding offer** | Setup waived for first 3 clients | In return: before/after numbers, testimonial, permission to publish |

**Guarantee (draft):** if it doesn't answer ≥ 95% of forwarded calls in the first 30 days, the month is free.

Before quoting, check the real cost per client in GHL Billing: LC Phone minutes + Voice AI per-minute + SMS. Keep gross margin ≥ 70%.

## 3. Demo line (US number #2)

- **What it does:** Voice AI answers as **"B8's AI receptionist"**. It's honest and live: it explains the service, answers pricing questions from the offer above, qualifies (business type, call volume, current setup) and books a 15-min demo on the *Receptionist Demo* calendar.
- **Disclosure:** the first sentence says it's an AI assistant and that calls are recorded. Some US states require all-party consent to record (e.g. CA, FL, IL, PA, WA), so announce it on every call.
- **Where it appears:** `/receptionist` ("Call it now: +1 …"), receptionist cold emails and calls, and LinkedIn/IG posts.
- **Optional second persona:** a demo for a fictional business, clearly named as a demo (e.g. "Demo Plumbing Co."), on a sub-account in the Demo Lab. Never pose as a real business.

## 4. Delivery: per client

1. GHL **sub-account per client** (their data stays separate).
   - **Limit:** Starter allows 3 sub-accounts: B8 + Demo Lab + 1 client.
   - **Client #2 needs Unlimited ($297/mo).** Upgrade only when client #2 signs: at that point 2 × $397 covers it.
2. A number in their sub-account. The client forwards their existing line to it, on no-answer or always. Their number never changes.
3. **A2P 10DLC** is registered under **the client's** business (they have an EIN). So missed-call text-back works for clients even before B8's own LLC exists.
4. Voice AI:
   - prompt from their FAQ
   - booking into their calendar
   - transfers to a human for urgent calls / existing customers
   - after-hours mode
5. **Eval set before go-live** (CLAUDE.md rule 7): 20 test calls covering the common questions, booking, urgent transfer, angry caller, wrong number and spam. All must pass.
6. **Off switch:** if the AI fails, calls forward straight to the owner's mobile/voicemail. Document it in their runbook.
7. Monthly report: calls answered, after-hours calls, bookings, transfers, missed-call texts sent (baseline → result in mono).

Build the reusable parts as **Kit 5** with `/new-kit ai-receptionist`.

## 5. Sales motion

1. **List** of local businesses in 3–5 US metros, one niche at a time (SCOUT, or a lead list tool). Business phone numbers only.
2. **Missed-call audit:**
   - call the business during the day and after hours, from US #1
   - log answered / voicemail / no answer
   - note: this is a real call, so be a real caller: ask a genuine question about the service; don't fake an emergency
3. **Cold call or email** with their own result: "I called at 6:40 pm Tuesday and got voicemail. If that call had been a customer, who would have answered?" Then: "Call this number and hear what would have happened" → demo line.
4. **15-min demo** → setup invoice + monthly subscription from GHL → go-live in ≤ 5 working days.

Channels: cold calls (US #1), cold email (outreach domains, never GHL), Meta ads to local business owners (this offer *does* fit Meta targeting, unlike the enterprise offer), LinkedIn.

## 6. Pipeline: *B8 Receptionist*

New lead → Audited (missed-call check done) → Contacted → Demo booked → Demo held → Proposal / checkout sent → Won (setup paid) → Live → Churned

Tags: `offer:receptionist`, `src:cold-call`, `src:demo-line`.

## 7. Compliance notes

- **Inbound** AI answering is fine with disclosure.
- **Outbound AI voice calls** (the AI calling prospects) are a different matter: the FCC treats AI voices as "artificial" under the TCPA, so they need prior express consent. **B8 doesn't do outbound AI calls.** Cold calls are made by you, by hand.
- Recording notice on every call (all-party-consent states).
- Health businesses (dental/med spa): no medical advice from the AI. Collect minimal data. Check with the client whether HIPAA applies before storing call details.
