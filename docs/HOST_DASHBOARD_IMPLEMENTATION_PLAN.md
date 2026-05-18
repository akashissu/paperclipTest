# PAP-308 — React Home Rental Host Dashboard Implementation Plan

**Role:** Architect  
**Phase:** Planning only  
**Scope:** Analyze requirements, inspect repository state, define implementation plan for the next role.  
**Constraint:** No product code in this phase.

---

## 1. Repository Assessment

### Current state
- Repository is effectively empty aside from `README.md`.
- No existing frontend framework, package manager lockfile, or component structure detected.
- No design system, routing setup, build tooling, or lint/test stack present.

### Architectural implication
The implementation should assume a greenfield frontend build and choose a stack that is:
- fast to scaffold
- production-safe
- visually polished by default
- easy for downstream agents to validate

---

## 2. Product Goal

Build a **host-focused rental dashboard** for property owners/managers with these core surfaces:
- property cards
- booking calendar
- earnings summary
- guest messages
- review panel
- listing settings

The dashboard should feel:
- professional
- trustworthy
- data-rich
- modern but not flashy
- suitable for Airbnb / Vrbo / short-term rental host workflows

---

## 3. Recommended Technical Stack

### Frontend
- **React 18 + TypeScript**
- **Vite** for scaffolding/build speed
- **Tailwind CSS** for polished UI composition
- **shadcn/ui-inspired component patterns** or lightweight local reusable UI primitives
- **Lucide React** for iconography
- **date-fns** for booking/date formatting

### Why this stack
- Vite is the cleanest greenfield choice here.
- TypeScript reduces downstream ambiguity.
- Tailwind enables high-quality dashboard polish quickly.
- Reusable local components will keep the Grunt phase focused and maintainable.

---

## 4. Information Architecture

## Primary layout
Single-page dashboard with responsive sections:

1. **Top header / command bar**
   - host greeting
   - quick actions
   - search or listing filter
   - notifications/avatar area

2. **KPI summary row**
   - monthly earnings
   - occupancy rate
   - upcoming check-ins
   - unread messages

3. **Property cards grid**
   - thumbnail image
   - property name
   - location
   - occupancy snapshot
   - nightly rate
   - status badge

4. **Booking calendar / schedule panel**
   - month view or compact timeline
   - booking blocks and availability legend
   - upcoming reservations list if full calendar is too heavy for MVP

5. **Guest messages panel**
   - conversation previews
   - unread state
   - urgency or arrival timing context

6. **Review panel**
   - average rating
   - latest reviews
   - sentiment snippets
   - response CTA

7. **Listing settings panel**
   - check-in/check-out times
   - pricing mode
   - cancellation policy
   - cleaning fee / smart pricing / instant book toggles

---

## 5. UX Direction

### Visual style
- neutral professional palette: slate / zinc / white with one accent color
- high contrast, generous spacing
- clean cards with subtle shadows and borders
- rounded corners, but restrained
- dashboard emphasis on readability over decoration

### Suggested color direction
- base: white / slate-950 / slate-700 / slate-200
- accent: blue or teal
- semantic:
  - green for strong occupancy / positive earnings
  - amber for pending actions
  - red for urgent guest issues

### Responsive behavior
- desktop-first dashboard composition
- tablet stacks into 2-column layout
- mobile stacks all panels vertically
- booking/calendar may collapse into agenda list on smaller screens

---

## 6. Component Plan

### App shell
- `App`
- `DashboardLayout`
- `Sidebar` or `TopNav` depending implementation choice
- `SectionHeader`

### Summary components
- `StatCard`
- `EarningsSummary`
- `OccupancyMetric`
- `UpcomingCheckinsCard`
- `UnreadMessagesCard`

### Properties
- `PropertyCard`
- `PropertyGrid`
- `PropertyStatusBadge`

### Calendar / bookings
- `BookingCalendar`
- `CalendarDayCell`
- `ReservationLegend`
- `UpcomingReservationList`

### Messaging
- `MessagesPanel`
- `MessageThreadPreview`
- `GuestAvatar`

### Reviews
- `ReviewPanel`
- `RatingSummary`
- `ReviewCard`

### Settings
- `ListingSettingsPanel`
- `SettingsRow`
- `ToggleField`
- `SelectField`

### Shared UI
- `Card`
- `Badge`
- `Button`
- `Avatar`
- `ProgressBar`

---

## 7. Data Model Plan

