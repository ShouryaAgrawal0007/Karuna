# Karuna Booking

A caregiving service booking prototype — a fully functional, browser-runnable React web application demonstrating a six-step booking flow for on-demand caregiver services.

## Demo & Screenshots

Live demo: https://karuna-booking.vercel.app

| Screen | Preview | Description |
|--------|---------|-------------|
| Landing Page | ![Landing Page hero](screenshots/landing-hero.png) | Story-driven hero with live caregiver showcase and floating trust indicators. |
| Service Selection | ![Service selection with safety panel](screenshots/service-selection.png) | Expanded card showing the "will not do" safety panel alongside service capabilities. |
| Scope Declaration | ![Scope declaration and verification](screenshots/scope-declaration.png) | Legal scope acknowledgment with on-screen confirmation code entry. |
| Caregiver Matching | ![Caregiver matching result](screenshots/caregiver-matched.png) | Animated matching sequence resolving to a verified caregiver profile. |
| Booking Confirmed | ![Booking confirmed](screenshots/booking-confirmed.png) | Confirmation summary with timeline status and next-step actions. |
| Dashboard | ![Personal dashboard](screenshots/dashboard.png) | Booking history with computed summary stats. |

*Screenshots to be added before final submission — see /screenshots folder.*

## Tech Stack

| Layer         | Technology                          |
|---------------|-------------------------------------|
| Framework     | React 19 + TypeScript               |
| Build Tool    | Vite 8                              |
| Styling       | Tailwind CSS 4 (CSS-first config)   |
| Routing       | React Router v7                     |
| Animation     | Framer Motion 12                    |
| Icons         | Lucide React                        |
| Date Handling | date-fns, react-day-picker 10       |

## Getting Started

```bash
cd karuna-booking
npm install
npm run dev
```

Opens at `http://localhost:5173/`. No backend or environment variables required.

## Project Structure

```
src/
├── App.tsx                    # Router + BookingProvider wrapper
├── index.css                  # Tailwind config (@theme tokens)
├── main.tsx                   # Entry point
├── context/
│   └── BookingContext.tsx     # Shared booking state + localStorage sync
├── data/
│   ├── caregivers.ts          # 6 caregiver profiles (2 per specialty)
│   ├── pricing.ts             # 10 duration/price tiers
│   └── services.ts            # 3 services + legal cannotDo array
├── components/
│   ├── BookingHeader.tsx      # Persistent nav with exit/start-over actions
│   ├── GhostButton.tsx        # Secondary button component
│   ├── PrimaryButton.tsx      # Primary CTA button component
│   ├── ProgressBar.tsx        # Animated step progress indicator
│   ├── RevealOnScroll.tsx     # Scroll-triggered fade-up wrapper
│   ├── StickyBookingSummary.tsx # Live booking state summary card
│   └── TrustBanner.tsx        # "Verified, Trained, On-demand" trust strip
└── pages/
    ├── LandingPage.tsx        # Marketing landing with sections
    ├── ServiceSelection.tsx   # Step 1: Choose service type
    ├── CareDetails.tsx        # Step 2: Recipient + gender preference
    ├── BookingDetails.tsx     # Step 3: Date, time, duration selection
    ├── ScopeDeclaration.tsx   # Step 4: Legal scope + verification code
    ├── FindingCaregiver.tsx   # Step 5: Matching animation + result
    ├── BookingConfirmed.tsx   # Step 6: Confirmation + timeline
    └── Dashboard.tsx          # Booking history + profile stats
```

## Architecture

```mermaid
flowchart TD
    A[Landing Page] -->|Start Booking| B[Service Selection]
    B --> C[Care Details]
    C --> D[Booking Details]
    D --> E[Scope Declaration + Verification]
    E --> F[Finding Caregiver]
    F --> G[Booking Confirmed]
    G --> H[Dashboard]
    A -.->|Resume in-progress booking| D

    subgraph State["BookingContext (Global State)"]
        S1[Service / Recipient / Preferences]
        S2[Date / Time / Duration / Price]
        S3[Verification Flag]
        S4[Matched Caregiver]
        S5[Booking ID]
    end

    B -.writes.-> S1
    C -.writes.-> S1
    D -.writes.-> S2
    E -.writes.-> S3
    F -.writes.-> S4
    G -.writes.-> S5

    State -.localStorage sync.-> LS[(Browser localStorage)]
    LS -.persists across refresh.-> State

    G -->|on confirm| HIST[(Booking History\nlocalStorage)]
    H -.reads.-> HIST
```

The app is a linear six-step wizard backed by a single shared React Context (`BookingContext`). All screens read from and write to this same state object, which automatically syncs to `localStorage` on every change — so progress survives page refresh or early exit. When a booking reaches the confirmed state, it is separately persisted into a booking history store (a distinct `localStorage` key) that powers the Dashboard's stats and listing.

## Routes

| Path                 | Screen                |
|----------------------|-----------------------|
| `/`                  | Landing Page          |
| `/choose-service`    | Service Selection     |
| `/care-details`      | Care Details          |
| `/booking-details`   | Booking Details       |
| `/scope-declaration` | Scope Declaration     |
| `/finding-caregiver` | Caregiver Matching    |
| `/confirmed`         | Booking Confirmed     |
| `/dashboard`         | Personal Dashboard    |

