# Website v1 Brief — b8 site

**Goal:** turn attention into booked Bottleneck Calls. Ship by Sun 20 Dec 2026.
**Stack:** Next.js (App Router, TypeScript), Tailwind, Geist / Geist Mono, deployed static-first. Server routes only for Scorecard submit + intake assistant.
**Spelling + time:** US spelling; show times in ET. **Location wording:** "US-focused, team in Nairobi". No US address until the LLC/mailbox exists.
**Brand:** `docs/02-brand.md`. Dark (obsidian) by default. One brass accent per screen; signal orange only on result numbers.

## Pages
1. **Home** `/`
   - Hero: "Find the bottleneck. Kill it." Sub: "One bottleneck. One number. Three weeks." CTA: *Take the Bottleneck Scorecard* + secondary *Book a 20-minute call*
   - The bottleneck map (6 functions → kill), each with a mono metric example ("9 hours → 4 minutes" — label as illustrative until real)
   - How it works: Audit (5 days) → Sprint (15 days) → Run
   - Metric guarantee block
   - Proof: "We run B8 on its own agent squad" + Mwalimu Biashara case study card + demo videos
   - Founder strip
2. **Scorecard** `/scorecard` — 10 questions from `data/templates/scorecard-questions.json`, one per screen, progress bar; result page with score, top bottleneck, 3 quick wins; email capture before result; CTA book call (GHL calendar embed). On submit → `POST /api/scorecard` → CRM adapter.
3. **Kits** `/kits` and `/kits/[slug]` — Lead Response Agent first (90-sec demo, ROI calculator, what it replaces).
4. **Offer** `/offer` — Audit / Sprint / Run with prices; Founding Client Program section (2 places).
5. **Book** `/book` — GHL Bottleneck Call calendar embed (iframe URL from env `NEXT_PUBLIC_GHL_BOOKING_URL`).
6. **AI Receptionist** `/receptionist`: separate landing page for US small businesses. Pain: missed calls. Big "Call our AI receptionist now" button with demo line #2, pricing, how it works, booking CTA. Brief in `docs/10-ai-receptionist.md`.
7. **Legal** `/privacy`, `/terms` — US-first (CCPA-aware) + Kenya DPA + GDPR privacy notice; call-recording and AI-voice notice; list subprocessors (GHL, Supabase, Anthropic, host).

## Intake assistant (GATE v0)
Floating chat. Claude API via server route. System prompt in `automations/prompts/gate.md`. Asks: role, company, which process is slow, how many hours/week. Hands off to booking link. Never quotes custom prices beyond the published ladder. Stores transcript summary on the contact.

## Non-negotiables
- Lighthouse ≥ 90 on mobile; works without JS for content pages
- No secrets in client bundles; PIT only in server routes
- Consent checkbox on Scorecard ("B8 may contact me about my results") → `consent_basis` field
- OG images per page in brand colours
- Analytics: privacy-friendly, no cross-site tracking
