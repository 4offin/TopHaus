# Market Data

**Route:** `/market`
**Access:** Public (no login required)

---

## Page Header
- Headline: "Luxembourg Rental Market — Live Data"
- Subtitle: "Based on verified transactions on the platform. Updated monthly."
- Last updated timestamp

---

## Summary Stats Bar
Four headline numbers (large, prominent):
- Median rent (1-bed, Luxembourg City): €X,XXX/month
- Average rent increase YoY: +X.X%
- Most active commune this month: [name]
- Platform listings vs. atHome (if data available): comparative framing

---

## Rent by Commune — Table + Map
Toggle: Table view / Map view

**Table:**

| Commune | Studio | 1-bed | 2-bed | 3-bed | Trend |
| --- | --- | --- | --- | --- | --- |

- Sortable columns
- Trend shown as small sparkline or up/down arrow with % change
- Communes listed: Luxembourg City, Esch-sur-Alzette, Differdange, Strassen, Bertrange, Hesperange, Schifflange, Bettembourg, Dudelange, Petange

**Map:**
- Choropleth map of Luxembourg communes
- Colour intensity = median rent level
- Click commune → popover with commune-level stats

---

## Rent Distribution Chart
- Histogram: rent amounts on X-axis, listing count on Y-axis
- Filter: property type (studio / 1-bed / 2-bed / 3-bed / house)
- Median and mean lines overlaid

---

## Energy Class vs. Rent
- Bar chart: average rent grouped by energy class (A through I)
- Insight callout: "Energy class A commands X% premium over class E"

---

## Historical Trend
- Line chart: median rent over time (last 24 months where data available)
- Filter by commune and property type

---

## Data Methodology Note (collapsed accordion)
- Source: verified rental transactions on the platform (asking prices excluded)
- Anonymisation: no individual transaction identifiable
- Minimum sample size per cell: 10 transactions (cells below threshold shown as "—")

---

## CTA Block (bottom)
- "Want to know if your rent is fair?"
- Button: "Check your listing" → routes to Sign Up (tenant flow)
- "Are you a landlord? See what your property is worth."
- Button: "Price my property" → routes to Sign Up (landlord flow)