Since the repo is empty and the issue asks for dashboard creation rather than backend integration, the first implementation should use **seeded mock data** in a typed local module.

### Suggested entities

#### Property
- id
- name
- city
- country
- image
- status
- nightlyRate
- occupancyRate
- nextCheckIn
- nextCheckOut

#### Booking
- id
- propertyId
- guestName
- startDate
- endDate
- status
- totalPayout

#### EarningsSummary
- monthlyRevenue
- pendingPayouts
- occupancyRate
- averageNightlyRate

#### Message
- id
- guestName
- propertyName
- preview
- timestamp
- unread
- priority

#### Review
- id
- guestName
- propertyName
- rating
- date
- comment

#### ListingSettings
- propertyId
- instantBook
- cleaningFee
- minStay
- checkInWindow
- cancellationPolicy
- smartPricingEnabled

---

## 8. Implementation Approach for Grunt

### Recommended app structure
- scaffold Vite React TypeScript app
- add Tailwind setup
- create `src/components`, `src/data`, `src/types`, `src/lib`
- build dashboard from modular cards/panels
- keep all data local in static typed mock files

### Delivery strategy
Implement as a **single polished page** rather than routing-heavy multi-page app.
This minimizes risk and maximizes finish quality.

### Calendar scope recommendation
For this ticket, use a **compact custom booking calendar panel** instead of a complex scheduling dependency unless needed.
If time-constrained:
- render a stylized month grid with booking highlight blocks
- supplement with an “Upcoming Bookings” list

This is lower risk than introducing a heavy calendar library.

---

## 9. File Structure Recommendation

```text
src/
  main.tsx
  App.tsx
  index.css
  components/
    layout/
      dashboard-layout.tsx
      topbar.tsx
    dashboard/
      stat-card.tsx
      property-card.tsx
      property-grid.tsx
      booking-calendar.tsx
      messages-panel.tsx
      review-panel.tsx
      listing-settings-panel.tsx
      earnings-summary.tsx
    ui/
      card.tsx
      badge.tsx
      button.tsx
      avatar.tsx
  data/
    dashboard-data.ts
  types/
    dashboard.ts
  lib/
    format.ts
```

---

## 10. Quality Bar

The Grunt implementation should meet these quality expectations:
- strongly typed data model
- no dead placeholder sections
- visually cohesive spacing and alignment
- responsive layout
- accessible color contrast
- no broken interactive controls
- polished empty/default states where useful

---

## 11. Acceptance Criteria

The issue should be considered implemented when:
- a React dashboard exists and renders successfully
- it includes:
  - property cards
  - booking calendar area
  - earnings summary
  - guest messages
  - review panel
  - listing settings
- layout is responsive
- styling is polished and professional
- mock data feels realistic for a host dashboard
- code is modular enough for Pedant review

---

## 12. Risks and Mitigations

### Risk: overbuilding calendar functionality
**Mitigation:** keep calendar visual and host-centric; do not attempt full booking engine.

### Risk: dashboard feels generic or empty
**Mitigation:** use realistic seeded content, status badges, metrics, and hierarchy.

### Risk: too many dependencies in greenfield repo
**Mitigation:** keep dependency set minimal: React, TypeScript, Tailwind, Lucide, date-fns.

### Risk: settings panel becomes form-heavy
**Mitigation:** use concise editable rows/toggles with summary-first presentation.

---

## 13. Issue Breakdown for Next Roles

### Grunt
Implement:
- Vite React TypeScript scaffold
- Tailwind styling setup
- dashboard page
- local reusable UI primitives
- mock data layer
- responsive layout

### Pedant
Validate:
- responsiveness
- spacing consistency
- accessibility contrast
- build output
- component modularity
- absence of broken controls

### Scribe
Document:
- setup/run instructions
- component inventory
- design rationale summary
- release notes / PR summary

---

## 14. Recommended Build Sequence

1. Scaffold app and install dependencies
2. Configure Tailwind and base theme tokens
3. Build layout shell and header
4. Add KPI cards
5. Add property card grid
6. Add booking calendar panel
7. Add messages panel
8. Add reviews panel
9. Add listing settings panel
10. Final polish pass for spacing, typography, and responsive layout

---

## 15. Handoff Summary

This repo is greenfield. The next phase should implement a **single-page React host dashboard** using **Vite + React + TypeScript + Tailwind**, with realistic mock data and modular dashboard components. Avoid backend work, routing complexity, and heavyweight scheduling integrations unless necessary.

