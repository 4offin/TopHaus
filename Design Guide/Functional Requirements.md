# Functional Requirements

Three distinct user roles access the platform: **Tenant**, **Landlord**, and **Admin**. Each has a dedicated experience. The platform is not a listings portal — it is a rental operating system. Features are built around transactions, identity, and trust — not advertising.

---

## 1. Authentication & Onboarding

### All Users
- Email/password registration with email verification
- OAuth login via Google (convenience; not primary)
- Role selection at sign-up: Tenant or Landlord
- Multi-factor authentication (MFA) — mandatory for all roles
- Session management: JWT with refresh tokens, automatic logout after inactivity

### Tenant Onboarding
- Identity verification: passport or national ID upload + liveness check (via Onfido or equivalent)
- Proof of income: payslip upload (last 3 months) or employer letter; AI-parsed, human-reviewed if flagged
- Employment verification: employer name, contract type (CDI/CDD/freelance), start date
- Nationality and residence country captured (used for PSD2 bank routing)
- Language preference selection: EN / FR / DE / PT
- Onboarding completion unlocks: bank connection flow, Rental Passport, listing access

### Landlord Onboarding
- Identity verification: same as tenant
- Property ownership verification: upload of acte de propriété or bail emphytéotique; reviewed by admin within 48h
- IBAN verification for direct debit (1.75% service fee)
- Onboarding completion unlocks: listing creation, Lease Constructor, tenant pipeline

---

## 2. Tenant Features

### 2.1 Rental Passport

The Rental Passport is the platform's core tenant product. It is a verified, portable record of rental payment history.

**Bank connection (PSD2 Open Banking)**
- Integration via Tink or Plaid EU; covers all major banks in LU, FR, DE, BE, PT
- Tenant authenticates with their bank (OAuth redirect); platform receives read-only transaction history
- Platform identifies rent payments by fingerprint: recurring amount, same IBAN recipient, predictable cadence
- Tenant confirms which transactions are rent payments (confirmation UI with pre-highlighted candidates)
- System extracts: consecutive months paid, payment delays (>3 days), gaps, rent-to-income ratio
- Multiple bank accounts supported (e.g., tenant has accounts in two countries)

**Document upload (Layer 2 verification)**
- Tenant uploads country-specific rental documents:
  - France: quittances de loyer, DossierFacile PDF
  - Germany: Mietschuldenfreiheitsbescheinigung, SCHUFA BonitätsCheck
  - Portugal: recibos de renda (from AT portal)
  - Luxembourg: lease + bank statement matching
- AI parsing extracts: landlord name, address, monthly amount, payment dates
- Human review triggered if confidence score < 85%

**Credit Score**
- Numerical score on a 300–850 scale
- Score components displayed transparently: payment consistency, tenancy duration, income ratio, deposit claim history
- Confidence level shown (higher after 24+ months of data)
- Score updated monthly

**Rental Passport card**
- Shareable with prospective landlords via unique link or PDF export
- Shows: verified months of rental history, score, source countries, last updated
- Landlord view is read-only; no raw bank data exposed

### 2.2 Zero Deposit Application

- Tenant selects "Zero Deposit" when applying for a listing
- Platform checks eligibility: score threshold, income ratio, no active insurance claims
- If eligible: insurance guarantee issued by partner (Foyer / AXA / Baloise) replacing cash deposit
- Tenant sees: what they save (€X freed up), monthly premium included in service fee
- Landlord receives: digital confirmation of insurance coverage, equivalent to 2-month deposit
- If ineligible: fallback to traditional deposit with explanation

### 2.3 Listing Search & Application

- Search with filters: city/commune, price range, rooms, furnished/unfurnished, energy class
- Each listing shows:
  - Rent amount + AI market comparison ("X% above/below neighborhood median")
  - Energy class rating and estimated utility cost
  - Total move-in cost: first month + deposit status (zero or cash) + service fee
  - Landlord verified badge
- Listing detail: photos, floor plan, état des lieux from previous tenancy (anonymized)
- Apply button: sends Rental Passport (with tenant consent) to landlord; tenant writes cover message

### 2.4 Lease Management

- Active lease dashboard: property address, rent amount, lease end date, next payment
- Digital état des lieux: tenant confirms room-by-room condition with photo upload; timestamped; e-signed
- E-signature of lease via LuxTrust or DocuSign (eIDAS-compliant)
- Maintenance request log (documented record, not a repair service)
- Lease termination flow: notice period calculator, digital notice delivery

### 2.5 Subscription & Billing

- Monthly service fee: 1.75% of monthly rent, charged via card
- Invoice history and download (GDPR-compliant)
- Fee waiver flow for government-subsidized tenants (Aide au cautionnement locatif eligibility check at sign-up)
- 14-day withdrawal right on subscription start (EU consumer protection)
- Cancellation: one-click, effective end of billing period

### 2.6 Tenant Dashboard

- Summary: active lease, Rental Passport status, next payment, score trend
- Notifications: payment confirmations, lease milestones, score updates, landlord messages
- GDPR data centre: view all stored data, download export, submit deletion request

