# Non-Functional Requirements

---

## 1. Performance

| Metric | Target |
|---|---|
| Page load time (LCP) | < 2.0s on desktop, < 3.0s on mobile (4G) |
| API response time (p95) | < 500ms for standard requests |
| API response time (p95) | < 2s for Open Banking / PSD2 calls (dependent on bank APIs) |
| Time to Interactive (TTI) | < 3.5s |
| Dashboard render (authenticated) | < 1.5s after login |
| Lease PDF generation | < 5s |
| Credit score computation | < 10s after bank data retrieved |
| Search results | < 1s |

Performance measured monthly via Lighthouse CI and real-user monitoring (RUM). Degradation triggers incident review.

---

## 2. Scalability

The platform launches in Luxembourg (~680,000 people) but is architected for EU expansion from day one.

- Backend: stateless microservices, horizontally scalable
- Database: supports read replicas; designed to partition by country at scale
- API layer: versioned (`/api/v1/`) to allow non-breaking iteration
- Storage: object storage (S3-compatible) for documents, photos, generated PDFs — no file-size limits per tenant imposed at launch, reviewed at 10,000 active tenants
- Open Banking integration: Tink/Plaid abstraction layer so bank providers can be swapped or extended per country without rebuilding
- Target capacity without architecture change: 50,000 concurrent users, 500,000 documents stored

---

## 3. Availability & Reliability

| Metric | Target |
|---|---|
| Uptime SLA | 99.9% monthly (< 9h downtime/year) |
| Planned maintenance | Off-peak hours (02:00–04:00 CET), minimum 48h notice |
| RPO (Recovery Point Objective) | < 1 hour |
| RTO (Recovery Time Objective) | < 4 hours |

- Database: daily automated backups, 30-day retention, tested quarterly
- Multi-AZ deployment from launch
- Health check monitoring with alerting (PagerDuty or equivalent)
- Degraded-mode operation: if Open Banking API is down, bank connection flow shows informative error; rest of platform remains functional

---

## 4. Security

### Authentication & Access
- Passwords: bcrypt hashing, minimum 10 characters enforced
- MFA: TOTP (Google Authenticator / Authy) mandatory for all users; backup codes generated at setup
- Session tokens: short-lived JWT (15 min access token), rotating refresh tokens; invalidated on logout
- Admin accounts: additional IP allowlist + hardware key (FIDO2/WebAuthn) required
- Failed login: account lockout after 10 attempts; CAPTCHA triggered after 5

### Data Encryption
- In transit: TLS 1.3 minimum; HSTS enforced; no HTTP
- At rest: AES-256 encryption for all PII, financial data, and documents
- Database: encrypted at the field level for: national ID numbers, bank IBANs, income figures, credit scores
- Document storage: server-side encryption; pre-signed URLs with short expiry for document access (no persistent public URLs)

### PSD2 / Open Banking
- Platform registers as AISP (Account Information Service Provider) with CSSF, or partners with a licensed AISP (Tink, Plaid)
- Bank credentials never stored; OAuth tokens stored encrypted with tenant-specific keys
- Consent explicit and revocable at any time from tenant dashboard
- Data retrieved from banks used only for Rental Passport; not shared with third parties without explicit consent

### Vulnerability Management
- OWASP Top 10 addressed before launch
- Annual penetration test by third-party firm; critical findings resolved within 30 days
- Dependency scanning: automated (Dependabot or equivalent), critical patches applied within 72h
- Bug bounty program at launch (scope: web app and API)

---

## 5. Compliance

### GDPR (Regulation 2016/679)
- Data Protection Impact Assessment (DPIA) completed before launch — mandatory due to automated credit scoring (Art. 22)
- External DPO appointed; contact details published in Privacy Policy
- Privacy by design: data minimisation enforced at schema level — no field collected without documented legal basis
- Lawful basis documented per data type: contract performance, legitimate interest, explicit consent
- Consent management: granular, revocable; withdrawal does not degrade core service
- Right of access: tenant can download all stored data as JSON/PDF within 30 days of request
- Right to erasure: tenant can request deletion; system deletes PII; anonymised statistical records retained
- Data retention: active tenant data retained for duration of tenancy + 5 years (Luxembourg statute of limitations for contractual disputes); then deleted
- Cross-border transfers: all data processed within EU (hosting in Frankfurt or Amsterdam); no third-country transfers without Standard Contractual Clauses

### eIDAS (Electronic Signatures)
- Leases signed with Advanced Electronic Signature minimum (eIDAS Art. 26)
- Provider: LuxTrust (Luxembourg national TSP) as primary; DocuSign/Adobe Sign as fallback
- Signed documents stored with signature metadata (certificate, timestamp, audit trail) for legal enforceability
- All e-signed documents exportable by both parties at any time

