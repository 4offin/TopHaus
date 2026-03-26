# Onboarding — Tenant

**Route:** `/onboarding/tenant`
**Access:** Authenticated, tenant role, onboarding incomplete
**Pattern:** Multi-step wizard with persistent progress bar. User can exit and resume at last completed step.

---

## Progress Bar
- Steps shown: Identity → Income → MFA Setup → Done
- Completed steps: checkmark; current step: highlighted; upcoming: grey

---

## Step 1 — Identity Verification
- Headline: "Let's verify who you are"
- Explanation: "Landlords need to know you're real. This takes about 2 minutes."
- Document type selector: Passport / National ID / Residence Permit
- Upload component: drag-and-drop or file picker; accepted formats JPG, PNG, PDF; max 10MB
- Liveness check: embedded Onfido / Veriff widget (selfie + document match)
- Status states: Uploading → Processing → Verified ✓ / Flagged (manual review, 24–48h notice)
- "Why do we need this?" expandable tooltip

---

## Step 2 — Income & Employment
- Headline: "Tell us about your income"
- Explanation: "Used only to calculate your Rental Passport score. Never shared without your consent."
- Fields:
  - Employer name (text)
  - Contract type (dropdown: CDI / CDD / Freelance / Civil servant / Student / Other)
  - Monthly net income (€, numeric)
  - Employment start date
- Document upload: "Upload a recent payslip (last 3 months)" — optional but improves score confidence
- Accepted: PDF, JPG, PNG
- AI-parsed on upload; preview of extracted figures shown for confirmation
- Checkbox: "My income is variable" → shows average monthly field instead

---

## Step 3 — MFA Setup
- Headline: "Secure your account"
- Explanation: "Required for all users. Protects your identity and financial data."
- QR code for authenticator app (Google Authenticator, Authy)
- Manual key shown below QR (copyable)
- 6-digit code input to confirm setup
- Backup codes: shown on success (10 codes), download as TXT button, checkbox "I've saved my backup codes" required to proceed

---

## Step 4 — Done
- Headline: "You're in."
- Summary of what's unlocked: browse listings / connect bank / get Rental Passport
- Two action buttons:
  - "Connect my bank" → Bank Connection screen
  - "Browse listings" → Search screen
- Dismissible note: "You can connect your bank later from your dashboard"
