# Tenant Pipeline — Landlord

**Route:** `/listings/[id]/applications`
**Access:** Authenticated, landlord role (owner of the listing)

---

## Page Header
- Listing address + thumbnail
- Monthly rent
- Days listed / total views / total applicants
- Listing status: Active / Paused

---

## Filter Bar
- Status filter tabs: All / New / Shortlisted / Invited to visit / Offer sent / Rejected
- Sort: Newest / Highest score / Lowest score / Income (highest first)

---

## Applicant Card (per application)

**Left: Rental Passport Summary**
- Score badge (number + colour tier)
- Confidence level
- Verified months of rental history
- Source countries (flag icons)
- "View full Passport" button → Applicant Profile screen (requires tenant consent)

**Middle: Applicant Info**
- First name + last initial
- Nationality flag
- Employment type: CDI / CDD / Freelance / Other
- Income band: shown as range (e.g., €4,000–€5,000/month) — exact amount not shown
- Rent-to-income ratio: X% (based on this listing's rent vs. declared income)
- Message preview (first 80 chars of cover message)
- Application date

**Right: Actions**
- Status dropdown: New → Shortlisted → Invited to visit → Rejected
- "Send message" button
- "Offer lease" button (active only for one applicant at a time; disabled if offer already sent)
- "Reject" button (sends automated neutral notification to tenant)

---

## Offer Sent State
- Banner: "You've sent a lease offer to [First Name]. Offer expires in 7 days."
- Countdown timer
- "Withdraw offer" button (with confirmation)
- Other applicants shown below: "Keep shortlist in case offer is not accepted"

---

## Comparison View (optional)
- "Compare" checkbox on up to 3 applicant cards
- Side-by-side comparison panel: score / income band / rent-to-income / history length
- "Select" button per column

---

## Empty State
- "No applications yet"
- Tips: "Share your listing link" + copy button
- "Boost listing visibility" (future paid feature placeholder, greyed out)
