# Sign Up

**Route:** `/signup`
**Access:** Public (unauthenticated)

---

## Layout
Single centered card. Progress indicator not shown (single step before role fork).

---

## Step 1 — Role Selection
- Headline: "Are you renting or letting?"
- Two large cards (selectable):
  - **Tenant** — "I'm looking for a place to rent"
  - **Landlord** — "I have a property to let"
- Selection highlights the card; Continue button activates

---

## Step 2 — Account Creation
Fields:
- First name / Last name
- Email address
- Password (with strength indicator)
- Password confirmation
- Language preference (dropdown: EN / FR / DE / PT)
- Checkbox: "I agree to the Terms of Service and Privacy Policy" (links open in modal)
- Checkbox (optional): "I'd like to receive product updates by email"

Submit button: "Create Account"

Google OAuth button: "Continue with Google" (above the form, with divider "or")

---

## Post-Submit
- Email verification screen: illustration + "Check your inbox" message
- Resend email link (cooldown: 60s)
- On verification: redirect to Onboarding (Tenant or Landlord depending on role selected)

---

## Contextual Notes
- "Already have an account?" → Log In link
- Password requirements shown on focus: min 10 chars, one number, one special character
- No marketing copy on this screen — clean and fast
