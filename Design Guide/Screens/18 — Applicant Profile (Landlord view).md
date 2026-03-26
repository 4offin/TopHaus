# Applicant Profile — Landlord View

**Route:** `/applications/[application-id]/profile`
**Access:** Authenticated, landlord role + tenant has consented to share full Passport

---

## Consent Gate
- If tenant has not yet shared full Passport:
  - "Request full Rental Passport access"
  - Tenant receives notification: "[Landlord first name] is requesting access to your full Rental Passport for [listing address]"
  - Tenant approves in their app → landlord gains access
  - If tenant declines: access denied state shown with note

---

## Applicant Header
- First name + last initial
- Nationality + residence country
- Employment: type / employer name / start date
- Income band (range, not exact figure)
- Application date + cover message

---

## Rental Passport — Full View (read-only)

**Score block**
- Score + tier + confidence level
- Last updated

**Score Breakdown**
- Payment consistency / tenancy duration / income ratio / deposit claims / employment stability
- Each component: score sub-value + short label

**Bank-Verified History**
- Verified periods listed: country / duration / monthly amount band / on-time rate
- "36 months verified across 2 countries" summary
- No raw transaction data, bank names, or IBANs shown to landlord

**Document-Verified History**
- Documents: type / country / period / verification status
- AI-parsed summary only; no document images visible to landlord

**Rental Timeline**
- Visual timeline of rental periods (country-level, no addresses)
- Gaps highlighted

---

## Rent-to-Income Analysis
- This listing's rent: €X,XXX
- Applicant income band: €X,XXX–€X,XXX
- Estimated rent-to-income: X–X%
- Reference: "Luxembourg median rent-to-income is 39%"
- Risk indicator: Low / Moderate / High (based on ratio)

---

## Actions (sticky bottom bar)
- "Shortlist" / "Invite to visit" / "Offer lease" / "Reject"
- "Send message" button
- "Back to pipeline" link
