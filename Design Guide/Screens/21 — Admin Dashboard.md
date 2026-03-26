# Admin Dashboard

**Route:** `/admin`
**Access:** Admin role only (IP allowlist + FIDO2 hardware key required)

---

## Top Navigation
- Logo + "Admin" label
- Nav items: Dashboard / Users / KYC Queue / Passports / Insurance / Disputes / Analytics / Content
- Admin name + role badge
- "View as tenant" / "View as landlord" — impersonation mode (audit-logged)

---

## Platform Health Strip (top row — always visible)
- Active tenants: X (Δ vs. last week)
- Active landlords: X (Δ)
- Active leases: X (Δ)
- MRR: €X,XXX (Δ)
- Open KYC reviews: X ⚠ (red if > 20)
- Open disputes: X ⚠ (red if > 5)

---

## KYC Queue Summary Card
- Pending identity reviews: X
- Pending property verifications: X
- Oldest pending item: X hours ago
- "Go to KYC Queue" button (CTA if queue non-empty)

---

## Recent Registrations
- Table: name / role / registered / KYC status / action
- Last 10 registrations
- "View all users" link

---

## Insurance & Claims Block
- Active guarantees: X
- Claims submitted this month: X
- Claims settled this month: X
- Open claims: X → "View claims" link

---

## Disputes Block
- Open disputes: X
- Average resolution time: X days
- Escalated (unresolved > 14 days): X (red if > 0)

---

## Platform Revenue Snapshot
- MRR: €X,XXX
- Tenant-side fees: €X,XXX
- Landlord-side fees: €X,XXX
- Insurance commissions: €X,XXX
- "Full analytics" link

---

## System Status
- API health: OK / Degraded / Down (each service: Auth / Open Banking / E-signature / Insurance / Email)
- Last deployment: [date + version]
- Uptime this month: X.XX%
