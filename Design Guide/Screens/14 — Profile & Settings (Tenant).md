# Profile & Settings — Tenant

**Route:** `/profile`
**Access:** Authenticated, tenant role

---

## Tabs: Personal Info / Security / Notifications / Data & Privacy / Billing

---

### Tab: Personal Info
- Avatar upload (optional)
- First name / Last name (editable)
- Email address (editable; re-verification required on change)
- Phone number (optional; used for notifications)
- Nationality
- Current country of residence
- Language preference: EN / FR / DE / PT
- "Save changes" button

**Verification Status block (read-only):**
- Identity verification: Verified ✓ / Pending / Failed
- Income verification: Verified ✓ / Pending / Not uploaded
- Document type used: [Passport / ID / Residence Permit] — last 4 digits of document number

---

### Tab: Security
- Current password → new password flow
- MFA status: Enabled ✓
  - "View backup codes" (requires password re-entry)
  - "Reset MFA device" (requires current TOTP code + password)
- Active sessions list:
  - Device / browser / location (city level) / last active
  - "Revoke" button per session
  - "Revoke all other sessions" button
- Login history: last 10 logins with timestamp, device, IP (city level), outcome

---

### Tab: Notifications
Toggle per event type (Email / In-app):
- Application status update
- New message from landlord
- Lease document requires signature
- État des lieux action required
- Rental Passport score updated
- Service fee charged
- Lease expiring (60 / 30 / 7 days)
- Platform announcements

---

### Tab: Data & Privacy
- "Download my data" — generates JSON/PDF export of all stored personal data (delivered by email within 24h)
- "Delete my account" — confirmation modal; explains what is deleted vs. retained (anonymised records); irreversible
- Open Banking consents:
  - List of connected banks with consent date and scope
  - "Revoke access" per bank
- Third-party data sharing:
  - Credit score shared with banks: Off (default) / On (opt-in)
  - Toggle with explanation: "Banks may request your rental credit score when you apply for a mortgage. You can opt in or out at any time."
- Privacy Policy / Terms of Service links

---

### Tab: Billing
- Current plan: Active (€XX/month — 1.75% of €X,XXX rent)
- Next billing date + amount
- Payment method: card type + last 4 digits + expiry
  - "Update card" button
- Invoice history: date / amount / download PDF per row
- Cancellation: "Cancel subscription" → modal explains consequence (Rental Passport continues, lease management access ends)
- Subsidy status: if government-subsidised, shows "Aide au cautionnement locatif applied — your share is covered"
