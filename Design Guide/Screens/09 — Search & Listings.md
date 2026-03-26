# Search & Listings

**Route:** `/search`
**Access:** Authenticated, tenant role (unauthenticated can browse but cannot apply)

---

## Page Layout
- Filters sidebar (left, collapsible on mobile) + results grid/list (right)
- Map toggle: splits view into filter panel / map (right half) with listing pins

---

## Search Bar (top)
- Location input with autocomplete: commune, street, or landmark
- "Near me" geolocation button

---

## Filters Panel

**Primary filters (always visible):**
- Price range: dual-handle slider (€500–€5,000+); min/max inputs
- Property type: checkboxes — Studio / 1-bed / 2-bed / 3-bed / 4-bed+ / House / Room
- Available from: date picker

**Secondary filters (expandable "More filters"):**
- Furnished / Unfurnished / Either
- Energy class: checkboxes A–I
- Zero Deposit available: toggle (filters to listings where landlord accepts platform insurance)
- Surface area: min m²
- Floor: any / not ground floor / top floor
- Pets allowed: toggle
- Parking included: toggle

**Sort:**
- Dropdown: Newest first / Price (low–high) / Price (high–low) / Best Passport match (relevance based on tenant score vs. landlord preferences)

---

## Results Header
- "[X] listings found in [Location]"
- View toggle: Grid / List / Map
- Active filter chips (each dismissible)

---

## Listing Card (Grid view)
- Photo (primary image, aspect ratio 16:9)
- Badges: "Zero Deposit" tag (if applicable) / "New" (if listed < 48h) / "Verified Landlord"
- Address: commune + street (no full address until application accepted)
- Price: €X,XXX/month
- Market comparison badge: "12% below median" / "At median" / "8% above median" (colour-coded)
- Property specs: Xm² · X bed · Energy class [X]
- Favourite (heart icon)
- "Apply" button (or "View" if not authenticated)

---

## Listing Card (List view)
- Same data in horizontal layout
- Thumbnail left, details right
- Slightly more space for description snippet (50 chars)

---

## Map View
- Pins on commune/street level (exact address not shown until application accepted)
- Pin colour: green = below median / grey = at median / amber = above median
- Click pin → listing card popover with Apply button

---

## Empty State
- "No listings match your filters"
- Suggestions: broaden price range / remove energy class filter
- "Save this search" CTA → notified by email when new listings match
