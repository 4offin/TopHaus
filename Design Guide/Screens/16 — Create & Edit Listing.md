# Create & Edit Listing

**Route:** `/listings/new` / `/listings/[id]/edit`
**Access:** Authenticated, landlord role (property verified)

---

## Layout
Multi-step form. Progress indicator at top. Auto-save after each step.

---

## Step 1 — Property
- Property selector: dropdown of landlord's verified properties (pre-filled from onboarding)
- If new property: "Add new property" → triggers property verification mini-flow
- Property type (read-only from verification): Apartment / House / Studio / Room
- Floor: numeric input
- Total floors in building: numeric input
- Surface area: m² input

---

## Step 2 — Details
- Number of bedrooms / bathrooms
- Furnished toggle: Yes / No
  - If yes: checklist of included items (bed / wardrobe / sofa / dining table / washing machine / fridge / oven / dishwasher / TV)
- Heating type: dropdown (gas central / electric / heat pump / district heating)
- Parking: None / Included / Available at extra cost (€XX/month)
- Cellar / storage: toggle
- Balcony / terrace: toggle
- Pets: Allowed / Not allowed / Case by case
- Subletting: Allowed / Not allowed
- Energy class: dropdown A–I (required; platform flags if missing, as it's legally required in LU)

---

## Step 3 — Pricing
- Monthly rent: €input
  - Live AI market comparison shown as landlord types:
    - "This rent is X% [above / at / below] the median for [X]-bed in [Commune]"
    - Mini chart with landlord's price highlighted against distribution
- Charges type: Fixed lump sum (€/month) / Provision with annual reconciliation
- Charges amount: €input
- Deposit preference:
  - Zero Deposit (platform insurance guarantee) — recommended
  - Traditional cash deposit (2 months, held by tenant's bank)
  - Both accepted (tenant's choice)
- Available from: date picker

---

## Step 4 — Description
- Free-text description: max 500 characters, counter shown
- Language: written in selected language; note that platform displays in tenant's language preference
- Prohibited content flagged by AI: contact details / external links / discriminatory language

---

## Step 5 — Photos
- Upload zone: drag-and-drop or file picker
- Min 5 photos required to publish; max 30
- Accepted formats: JPG, PNG; max 5MB per photo
- Uploaded photos displayed as draggable grid (reorder for gallery sequence)
- "Set as cover photo" option on each
- Room label per photo (optional dropdown): Living room / Bedroom / Kitchen / Bathroom / Exterior / Other
- Optional: floor plan upload (PDF or image)
- Optional: energy certificate upload (PDF)

---

## Step 6 — Review & Publish
- Full listing preview (as tenant would see it)
- Market comparison summary shown again
- Total move-in cost block (calculated with chosen deposit type)
- Checklist of required items (green ticks / red flags):
  - Identity verified ✓
  - Property verified ✓ (or ⚠ pending)
  - Minimum 5 photos ✓
  - Energy class set ✓
  - Rent amount set ✓
- Two action buttons:
  - "Save as draft" (no publish)
  - "Publish listing" → goes live immediately if property verified; queued if verification pending

---

## Edit Mode
- Same steps, pre-filled with current data
- "Pause listing" toggle (hides from search without deleting)
- "Delete listing" (only if no active applications; confirmation modal)
- Price change: if listing has active applications, tenants are notified of price change
