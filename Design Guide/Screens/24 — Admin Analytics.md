# Admin — Analytics

**Route:** `/admin/analytics`
**Access:** Admin role

---

## Date Range Selector (global, applies to all charts)
- Presets: Last 7 days / Last 30 days / Last 90 days / Last 12 months / Custom
- Comparison toggle: vs. previous period (shows Δ on all metrics)

---

## Tabs: Growth / Revenue / Product / Market Data

---

### Tab: Growth

**Registrations**
- Line chart: new tenant registrations + new landlord registrations over time
- Funnel: Registered → KYC completed → First lease signed
- Conversion rates at each step (%)

**Active Users**
- MAU / WAU (monthly/weekly active users) — line chart
- Churn rate: % of tenants with active lease who cancelled in period

**Geographic Distribution**
- Table + map: users by commune
- Top source nationalities (for tenants)

---

### Tab: Revenue

**MRR Overview**
- MRR: €X,XXX — line chart over time
- MRR breakdown: tenant fees / landlord fees / insurance commissions / credit scoring (B2B)
- ARR projection

**Revenue by Stream**
- Stacked bar chart: service fees / insurance commissions / credit scoring fees / government subsidies

**Unit Economics**
- Average revenue per tenant-landlord pair (monthly)
- LTV estimate (based on average tenancy duration to date)
- Estimated CAC (based on marketing spend if tracked)
- LTV:CAC ratio

**Failed Payments**
- Count and value of failed charges this period
- Retry success rate

---

### Tab: Product

**Rental Passport Adoption**
- % of tenants with bank connected
- % of tenants with score generated
- Score distribution histogram (300–850)
- Average confidence level
- Average verified rental history: X months

**Zero Deposit Adoption**
- % of active leases using insurance guarantee vs. traditional deposit
- Insurance guarantee value outstanding: €X,XXX

**Lease Constructor Usage**
- Leases created / leases signed / average time from creation to dual signature
- Most commonly added optional clauses

**État des Lieux**
- Completed entry / exit états des lieux: count
- Disputed items per exit état des lieux: average
- Disputes resolved without admin escalation: %

**Listings**
- Active listings count over time
- Average days to first application
- Average days to lease signed from listing published
- Views-to-application conversion rate

---

### Tab: Market Data

**Rental Market Overview**
- Median rent by commune — table + chart (same as public Market Data page but with additional detail)
- Average rent trend: last 24 months
- Energy class distribution of listed properties
- Transaction prices vs. asking prices (where data available)

**Export**
- "Export anonymised market data (CSV)" — for STATEC / Housing Observatory reporting
- Fields: commune / property type / energy class / rent range / month; no individual records
