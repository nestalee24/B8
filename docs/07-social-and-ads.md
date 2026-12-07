# Social Accounts + Meta Ads Setup

**Who does what:** you create the accounts. They need your real identity, 2FA and phone or ID checks, and they can't be made from this repo. This file is the checklist. Tick each item off in order and log handles and IDs in `data/private/accounts.md` (gitignored). Secrets only go in `.env`.

Menu names in Meta and GHL move often. If a path below doesn't match, search the setting by name.

---

## 0. Before you start (blocked on the domain)

- [ ] **Domain bought.** Main domain = site + GHL email subdomain (e.g. `mail.<domain>`). The 2 cold-outreach domains stay separate (`docs/03-ghl-setup.md`).
- [ ] **One handle, reserved everywhere the same day.** Match the domain. Keep it ≤ 15 characters (X's limit). Log it in `docs/decisions.md` #11.
- [ ] **Mailboxes on the main domain:** `hello@` (brand logins + public contact) and your own name. Brand accounts log in with `hello@`. Personal profiles stay on your personal login.
- [ ] **Password manager + authenticator app** (not SMS) on every account. Store recovery codes in the password manager.
- [ ] **US phone number** bought (section 4). Use it as the business phone on every profile.

## 1. Accounts, in order

| # | Account | Why | Notes |
|---|---|---|---|
| 1 | LinkedIn: your profile | Main channel for enterprise buyers | Headline: "Find the bottleneck. Kill it. AI automation for ops & sales teams". Retire BBS |
| 2 | LinkedIn Company Page | Credibility; later the Insight Tag + ads | Admin = your profile |
| 3 | Facebook: your real profile | Meta requires a real person to admin a business | 2FA on. **Never a fake/second profile**: Meta bans those and takes the ad account with them |
| 4 | Meta Business portfolio (business.facebook.com) | Owns the Page, IG, ad account, pixel | Name "B8 — Building Infinity". Add a backup admin you trust when you have one |
| 5 | Facebook Page | Needed to run ads; DMs go to GHL | Category: Business consultant |
| 6 | Instagram professional (Business) | Reels/shorts, DMs, retargeting | Connect to the Page inside the portfolio |
| 7 | Meta ad account | Ads | See 2.2: **currency and time zone can't be changed later** |
| 8 | YouTube channel (brand account on `hello@`) | 1 long video + 3 shorts / week (plan target) | |
| 9 | X, TikTok | Reserve the handle only | Low priority; no posting plan yet |

## 2. Meta setup inside the portfolio

1. **Business settings → Accounts:** add the Page, connect Instagram.
2. **Ad account → Create:** name `B8 – Main`, currency **USD**. Pick the time zone deliberately: it can't be edited and fixes your reporting day. Use **America/New_York** if the US is the main market (decision #12); otherwise Africa/Nairobi. Pay with your own card for now and switch to the LLC card later (`docs/08-us-entity.md`).
3. **Events Manager → Connect data → Web:** create dataset `B8 site`. Pixel ID → `NEXT_PUBLIC_META_PIXEL_ID`. Generate a Conversions API token → `META_CONVERSIONS_API_TOKEN` (`.env` only, never committed).
4. **Brand safety → Domains:** add the main domain and verify it with a DNS TXT record.
5. **Business verification:** wait for the LLC. The legal name, address, phone and website must match the registration documents. Unverified portfolios can still run ads, with lower limits.
6. **Security centre:** require 2FA for everyone in the portfolio.
7. **Connect GHL:** GHL → Settings → Integrations → Facebook & Instagram. Select the Page + IG. This brings DMs, comments and Lead Ad forms into GHL Conversations.
8. **WhatsApp Business (later):** the WhatsApp number must not already be on the WhatsApp app. Decide whether the US number or a Kenyan one becomes the WhatsApp line before you register it.

## 3. Profile copy (drafts, approve before use)

- **Display name:** B8 — Building Infinity
- **Short bio (IG/X, ≤150):** `Find the bottleneck. Kill it. One manual process automated with AI in 3 weeks, with the number agreed first. ↓ Take the Bottleneck Scorecard`
- **LinkedIn Page tagline:** `One bottleneck. One number. Three weeks.`
- **LinkedIn / Facebook About:**
  > Most teams don't need more people. They need the one slow, manual step taken out. B8 finds that bottleneck in 5 days, removes it with AI automation in 3 weeks, and agrees the success number before work starts. If we miss it, we keep working at no charge. Start with the 3-minute Bottleneck Scorecard.
- **Link in bio:** `https://<domain>/scorecard?utm_source=<platform>&utm_medium=organic&utm_campaign=bio`
- **Visuals:** obsidian background, brass wordmark, one result number in Geist Mono (`docs/02-brand.md`). No robots, no glowing brains.

## 4. US phone number

- Buy the number **inside GHL** (Settings → Phone Numbers, LC Phone) so calls, voicemail and texts land in Conversations and on the LeadConnector mobile app. Forward calls to your mobile during working hours.
- **Calls and voicemail work straight away.**
- **SMS to US numbers needs A2P 10DLC registration** (brand + campaign). It asks for business details, and realistically it waits for the LLC + EIN. Until then, use voice, email and WhatsApp. Don't text US contacts from an unregistered number: carriers block it, and it can trigger TCPA claims.

## 5. Should B8 run Meta ads? (recommendation)

**Fit:** the buyer is a Head of Ops / RevOps at a large company. Meta can't target job titles well, so cold Meta ads to enterprise tend to produce expensive, low-fit leads. Meta earns its place in three jobs:

1. **Retargeting** people who visited the site, watched a demo or opened the Scorecard.
2. **Scorecard lead magnet** aimed at mid-sized companies' owners and ops managers (the plan's cash-bridge segment from Sun 31 Jan).
3. **Lookalikes** of Scorecard completers, once there are ~100 of them.

For enterprise, **LinkedIn ads** (job-title targeting, Lead Gen Forms) will be the paid channel, once there's proof to show and budget to spend.

**Spend gate:** no ad spend until all three are true:
- the site + Scorecard are live,
- one 90-second demo video is published,
- the consent-gated pixel fires correctly.

**First test (proposal, numbers are a starting point, not a forecast):**
- $10–15/day for 14 days, retargeting + Scorecard.
- Kill rule: after $300 spent, if fewer than 1 booked Bottleneck Call, stop and rewrite before spending more.

## 6. Tracking + consent

**Conflict to resolve (decision #13):** `docs/05-website-brief.md` says "no cross-site tracking". The Meta Pixel and LinkedIn Insight Tag are cross-site tracking. UK/EU (PECR + GDPR) and the Kenya DPA require opt-in before they fire.

**Recommendation:**
- A cookie banner with **Reject as easy as Accept**. Pixel and Insight Tag load only after Accept.
- Conversions API is sent server-side from GHL, **only for contacts who ticked the Scorecard consent box**.
- List Meta and LinkedIn as subprocessors in `/privacy`.

**UTM convention**
- `utm_source` = `meta` | `linkedin` | `youtube` | `email` | `whatsapp`
- `utm_medium` = `paid` | `organic` | `dm` | `bio`
- `utm_campaign` = `YYYYMM-name` (e.g. `202701-scorecard-retarget`)

GHL stores first/last attribution on the contact.

**Conversion events sent to Meta (from GHL workflows, "Facebook Conversion API" action)**

| Event | When | Value |
|---|---|---|
| `Lead` | Scorecard complete / Lead Ad submitted | — |
| `Schedule` | Bottleneck Call booked | — |
| `Purchase` | Deposit invoice paid | invoice amount, USD |
