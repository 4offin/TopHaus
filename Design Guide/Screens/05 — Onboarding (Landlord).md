# Onboarding — Landlord

**Route:** `/onboarding/landlord`
**Access:** Authenticated, landlord role, onboarding incomplete
**Pattern:** Multi-step wizard with persistent progress bar.

---

## Progress Bar
- Steps: Identity → Property → Payment → MFA Setup → Done

---

## Step 1 — Identity Verification
- Identical flow to Tenant onboarding Step 1
- Document types: Passport / National ID
- Liveness check via Onfido / Veriff

---

## Step 2 — Property Verification
- Headline: "Tell us about your property"
- Explanation: "We verify ownership to protect tenants and ensure listing quality."
- Fields:
  - Property address (autocomplete via geocoding API)
  - Property type: Apartment / House / Studio / Room in shared property
  - Ownership status: Owner / Mandated agent (agency acting on behalf of owner)
- Document upload: "Proof of ownership or mandate"
  - Accepted: acte de propriété, bail emphytéotique, written agency mandate
  - Format: PDF; max 20MB
- Review notice: "Our team verifies ownership documents within 48 hours. You can prepare your listing in the meantime."
- Multiple properties: "Add another property" link (adds additional address + document row)

---

## Step 3 — Payment Setup
- Headline: "Set up billing"
- Explanation: "Your service fee (1.75% of monthly rent per active lease) is charged monthly via SEPA direct debit."
- IBAN input with bank name auto-detected
- Account holder name
- Mandate confirmation: "By continuing, you authorise [Platform] to debit your account according to the SEPA mandate. You can cancel at any time."
- SEPA mandate reference shown and downloadable after confirmation

---

## Step 4 — MFA Setup
- Identical to Tenant onboarding MFA step

---

## Step 5 — Done
- Headline: "Ready to list."
- Summary: property verification pending (or confirmed if auto-approved)
- Two action buttons:
  - "Create my first listing" → Create Listing screen
  - "Go to dashboard" → Landlord Dashboard
- Note: "Listing will go live once property ownership is confirmed (up to 48h)"
