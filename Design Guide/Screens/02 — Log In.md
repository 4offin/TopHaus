# Log In

**Route:** `/login`
**Access:** Public (unauthenticated)

---

## Layout
Single centered card.

---

## Form
- Email address
- Password (show/hide toggle)
- "Forgot password?" link (inline, below password field)
- Submit button: "Log In"
- Google OAuth button: "Continue with Google"

---

## MFA Step (shown after password if MFA is enabled)
- Headline: "Enter your verification code"
- 6-digit TOTP input (auto-advance on last digit)
- "Use a backup code instead" link
- Resend not applicable (TOTP is time-based)

---

## Forgot Password Flow
**Route:** `/forgot-password`
- Email input
- Submit → "If this email is registered, you'll receive a reset link"
- Reset link expires in 30 minutes
- Reset screen: new password + confirm, then redirect to Log In with success toast

---

## Post-Login Redirect
- Tenant → Tenant Dashboard
- Landlord → Landlord Dashboard
- Admin → Admin Dashboard
- If onboarding incomplete → Onboarding screen (at last completed step)

---

## Contextual Notes
- "Don't have an account?" → Sign Up link
- After 10 failed attempts: account temporarily locked; email sent with unlock instructions
- Locked state: message shown on login screen, no indication of whether email exists (security)