## Features Implemented

- Full 6-step booking flow (Service Selection, Care Details, Booking Details, Scope Declaration, Caregiver Matching, Confirmation)
- Live pricing calculation across 10 duration tiers (30 min to 10 hours)
- On-screen confirmation code that the user re-enters to actively acknowledge the scope declaration, gating progression until matched
- Randomized caregiver matching from a pool of 6 profiles, filtered by service specialty
- Booking state persistence via localStorage — survives page refresh mid-flow
- Resume-later flow: users can exit mid-booking and resume from the correct next step, or discard and start fresh
- Booking history saved to a personal Dashboard with computed summary stats (total bookings, total spent, unique care types)
- Responsive design across mobile, tablet, and desktop breakpoints
- Scroll-triggered entrance animations and micro-interactions (hover lifts, tap feedback, staggered reveals)
- Landing page with interactive sections: services overview, six-step process walkthrough, caregiver showcase, full pricing table

## Key Decisions

### Frontend-only architecture

This prototype uses React Context plus localStorage rather than a backend API and database. This was a deliberate scope decision aligned with the assignment's requirement for a "working, runnable prototype" — not a production system. The architecture demonstrates complete frontend execution of a complex multi-step flow, state management, and persistence, while remaining instantly runnable with `npm run dev` and zero infrastructure dependencies.

### Design system correction

Initial visual design exploration (via Stitch, an AI design tool) produced a color palette that drifted from the brand's specified primary teal. This was caught and corrected before implementation — the final build uses the exact brand token `#075C51` throughout, enforced via Tailwind CSS custom theme variables. For a healthcare trust product, brand consistency is non-negotiable; users associate specific colors with legitimacy and safety.

### Legal/compliance text handling

The scope declaration screen's exact wording ("personal and daily living assistance only" disclaimer and the six prohibited-activity items) was treated as fixed, non-negotiable copy. These strings live in a single shared data source (`src/data/services.ts` as the `cannotDo` array) and are imported verbatim wherever displayed — on the Service Selection expanded cards and on the Scope Declaration screen. This guarantees the legally-sensitive text cannot drift between screens through independent editing.

### State architecture

A single `BookingContext` with automatic localStorage synchronization serves as the source of truth for the entire booking flow. Every screen reads from and writes to this same context. This enables the sticky booking summary sidebar to reflect live changes, the resume-later feature to determine the correct re-entry point, and the confirmation screen to display whatever the user actually selected — all without prop-drilling or duplicating state. The alternative (per-screen local state passed via URL params) would have been fragile and made the resume feature significantly harder.

### Caregiver matching simulation

The "matching" step is a randomized selection from a small pool of profiles filtered by the user's chosen service specialty (2 candidates per type). This is explicitly a simulation — the 3-second loading animation communicates the matching experience to the user without requiring real backend logic. The pool is defined in a data file (`src/data/caregivers.ts`) so the matching draws from consistent, realistic profiles with varied stats rather than a single hardcoded result.

## What I Would Do Differently With More Time

- **Real backend and database**: booking persistence currently lives in browser localStorage. This works for a demo but would not survive a cache clear or work across devices in production. A proper implementation would use a REST or GraphQL API backed by a relational database.
- **Real authentication**: the Dashboard shows a static profile with no login flow. A production version would need proper auth (OAuth/phone OTP) to tie booking history to verified users.
- **Real caregiver availability and matching logic**: replace the randomized mock selection with an actual matching algorithm that considers real-time availability, distance calculation via geolocation APIs, and caregiver skill matching.
- **Form validation edge cases**: timezone-aware date handling (currently uses browser-local dates), rate-limiting on the verification code to prevent brute-forcing, and accessible inline error messaging.
- **Accessibility audit**: full keyboard navigation testing, ARIA live regions for dynamic content updates, screen-reader verification across the complete flow. Baseline semantic HTML is in place, but a thorough audit would catch gaps.
- **Real payment integration**: the booking currently confirms at a stated price without collecting payment. A production flow would integrate a payment gateway (Razorpay/Stripe) at the confirmation step.
- **Automated testing**: unit tests for pricing calculations and context state transitions, integration tests for the complete booking flow using Playwright or Cypress.
- **Component library and Storybook**: if this were to scale beyond a single flow, a documented component library with visual regression testing would prevent UI drift.

## Known Limitations

- No real backend — all data is browser-local
- Caregiver data and matching is simulated from a static pool
- Confirmation code is generated and displayed client-side for demo purposes — not a real SMS/email verification system
- Map view on the confirmation screen is a static placeholder (no real maps API integration, per assignment scope)
- Booking history is browser-local only — clearing browser data clears history
- No real payment processing

## Assignment Compliance Checklist

- [x] Working prototype, browser-runnable with `npm run dev`
- [x] All 6 required screens built with realistic mock data
- [x] Branded correctly (Karuna Teal #075C51, DM Sans body, Fraunces display headings, DM Mono for prices and IDs)
- [x] This README

---

Built end-to-end as a demonstration of full-stack frontend execution — from design system setup through complete interactive flow — under a compressed timeline.
