# Rental Passport

**Route:** `/passport`
**Access:** Authenticated, tenant role

---

## Page Header
- Title: "Your Rental Passport"
- Subtitle: "A verified record of your rental history — portable across the EU."
- Last updated timestamp
- "Share my Passport" button → generates shareable link or PDF export

---

## Score Card (hero block)
- Large numerical score (300–850)
- Visual gauge or ring chart
- Confidence level: Low / Medium / High (tooltip explains: "Higher confidence after 24+ months of data")
- Score tier label: Excellent / Good / Fair / Building
- Score breakdown (expandable):
  - Payment consistency: X/100
  - Tenancy duration: X/100
  - Payment-to-income ratio: X/100
  - Deposit claim history: X/100
  - Employment stability: X/100

---

## Tabs

### Tab 1: Bank-Verified History
- Connected banks list: bank logo / name / country / account (last 4 digits) / connection status
  - "Connect another bank" button → Bank Connection flow
  - "Disconnect" action per bank (with warning: affects score)
- Verified rent payments table:
  - Month / Amount / Recipient (anonymised to "Landlord, [City]") / Status (On time / Late / Missed)
  - Consecutive streak highlight: "36 months uninterrupted"
- Data source note: "Retrieved via PSD2 Open Banking. Your bank credentials are never stored."

### Tab 2: Document-Verified History
- Uploaded documents list:
  - Document type / Country / Period covered / Verification status (Verified ✓ / Pending / Rejected)
  - Upload date
- "Upload document" button → file picker with country selector and document type dropdown
- Supported document types shown per country (expandable reference)

### Tab 3: History Timeline
- Visual timeline of all verified rental periods
  - Each block: address (anonymised to city/commune level), duration, monthly rent band, source (bank / document)
  - Gaps highlighted in a different colour with tooltip
- Countries covered shown as flag icons

---

## Shareable Passport Card
- Preview of what a landlord sees when accessing via shared link
- Contains: score, confidence, total verified months, countries of history, last updated
- Does NOT show: raw bank data, exact amounts, landlord names
- Share link: copy-to-clipboard button + expiry setting (7 days / 30 days / permanent)
- PDF export: generates clean one-page PDF

---

## Data & Privacy
- "What data is stored?" expandable section
- "Revoke bank access" — list of connected banks with revoke button per bank
- "Delete my Passport data" — links to GDPR Data Centre
