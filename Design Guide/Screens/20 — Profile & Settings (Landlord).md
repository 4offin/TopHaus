# Profile & Settings — Landlord

**Route:** `/profile`
**Access:** Authenticated, landlord role

---

## Tabs: Personal Info / Properties / Security / Notifications / Billing

---

### Tab: Personal Info
- Avatar upload
- First name / Last name
- Email (editable with re-verification)
- Phone number
- Language preference
- "Save changes" button

**Verification Status:**
- Identity: Verified ✓ / Pending
- Document type used (read-only)

---

### Tab: Properties
- List of registered properties:
  - Address / Type / Verification status / Date added
  - Active listings count per property
  - "Edit" / "Remove" (only if no active lease)
- "Add new property" button → property verification mini-flow
  - Address input
  - Document upload (acte de propriété or mandate)
  - Submitted for admin review (48h)

---

### Tab: Security
- Password change
- MFA status and management (identical to tenant)
- Active sessions list with revoke per session
- Login history

---

### Tab: Notifications
Toggle per event type (Email / In-app):
- New application received
- Application status change (e.g., tenant withdrew)
- Lease signed by tenant
- État des lieux completed by tenant
- Tenant message received
- Insurance claim submitted
- Lease expiring (90 / 30 / 7 days)
- Platform announcements

---

### Tab: Billing
- Active leases count + total monthly service fee (1.75% × rent × leases)
- SEPA mandate: account holder / IBAN last 4 / mandate reference
  - "Update SEPA mandate" button
- Invoice history per lease: date / property / amount / download PDF
- "Cancel service" → explained consequence: lease management access ends; active leases migrate to manual management
