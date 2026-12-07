# US Entity Runbook: Wyoming LLC

**Status (7 Dec): deferred.** Revisit after the first client signs. Until then, B8 runs on the current setup (decision #1).

**Can be done before the LLC, as an individual:** a US virtual mailbox (USPS Form 1583, online notary). It gives a real US postal address for the CAN-SPAM footer of cold emails. Show it as a mailing address, never as an office.

**Not legal or tax advice.** Rules and fees change. Confirm each step with a US formation provider and an accountant who knows **both** US non-resident filings and KRA before you file. Items marked *verify* are the ones most likely to have changed.

**Honesty rule:** a Wyoming LLC with a US number makes B8 a US company. It doesn't give B8 a US office. Say "US company, team in Nairobi". Never claim a US office or US staff that don't exist. Nairobi is also a selling point for the African-enterprise segment.

---

## Phase 0: now, before the LLC

| Item | Do now | Re-point after the LLC |
|---|---|---|
| Domain + Google Workspace | Yes | — |
| US phone (GHL LC Phone) | Yes; voice only | A2P 10DLC registration with LLC + EIN → SMS on |
| Social + Meta portfolio | Yes (`docs/07-social-and-ads.md`) | Meta business verification with LLC documents |
| GHL business profile | Brand name, US phone, your current address | Legal name, US mailing address, EIN |
| Getting paid | Bank transfer / current route (decision #8) | Stripe (US) connected to GHL Payments |
| Contracts | Current party name | Party = the LLC; governing law (lawyer decides) |
| Email footer address (CAN-SPAM) | A real postal address you control | US virtual mailbox address |

## Phase 1: form the LLC (week of the first signed client)

1. **Formation + registered agent.** Use a Wyoming registered-agent service. Expect roughly $100 state filing + registered agent fee/yr (*verify*).
   - Name: "B8 Building Infinity LLC" or similar (check availability).
   - Single-member, manager-managed.
2. **Operating agreement.** Single-member template, signed. Keep it in `data/private/`, never commit it.
3. **EIN.** Foreign owners with no SSN/ITIN apply with Form SS-4, by fax or phone to the IRS international line. It can take days to weeks (*verify* current method). Leave the SSN/ITIN line blank as instructed for foreign applicants.
4. **US mailing address.** A virtual mailbox (USPS-registered CMRA) for post and for the CAN-SPAM footer. A registered agent's address usually can't be used for mail.
5. **Bank.** A US business account that accepts non-resident founders (e.g. Mercury, Relay, Wise Business). Check which accept a Kenyan-resident owner today (*verify*). Apply as soon as the EIN arrives.
6. **Stripe.** US Stripe account on the LLC + EIN + US bank. Connect it in GHL → Payments → Integrations. Then deposit invoices and payment links work from GHL (closes decision #8).
7. **Re-point accounts.** Work through the right-hand column of the Phase 0 table:
   - A2P 10DLC
   - Meta verification
   - GHL profile
   - contract templates
   - website footer + `/privacy` + `/terms` (legal entity name)
   - email footers
8. **Insurance (before the first Sprint goes live).** Professional liability (E&O) + cyber. Enterprise procurement will ask for both.

## Ongoing compliance (put the dates in your calendar)

| What | When | Notes |
|---|---|---|
| Wyoming annual report + licence tax | Each year, in the month the LLC was formed | ~$60 minimum (*verify*) |
| **Form 5472 + pro forma 1120** | Each year, with the federal deadline | Required for a **foreign-owned single-member LLC** even with no US tax due. Penalty for missing it is **$25,000** (*verify*). Use an accountant |
| FinCEN BOI report | — | US-formed companies were exempted in March 2025 (*verify* still current) |
| Registered agent renewal | Yearly | |
| Kenya | Ongoing | You are still a Kenyan tax resident. LLC profit is very likely taxable in Kenya through you. Agree treatment with a KRA-savvy accountant. Register with the ODPC as data controller/processor if thresholds apply (Kenya DPA) |

## Environment changes the LLC triggers in this repo

- `.env`:
  - `STRIPE_SECRET_KEY` / `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` (only if the site ever takes payment directly; GHL handles invoices)
  - `BUSINESS_LEGAL_NAME`
  - `BUSINESS_POSTAL_ADDRESS`
- `CLAUDE.md` + `docs/01-business-context.md`: entity, location wording, and spelling once decision #12 is made.
- `docs/decisions.md`: log formation date, EIN received, bank opened, Stripe live.
