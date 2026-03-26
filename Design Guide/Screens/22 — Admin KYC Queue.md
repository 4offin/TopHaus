# Admin — KYC Queue

**Route:** `/admin/kyc`
**Access:** Admin role

---

## Tabs: Identity Reviews / Property Verifications

---

### Tab: Identity Reviews

**Filter bar:**
- Status: All / Pending / Flagged / Approved / Rejected
- Role: All / Tenant / Landlord
- Date range picker
- Sort: Oldest first (default) / Newest first

**Review Card (per pending verification):**
- User: name / email / role / registered date
- Document type submitted: Passport / ID / Residence Permit
- Country of issue
- Liveness check result: Passed (auto) / Needs review / Failed
- Submitted: X hours ago
- Auto-check results (from Onfido/Veriff): document authenticity / face match score / expiry
- "Review" button → opens Review Detail

**Review Detail (full-screen modal):**
- Document images: front / back (high-res, zoomable)
- Liveness selfie
- Extracted data: name / DOB / document number / expiry / nationality
- Match confidence: X%
- Flags raised by AI (if any): e.g., "Document appears altered" / "Face match confidence low (62%)"
- Admin decision buttons:
  - ✓ Approve — user notified, KYC status set to Verified
  - ⚠ Request re-upload — user notified with reason (dropdown: photo quality / document expired / face mismatch)
  - ✗ Reject — user notified; account flagged; reason required (dropdown + notes field)
- Admin note field (internal, not shown to user)
- Audit log: previous reviews of this user (if any)

---

### Tab: Property Verifications

**Review Card:**
- Landlord name / email
- Property address
- Document submitted: type / upload date
- "Review" button → opens Property Review Detail

**Property Review Detail:**
- Document viewer (PDF / image)
- Extracted info: owner name / property address / document type
- Cross-check: does owner name match landlord account name? ✓ / ⚠ mismatch flagged
- Admin decision:
  - ✓ Approve — listing(s) for this property can go live
  - ⚠ Request additional documents — with reason
  - ✗ Reject — with reason
- Admin note field
