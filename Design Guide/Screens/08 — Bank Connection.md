# Bank Connection (PSD2 Flow)

**Route:** `/passport/connect-bank`
**Access:** Authenticated, tenant role
**Trigger:** From Rental Passport screen or Tenant Dashboard prompt

---

## Step 1 — Introduction
- Headline: "Connect your bank to verify your rental history"
- Three benefit bullets:
  - "We read your transactions — we never store your credentials"
  - "Works with any EU bank — France, Portugal, Germany, Belgium, Luxembourg"
  - "Takes about 2 minutes"
- "How does this work?" expandable:
  - Explanation of PSD2 Open Banking in plain language
  - "Your bank is required by EU law to share your data with authorised services — with your permission"
  - Link to CSSF / AISP registration details
- Consent checkbox: "I authorise [Platform] to access my transaction history via Open Banking to identify and verify my rent payments. I can revoke this at any time."
- "Continue" button (disabled until consent checked)

---

## Step 2 — Bank Search
- Search field: "Search for your bank"
- Country filter: LU / FR / DE / BE / PT / Other EU
- Bank tiles (logo + name), most common shown first:
  - LU: BGL BNP Paribas, ING Luxembourg, Spuerkeess, Raiffeisen, Banque de Luxembourg
  - FR: BNP Paribas, Société Générale, Crédit Agricole, La Banque Postale, Boursorama
  - DE: Deutsche Bank, Commerzbank, Sparkasse, N26, DKB
  - BE: BNP Paribas Fortis, ING Belgium, KBC, Belfius
  - PT: Caixa Geral, Millennium BCP, Banco BPI, Novo Banco, Santander PT
- "My bank isn't listed" → fallback to document upload (Layer 2)

---

## Step 3 — Bank OAuth Redirect
- User clicks bank → redirect to bank's own authentication page (Tink/Plaid handles routing)
- Loading screen shown while redirect in progress: "You're being securely redirected to [Bank Name]"
- After bank auth: redirect back to platform with success or error token

---

## Step 4 — Transaction Review
- Headline: "We found [X] possible rent payments. Please confirm."
- Transaction list with pre-highlighted candidates:
  - Date / Amount / Recipient name / Frequency match indicator
  - Toggle per row: "This is rent ✓" / "This is not rent ✗"
  - Rows the system is confident about are pre-checked; low-confidence rows shown unchecked with note
- "Add a payment manually" option for any missed transactions (with explanation prompt)
- Period shown: last 36 months (or available history if less)
- "Confirm selection" button

---

## Step 5 — Processing
- Progress animation: "Generating your Rental Passport score..."
- Usually < 10 seconds
- Edge case: if processing takes longer, "We'll notify you by email when it's ready"

---

## Step 6 — Success
- Score displayed (first view)
- "View your Rental Passport" button
- Option: "Connect another bank account" (e.g., for history in a second country)
