# Admin — Disputes & Insurance

**Route:** `/admin/disputes` / `/admin/insurance`
**Access:** Admin role

---

## Tab: Disputes

### Dispute List
- Filter: Status (Open / Under Review / Resolved / Escalated) / Type (État des Lieux / Deposit / Lease clause / Other) / Date range
- Sort: Oldest first / Newest first / Escalation risk (unresolved > 14 days flagged)

**Dispute Card:**
- Dispute ID
- Type + short description
- Tenant name + Landlord name
- Lease / property address
- Opened: date
- Last activity: date
- Status badge
- "Review" button

### Dispute Detail Page
**Route:** `/admin/disputes/[id]`

**Header:**
- Dispute ID / Type / Status
- Tenant + Landlord: names, links to user profiles
- Lease link
- Opened date / SLA: resolve within 14 days (countdown shown)

**Dispute Content:**
- Original claim (text submitted by initiating party)
- Responding party's reply (if submitted)
- Attached evidence: photos, documents (viewable inline)

**État des Lieux Comparison (if applicable):**
- Side-by-side entry vs. exit photos for disputed items
- Admin can mark each disputed item: Tenant's favour / Landlord's favour / Split

**Communication Log:**
- All messages between tenant and landlord (read-only to admin)
- Admin can send message to either party (logged as admin communication)

**Resolution Actions:**
- "Mark resolved" → select outcome:
  - Fully in tenant's favour
  - Fully in landlord's favour
  - Partial resolution (with notes)
  - Escalated to insurance partner / external mediator
- Resolution notes field (shown to both parties)
- Outcome triggers: insurance claim update / deposit adjustment notification

---

## Tab: Insurance & Claims

### Active Guarantees List
- Filter: Status (Active / Expiring within 30 days / Expired) / Property / Tenant
- Table: Tenant / Property / Coverage amount / Start date / End date / Partner / Claims

### Claim Detail
**Route:** `/admin/insurance/claims/[id]`

**Header:**
- Claim ID / Status (Submitted / Under review / Settled / Rejected)
- Tenant + Landlord
- Lease reference
- Insurance partner + policy number
- Coverage amount: €X,XXX
- Claimed amount: €X,XXX

**Claim Details:**
- Reason for claim (landlord-submitted): free text + evidence photos
- Tenant response (if submitted): counter-argument + evidence
- État des Lieux comparison: entry vs. exit for claimed items

**Insurance Partner Communication:**
- Status updates from partner: timeline view
- "Contact partner" button → opens communication thread
- Partner decision: Approved (€X payout) / Partially approved / Rejected + reason

**Admin Actions:**
- Flag for internal review
- Escalate to senior admin
- Add internal note
- Close claim (with outcome)
