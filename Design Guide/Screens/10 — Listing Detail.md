# Listing Detail

**Route:** `/listings/[id]`
**Access:** Authenticated tenant (unauthenticated can view, cannot apply)

---

## Photo Gallery
- Full-width primary photo
- Thumbnail strip below (click to advance)
- Lightbox on click
- Room labels on photos (Living room / Bedroom / Kitchen / Bathroom)

---

## Listing Header
- Full address (commune + street; exact number shown post-application-acceptance)
- Property type + surface area + floor
- Energy class badge (colour-coded A–I)
- Verified Landlord badge (if landlord KYC complete + property verified)
- "Zero Deposit available" badge (if applicable)
- Date listed

---

## Pricing Block
- Monthly rent: **€X,XXX**
- Charges (monthly): €XXX fixed / €XXX provision (reconciled annually)
- **Total monthly cost: €X,XXX**
- Market comparison:
  - "This listing is X% [above / below / at] the median for [X]-bed in [Commune]"
  - Mini chart showing distribution of rents in commune with this listing highlighted
- Move-in cost breakdown:
  - First month: €X,XXX
  - Deposit: **€0** (platform insurance) OR €X,XXX (traditional)
  - Service fee: €XX/month (1.75% of rent)
  - **Total day-one cost: €X,XXX**
- Comparison note if zero deposit: "Traditional move-in for this apartment would be €X,XXX"

---

## Property Details
- Rooms: X bedrooms / X bathrooms / living room / kitchen type
- Surface area: XX m²
- Floor: X of X
- Heating type
- Parking: included / not included / available at extra cost
- Cellar / Storage: yes / no
- Pets: allowed / not allowed
- Furnished: yes / no (if yes: what's included listed)
- Available from: [date]

---

## Description
- Free-text from landlord (max 500 chars)
- Language: shown in original + auto-translated via browser

---

## Documents Section
- Floor plan (downloadable PDF if uploaded)
- Energy performance certificate (downloadable if uploaded)
- Previous état des lieux (anonymised, summary only — not room photos)

---

## Location Section
- Map with pin at commune/street level (not exact)
- Nearby amenities (auto-generated from geocoding): supermarkets / schools / public transport / distance to Luxembourg City centre
- Commune profile link → Market Data page filtered to that commune

---

## Landlord Block
- "Listed by [First Name] [Last initial]." (no full name until both sides consent)
- Verified badge
- Member since [month year]
- Average response time (if available)
- "Message landlord" button (opens in-platform message thread)

---

## Apply Block (sticky, right column on desktop / bottom bar on mobile)
- Rent: €X,XXX/month
- Deposit type: Zero Deposit ✓ / Traditional
- "Apply for this listing" button (primary CTA)
  - If no Rental Passport: "Create your Rental Passport first" (with link)
  - If Passport score below landlord threshold: "Your score may not meet this landlord's requirements" (informational, can still apply)
- "Save listing" (heart icon)
- "Share listing" (copy link)

---

## Application Modal (triggered by Apply button)
- Rental Passport score preview (what the landlord will see)
- Cover message textarea (optional, max 300 chars)
- Consent checkbox: "I consent to sharing my Rental Passport with this landlord"
- Deposit selection (if landlord accepts both): Zero Deposit (€0) / Traditional (€X,XXX)
- "Send application" button
- Post-send: confirmation message + "View my applications" link
