# Active Lease — Tenant

**Route:** `/lease/[id]`
**Access:** Authenticated, tenant role (parties to the lease only)

---

## Page Header
- Property address (full, now that lease is active)
- Lease status badge: Active / Ending Soon / Ended
- Landlord name + contact button

---

## Tabs: Overview / Documents / État des Lieux / Messages / Payments

---

### Tab: Overview

**Lease Summary Card**
- Monthly rent: €X,XXX
- Charges: €XXX/month
- Lease start date / end date
- Notice period: X months
- Key clauses summary: pets / subletting / renovation rights (read-only)
- "Download lease PDF" button

**Deposit / Insurance Block**
- Zero Deposit: Insurance guarantee active ✓ / Traditional deposit: €X,XXX lodged
- Insurance provider (if zero deposit): logo + policy number + coverage amount
- Claim history: none / X claims (link to detail)

**Upcoming Actions**
- Lease renewal reminder (if within 90 days of end): "Your lease ends in X days. Contact your landlord to discuss renewal."
- État des lieux scheduled: date + "Complete now" CTA

---

### Tab: Documents
- Signed lease PDF: view / download
- Energy performance certificate
- Entry état des lieux PDF: view / download
- Exit état des lieux PDF: view / download (when available)
- Any amendments: listed chronologically with date and e-signature status

---

### Tab: État des Lieux
(See dedicated screen 13 — État des Lieux for full detail)
- Entry and exit états des lieux shown as status cards
- Status: Not started / In progress / Pending signature / Signed
- "Start exit état des lieux" button (shown when lease end is within 60 days or on landlord request)

---

### Tab: Messages
- In-platform message thread with landlord
- Chronological chat view
- Message input + send button
- File attachment (photos, documents) — max 10MB per file
- Messages are part of the lease record (cannot be deleted)

---

### Tab: Payments
- Platform service fee history: date / amount / invoice download per row
- Payment method on file: card last 4 digits + expiry
- "Update payment method" link
- Upcoming charge: next billing date + amount
- Pause / cancellation only available after lease end
