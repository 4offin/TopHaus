# Admin — Content & Compliance

**Route:** `/admin/content`
**Access:** Admin role

---

## Tabs: Lease Templates / GDPR Requests / Regulatory Exports / System Config

---

### Tab: Lease Templates

**Template List:**
- Template name / Version / Effective date / Status (Active / Archived) / Leases using this version
- "Active" badge on current version
- "Upload new version" button

**Upload New Version:**
- Upload PDF or DOCX of reviewed template
- Effective date (future-dated possible; replaces current on that date)
- Changelog notes field: "What changed in this version?" (displayed in admin log)
- Reviewed by: lawyer name + firm + review date (entered manually)
- "Publish" button (confirmation modal: "This will become the active template for all new leases from [date]")
- Previous versions archived, remain readable for leases signed under that version

**Template Detail:**
- Version history list
- Leases signed under each version: count + link to list

---

### Tab: GDPR Requests

**Request Queue:**
- Filter: Type (Data Export / Deletion) / Status (Pending / In Progress / Completed / Rejected)
- Sort: Oldest first (default; SLA is 30 days from submission)

**Request Card:**
- User name + email + role
- Request type
- Submitted date
- SLA deadline (colour: green if > 14 days remaining / amber if < 7 days / red if overdue)
- "Process" button

**Data Export Processing:**
- Auto-generate button: triggers system to compile all user data as JSON + PDF
- Preview of data package contents
- Delivery method: sent to user's verified email address
- Mark as completed (audit log entry)

**Deletion Processing:**
- Summary of what will be deleted vs. retained:
  - Deleted: PII (name, email, ID details, bank tokens, income data)
  - Retained (anonymised): statistical rental data, lease records (required by LU law, 5 years)
  - Retained (identifiable): records tied to active legal disputes
- "Execute deletion" button (irreversible; second confirmation + admin password required)
- Audit trail: admin name / timestamp / scope of deletion

---

### Tab: Regulatory Exports

**Market Data Export (for STATEC / Housing Observatory):**
- Date range selector
- Data included: commune / property type / energy class / rent range / transaction month
- Anonymisation confirmation: "No individual records included; minimum 10 transactions per cell"
- "Generate export" → CSV download

**Insurance Regulatory Report (for CAA):**
- Period: quarterly / annual
- Contents: active policies count / premiums distributed / claims count / claims value / outcomes
- "Generate report" → PDF download

**CSSF / AISP Activity Report:**
- PSD2 data access log summary: bank connections initiated / consents active / consents revoked
- "Generate report" → PDF download

---

### Tab: System Config

**Feature Flags:**
- Table: feature name / status (On / Off) / enabled for (All / % rollout / specific user IDs)
- Toggle per feature with confirmation

**Email Templates:**
- List of transactional email templates: name / last edited / language versions
- "Edit" per template (rich text editor with variable placeholders)
- Preview per language

**Maintenance Mode:**
- Toggle: Enable maintenance page (shows static "Platform temporarily unavailable" to all users)
- Admin access unaffected
- Scheduled maintenance: set start/end time → automatic activation/deactivation
