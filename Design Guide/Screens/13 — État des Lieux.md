# État des Lieux

**Route:** `/lease/[id]/edl/[edl-id]`
**Access:** Authenticated — both tenant and landlord (role-specific views on same screen)
**Types:** Entry (at lease start) / Exit (at lease end)

---

## Page Header
- Title: "État des Lieux — [Entry / Exit]"
- Property address
- Status: Not Started / In Progress / Pending Tenant Signature / Pending Landlord Signature / Completed
- Created by: [Landlord name] on [date]
- Assigned to tenant: [date]

---

## Progress Bar
- Rooms completed: X of Y
- Both-party signature status

---

## Room List (sidebar on desktop, accordion on mobile)
- Rooms listed: Entrance / Living Room / Kitchen / Bedroom 1 / Bedroom 2 / Bathroom / WC / Storage / Balcony / etc.
- Each room: status indicator (Not started / In progress / Done ✓)
- Click room → opens room detail

---

## Room Detail

**Room header:**
- Room name
- Landlord-added notes (read-only if tenant view, editable if landlord view)

**Items checklist:**
Each item (walls / floor / ceiling / windows / doors / fixtures) has:
- Condition dropdown: Excellent / Good / Fair / Damaged / Missing
- Notes field (free text)
- Photo upload: drag-and-drop or camera (mobile)
  - Photos shown as thumbnails; each has a timestamp (auto-set on upload) and optional caption
  - Up to 10 photos per item
- Counter-note / counter-photo (tenant view): "Add your note" / "Add your photo" — shown if landlord already filled the item

**Navigation:** Previous room / Next room / Save and continue

---

## Comparison View (Exit only)
- Split-screen: Entry photo (left) / Exit photo (right) per item
- Changes highlighted: items where condition worsened shown in amber
- Dispute button per item: "I disagree with this assessment"
  - Opens dispute comment field
  - Flagged items sent to admin review if unresolved

---

## Summary Page (after all rooms completed)
- All rooms and items listed with final condition
- Disputed items shown separately with status
- "Download preview PDF" button
- E-signature section:
  - Landlord signature status
  - Tenant signature status
  - Both sign via LuxTrust / DocuSign widget
  - Each party signs independently (async, within 7-day window)
- After both signatures: PDF locked, stored as lease record, both parties receive copy by email

---

## Landlord-Specific View (same route, different context)
- Landlord can create rooms, add items, set initial conditions
- Can invite tenant to co-complete (sends notification + link)
- Can mark items as "Pre-existing damage" to protect landlord from responsibility
- After tenant completes: landlord reviews and counter-signs
