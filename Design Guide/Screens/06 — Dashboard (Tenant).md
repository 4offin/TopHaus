# Dashboard — Tenant

**Route:** `/dashboard`
**Access:** Authenticated, tenant role

---

## Top Navigation (sidebar on desktop, bottom bar on mobile)
- Logo
- Nav items: Dashboard / Search / Rental Passport / My Lease / Billing / Profile
- Notification bell with unread count
- User avatar + name (top right / bottom right)

---

## Dashboard Header
- "Good morning, [First Name]"
- Date

---

## Active Lease Card (if lease exists)
- Property address + thumbnail photo
- Landlord name
- Monthly rent: €X,XXX
- Lease end date + countdown ("expires in X months")
- Next payment due: date + amount
- Quick actions: View Lease / Contact Landlord / Report Issue

---

## Rental Passport Widget
- Score badge (large number, colour-coded by range)
- Confidence level: Low / Medium / High
- Last updated date
- Verified months of rental history (e.g., "48 months verified")
- Status: Bank connected ✓ / Documents uploaded ✓ / Score generated ✓
- CTA: "View full Passport" → Rental Passport screen
- If bank not connected: prominent prompt "Connect your bank to generate your score"

---

## Zero Deposit Status (if active lease uses insurance guarantee)
- Insurance provider logo
- Coverage amount: €X,XXX (2 months' rent)
- Policy number
- Coverage status: Active ✓
- "View policy details" link

---

## Activity Feed
- Chronological list of recent events:
  - Payment confirmed
  - Landlord sent a message
  - Passport score updated
  - Application accepted / rejected
  - Lease document signed
  - État des lieux pending action
- Each item: icon + text + timestamp + link to relevant screen
- "View all" link

---

## Quick Actions Bar
- Search listings
- Share my Rental Passport
- Upload new documents
- Download invoices
