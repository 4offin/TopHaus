# Admin — User Management

**Route:** `/admin/users`
**Access:** Admin role

---

## Search & Filter Bar
- Search: name / email / user ID
- Role filter: All / Tenant / Landlord
- KYC status: All / Verified / Pending / Flagged / Rejected
- Account status: All / Active / Suspended / Deleted
- Registration date range

---

## User Table
Columns: Name / Email / Role / Registered / KYC / Account Status / Active Leases / MRR Contribution / Actions

- Sortable columns
- Pagination (50 per page)
- "Export CSV" button (GDPR-compliant: admin audit-logged)

---

## User Detail Page
**Route:** `/admin/users/[id]`

### Header
- Full name / email / role / user ID
- Account status badge: Active / Suspended / Deleted
- Registered date / Last login
- KYC status + document type
- MFA enabled: Yes / No
- "Impersonate user" button (opens platform as that user; full audit log entry created)

### Tabs: Overview / Activity / Leases / Billing / Audit Log

**Tab: Overview**
- Personal info as submitted (read-only)
- Identity verification detail: document, liveness result, admin who approved, date
- Income verification: status, document submitted, parsed values
- For landlords: properties list with verification status

**Tab: Activity**
- Login history: date / device / IP (city) / outcome
- Key events: applications, lease signings, score updates, messages sent

**Tab: Leases**
- Active and historical leases with links to lease detail
- For tenant: Rental Passport score history (score over time chart)
- For landlord: listing history and tenant pipeline stats

**Tab: Billing**
- All invoices: date / amount / status (paid / failed)
- Failed payment alerts
- Manual fee waiver option (admin only, with reason required)

**Tab: Audit Log**
- Every admin action taken on this user account
- Timestamp / admin name / action / reason

### Admin Actions Panel (right sidebar)
- Suspend account (with reason + duration: temporary / permanent)
- Unsuspend account
- Force MFA reset
- Force re-verification (resets KYC to Pending)
- Delete account (GDPR; irreversible; confirmation required; reason logged)
- Add internal note (visible to admins only)