---

## 3. Landlord Features

### 3.1 Listing Creation

- Step-by-step listing builder:
  - Property address (auto-geocoded)
  - Type: apartment / house / studio / room
  - Surface area, number of rooms, floor
  - Energy class (A–I)
  - Furnished or unfurnished
  - Monthly rent (field shows live AI market comparison as landlord types)
  - Charges: fixed lump sum or provision with annual reconciliation
  - Available from date
  - Photos: drag-and-drop upload, ordering, caption
  - Additional documents: floor plan, energy certificate
- Listing preview before publishing
- Landlord sets deposit preference: zero-deposit (platform insurance) or traditional

### 3.2 Tenant Pipeline

- Incoming applications list per listing
- Each applicant shown with: Rental Passport score, verified income band, tenancy duration history, nationality
- Landlord can request full Rental Passport access (tenant receives notification and confirms)
- Shortlist, reject, or invite to visit (integrated messaging)
- No raw financial data shown without tenant consent

### 3.3 Lease Constructor

- Guided, web-based lease builder producing a legally compliant Luxembourg bail
- Steps:
  1. Property details (auto-filled from listing)
  2. Tenant selection (from applicant pipeline)
  3. Lease terms: duration (fixed 1–3 years / indefinite), rent, charges, deposit method, pets, subletting, renovation rights
  4. Clause library: landlord selects from pre-approved optional clauses; custom free-text flagged by AI for illegal content
  5. Preview: full lease rendered as PDF before signing
  6. E-signature: both parties sign via LuxTrust/DocuSign; timestamped; stored immutably
- Templates reviewed and versioned by Luxembourg-registered avocat
- Annual update on legislative changes

### 3.4 Digital État des Lieux

- Created at lease start and end
- Room-by-room structure: landlord adds rooms, uploads photos per room, adds notes
- Tenant invited to co-complete: confirms or disputes each item, uploads counter-photos
- Timestamped and geotagged on submission
- Both parties e-sign; stored as legal record linked to lease
- At lease end: comparison view between entry and exit états des lieux

### 3.5 Landlord Dashboard

- Active leases: rent receipt status, next renewal date, tenant contact
- Listing performance: views, applications, conversion rate
- Insurance status per property: coverage active / claim history
- Revenue summary: total rent received (tracked via platform), service fee deducted
- Notifications: new applicants, lease signing events, maintenance requests, État des lieux actions

### 3.6 Subscription & Billing

- Monthly service fee: 1.75% of monthly rent per active lease, charged via SEPA direct debit
- Per-listing fee: none (no atHome-style subscription)
- Invoice history

---

## 4. Admin Features

### 4.1 User Management

- Full user list with search/filter by role, status, registration date, nationality
- KYC review queue: incoming identity verifications with approve / flag / reject actions
- Property ownership verification queue
- Manual override: suspend account, reset MFA, force re-verification

### 4.2 Rental Passport Oversight

- View flagged bank connection reviews (low-confidence rent identification)
- Override or confirm AI rent classification decisions
- View document verification queue: uploaded PDFs awaiting human review
- Audit log of all score changes with reason

### 4.3 Insurance & Claims

- Active insurance guarantees per tenant-landlord pair
- Claim status tracking: submitted / under review / settled / rejected
- Communication log with insurance partner
- Escalation to manual review

### 4.4 Dispute Resolution

- Dispute log: tenant vs. landlord conflicts flagged through the platform
- État des lieux comparison tool (admin view)
- Communication thread between parties, visible to admin
- Resolution recording: settled / escalated / closed

### 4.5 Analytics Dashboard

- Platform-wide metrics: active tenants, active landlords, active leases, MRR, churn
- Rental market data: average rents by commune, distribution by property type, energy class trends
- Onboarding funnel: registration → KYC → first lease conversion rates
- Rental Passport adoption: % of tenants with connected bank, average score distribution
- Zero-deposit adoption rate vs. traditional deposit

### 4.6 Content & Compliance

- Lease template management: upload new versions, link to effective date, track which leases used which version
- FAQ and help content management (multilingual)
- GDPR deletion request queue: review, approve, execute with audit trail
- Regulatory reporting export: anonymized data for STATEC / Housing Observatory

---

## 5. Cross-Cutting Features

### Messaging
- In-platform messaging between tenant and landlord, tied to a specific listing or lease
- No external contact details shared until both parties consent
- Message history preserved as lease record

### Notifications
- Email and in-app: configurable per event type
- Events: application received, application accepted/rejected, lease signed, payment due, score updated, insurance active, maintenance logged, lease expiring in 60/30/7 days

### Multilingual Support
- Full UI in: English, French, German, Portuguese
- Language auto-detected from browser; overridable in profile
- All generated documents (lease, état des lieux, invoices) produced in the language selected at lease creation

### Market Data (Public-Facing)
- Public page (no login required): Luxembourg rental market overview
- Average rents by commune and property type, updated monthly
- Source: anonymized platform transaction data + public listings
- Positions the platform as a transparent data source vs. atHome's opacity

---

*Last updated: March 2026*
