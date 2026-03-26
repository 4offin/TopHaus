# Lease Constructor

**Route:** `/leases/new` (triggered from "Offer lease" in Tenant Pipeline)
**Access:** Authenticated, landlord role

---

## Layout
Multi-step wizard. Both parties see different views at different stages. Legal disclaimer shown in header: "Templates reviewed by Luxembourg-registered avocat. Last reviewed: [date]."

---

## Stage 1 — Landlord Builds the Lease

### Step 1 — Property & Parties (auto-filled from listing + applicant)
- Landlord: full legal name, address, nationality (from onboarding)
- Tenant: full legal name, nationality, current address (from onboarding)
- Property: full address, type, surface area, floor, energy class
- All fields editable with override

### Step 2 — Lease Terms
- Duration type: Fixed term / Indefinite
  - If fixed: start date + end date (min 1 year for standard residential in LU)
  - If indefinite: start date + notice period (statutory default pre-filled: 3 months)
- Monthly rent: €input (pre-filled from listing)
- Charges: Fixed (€/month) / Provision (€/month advance, annual reconciliation date)
- Deposit method: Zero Deposit (platform insurance) / Traditional cash (2 months, bank account)
- Rent payment due date: dropdown (1st / 5th / 15th of month)
- Rent payment method: SEPA transfer (IBAN input)

### Step 3 — Clauses
- Standard clauses (pre-included, read-only, legally required):
  - Tenant's right of peaceful enjoyment
  - Landlord's maintenance obligations
  - Prohibited alterations without written consent
  - Luxembourg law governing clause
- Optional clause library (toggles):
  - Pets: Allowed / Not allowed / Permitted species listed
  - Subletting: Allowed with consent / Not allowed
  - Renovation: Tenant may / may not make non-structural modifications
  - Parking: Included in rent / Not included / Separate agreement
  - Storage / cellar: Included / Not included
  - Professional use: Not permitted / Permitted (specify)
- Custom clause field: free text; AI flags potentially illegal content in real time
  - Illegal pattern examples: income discrimination, blanket deposit forfeiture, waiver of statutory rights

### Step 4 — Preview
- Full lease rendered as styled PDF preview in browser
- Scrollable; all clauses visible
- "Edit" link per section to jump back
- Download preview PDF button

### Step 5 — Send to Tenant
- Summary of key terms shown
- "Send lease offer to [Tenant first name]" button
- Tenant receives notification + email with link to review and sign
- Offer validity: 7 days (adjustable: 3 / 7 / 14 days)

---

## Stage 2 — Tenant Reviews and Signs

**Route:** `/leases/[id]/sign` (tenant view)

### Lease Review Screen
- Full lease PDF displayed inline (scrollable)
- Key terms summary at top: rent / duration / deposit / charges
- "I have read and understood this lease" checkbox (required; auto-scrolls to bottom before enabling)
- "Request a change" button → opens comment field; sends notification to landlord
- "Sign lease" button → triggers e-signature widget (LuxTrust / DocuSign)

### E-Signature Widget
- Identity re-confirmation (one-time password to registered email or TOTP)
- Signature drawn or typed
- Timestamp + certificate shown on completion
- "Decline lease" option → sends notification to landlord, offer cancelled

---

## Stage 3 — Landlord Counter-Signs

**Route:** `/leases/[id]/countersign` (landlord view)

- Tenant signature confirmed ✓ (date + timestamp)
- Full lease shown again for landlord review
- Landlord signs via same e-signature widget
- After landlord signature: lease is active
  - Both parties receive signed PDF by email
  - Insurance guarantee triggered (if zero deposit)
  - Lease appears in both dashboards as Active

---

## Lease Active State
- Status: Active
- Signed copy stored immutably; downloadable by both parties at any time
- Version history preserved if any amendments signed later