### Insurance Distribution (CAA Luxembourg)
- Platform registered as tied insurance agent with partner insurer (Foyer / AXA / Baloise)
- Insurance disclosure: product information document (IPID) presented and acknowledged before deposit guarantee issued
- No insurance underwriting risk carried by the platform

### Consumer Protection (Directive 2011/83/EU)
- Full cost disclosed before subscription commitment (no hidden fees)
- 14-day withdrawal right with clear mechanism
- Cancellation as easy as sign-up (no dark patterns)
- Terms of Service and Privacy Policy in all supported languages

### AML / KYC
- Identity verification at onboarding for all users (passport/ID + liveness check)
- Enhanced due diligence triggered for high-value transactions or flagged profiles
- Sanctions screening via OFAC/EU consolidated list at registration and annually

---

## 6. Usability & Accessibility

- WCAG 2.1 Level AA compliance across all user-facing pages
- Keyboard navigable: all interactive elements reachable without mouse
- Screen reader compatible: semantic HTML, ARIA labels where required
- Colour contrast: minimum 4.5:1 for normal text, 3:1 for large text
- No functionality dependent on colour alone
- Mobile-first responsive design; tested on iOS Safari and Android Chrome
- Forms: inline validation with clear error messages (not just colour); no data lost on validation failure
- Onboarding flows: progress indicator shown at each step; user can save and resume
- Error states: actionable messages ("Your ID photo is too blurry — please retake in good lighting") not generic codes

---

## 7. Internationalisation (i18n)

| Language | Code | Priority |
|---|---|---|
| English | `en` | Primary |
| French | `fr` | Launch |
| German | `de` | Launch |
| Portuguese | `pt` | Launch |

- All UI strings externalised (i18n library); no hardcoded copy
- Language auto-detected from browser `Accept-Language` header; overridable in user profile
- Generated documents (lease, état des lieux, invoices) rendered in the language set at lease creation, regardless of current UI language
- Date formats: localised per language (DD/MM/YYYY for FR/PT/LU; DD.MM.YYYY for DE)
- Currency: EUR throughout; always formatted with symbol and two decimal places
- RTL: not required at launch

---

## 8. Browser & Device Support

| Platform | Minimum support |
|---|---|
| Chrome | Last 2 major versions |
| Firefox | Last 2 major versions |
| Safari (macOS) | Last 2 major versions |
| Safari (iOS) | iOS 15+ |
| Edge | Last 2 major versions |
| Android Chrome | Android 10+ |
| Internet Explorer | Not supported |

- Progressive enhancement: core flows (listing search, application, lease signing) functional without JavaScript for accessibility tooling; enhanced UX requires JS
- Touch targets: minimum 44×44px on mobile

---

## 9. Maintainability & Developer Experience

- Codebase: TypeScript throughout (frontend and backend) for type safety
- API: RESTful with OpenAPI 3.0 specification; auto-generated docs
- Test coverage: minimum 80% unit test coverage on business logic; E2E tests for all critical user flows (onboarding, bank connection, lease signing, payment)
- CI/CD: automated test suite runs on every PR; deployment to staging on merge to main; production deploy gated on manual approval
- Feature flags: all major features behind flags; allows staged rollout and instant kill-switch
- Logging: structured JSON logs; no PII in logs; log retention 90 days
- Monitoring: error tracking (Sentry), APM (Datadog or equivalent), uptime monitoring (Better Uptime or equivalent)
- Infrastructure as code: all cloud resources defined in Terraform; no manual console changes in production

---

## 10. Third-Party Integrations

| Integration | Purpose | Fallback |
|---|---|---|
| Tink / Plaid EU | PSD2 Open Banking — bank connection for Rental Passport | Manual document upload (Layer 2) |
| LuxTrust / DocuSign | eIDAS e-signature for leases and états des lieux | Adobe Sign |
| Onfido / Veriff | Identity verification (KYC liveness check) | Manual review queue |
| Foyer / AXA / Baloise | Deposit guarantee insurance distribution | Platform proceeds without zero-deposit feature |
| Stripe | Service fee collection (card subscriptions for tenants) | Manual invoice |
| GoCardless | SEPA direct debit for landlord service fee | Manual invoice |
| SendGrid / Postmark | Transactional email | Secondary SMTP provider |
| STATEC / Housing Observatory | Market data cross-reference (optional, public data) | Internal data only |

All third-party integrations: contracts reviewed for GDPR data processing agreements (DPA) before go-live. No integration goes live without DPA in place.

---

*Last updated: March 2026*
