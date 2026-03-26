# My Applications — Tenant

**Route:** `/applications`
**Access:** Authenticated, tenant role

---

## Page Header
- Title: "My Applications"
- Filter tabs: All / Pending / Shortlisted / Rejected / Withdrawn

---

## Application Card (per application)
- Listing thumbnail + address + commune
- Monthly rent
- Application date
- Status badge:
  - **Pending** — "Awaiting landlord response" (grey)
  - **Shortlisted** — "Landlord has shortlisted you" (blue)
  - **Accepted** — "You've been accepted" (green) → proceed to lease
  - **Rejected** — "Not selected" (neutral grey, no reason given)
  - **Withdrawn** — "You withdrew this application"
- "View listing" link
- "Message landlord" button (active for Pending and Shortlisted)
- "Withdraw" button (active for Pending and Shortlisted)
- If Accepted: "View lease offer" CTA (primary, highlighted)

---

## Accepted Application — Lease Offer Banner
- Shown prominently above the application list when a lease offer is pending
- Property address + landlord name
- "Review and sign your lease" button → Lease Constructor (tenant signing view)
- Expiry countdown: "Offer expires in X days"

---

## Empty State
- "You haven't applied to any listings yet"
- "Browse listings" CTA
