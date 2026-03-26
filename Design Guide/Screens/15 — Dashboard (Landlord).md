# Dashboard — Landlord

**Route:** `/dashboard`
**Access:** Authenticated, landlord role

---

## Top Navigation (sidebar on desktop, bottom bar on mobile)
- Logo
- Nav items: Dashboard / My Listings / Applications / Leases / Profile
- Notification bell with unread count
- User avatar + name

---

## Dashboard Header
- "Good morning, [First Name]"
- Property verification status alert (if pending): "Your property at [address] is pending verification. Expected: within 48h."

---

## Summary Stats Bar (top row)
- Active listings: X
- Open applications: X (new badge if any unread)
- Active leases: X
- Monthly revenue tracked: €X,XXX (sum of rents across active leases)

---

## Active Leases Block
- Card per active lease:
  - Property address + thumbnail
  - Tenant first name + last initial
  - Monthly rent
  - Lease end date + countdown
  - Payment status: Up to date ✓ / Overdue ⚠ (sourced from tenant payment confirmation, not bank)
  - "View lease" link
- "View all leases" link

---

## Applications Block
- Pending applications requiring action:
  - Listing photo + address
  - Number of new applicants
  - Top applicant: Rental Passport score preview
  - "Review applications" CTA
- Max 3 listings shown; "View all" link

---

## Listings Performance Block
- Table:
  - Address / Views this week / Applications / Days listed / Status (Active / Paused / Draft)
  - "Edit" and "Pause" quick actions per row
- "Create new listing" button

---

## Activity Feed
- Recent events:
  - New application received
  - Tenant signed lease
  - État des lieux completed
  - Message from tenant
  - Insurance guarantee issued
  - Platform fee charged
- "View all" link

---

## Quick Actions Bar
- Create listing
- Review applications
- Start état des lieux
- Download invoices
