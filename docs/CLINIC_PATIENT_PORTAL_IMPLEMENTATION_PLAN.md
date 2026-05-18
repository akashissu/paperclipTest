# PAP-310 — React Clinic Patient Portal Implementation Plan

**Role:** Architect  
**Phase:** Planning only  
**Scope:** Analyze repository state, define implementation approach, and leave a concrete handoff for the next role.  
**Constraint:** No product code in this phase.

---

## 1. Repository Assessment

### Current state
- Repository is effectively empty aside from `README.md`.
- No React app scaffold or frontend build tooling exists.
- No styling system, routing, design tokens, or component primitives are present.

### Implication
The implementation should assume a **greenfield UI build** and optimize for:
- quick delivery
- clean component structure
- strong visual trust / healthcare tone
- responsive layout
- low-complexity local state

---

## 2. Product Goal

Build a **clinic patient portal** with the following major areas:
- appointment cards
- medical records summary
- prescription panel
- doctor messages
- lab results section
- profile settings

The visual tone should feel:
- secure-looking
- modern
- clear
- trustworthy
- calm rather than flashy

This should resemble a polished patient portal / care dashboard, not a generic admin panel.

---

## 3. Recommended Technical Stack

### Frontend
- **React 18 + TypeScript**
- **Vite** for the initial scaffold
- **CSS modules or a single well-structured CSS file** for predictable styling
- **Lucide React** for icons
- Optional: **date-fns** for appointment dates / lab timestamps

### Recommendation
Use:
- **Vite + React + TypeScript**
- A lightweight custom CSS system with design tokens if speed matters most
- Tailwind is acceptable, but not required for this ticket

### Why
- This UI is primarily static/presentational for MVP
- Strong typing helps with multiple related data panels
- Minimal dependencies reduce setup and review risk

---

## 4. Product Scope for MVP

The first implementation should be a **single-page patient portal** with six coordinated panels:

1. **Appointments**
2. **Medical Records Summary**
3. **Prescriptions**
4. **Doctor Messages**
5. **Lab Results**
6. **Profile Settings**

No backend integration is required.
Use realistic mock data and trust-building visual cues.

---

## 5. Layout Strategy

### Desktop layout
Recommended structure:

- **Top header / patient portal banner**
  - portal title
  - patient greeting
  - security / privacy hint
  - quick actions

- **Main grid**
  - left/main area:
    - appointment cards
    - doctor messages
    - lab results section
  - right/sidebar area:
    - medical records summary
    - prescription panel
    - profile settings

### Mobile layout
- stack all panels vertically
- keep cards full-width
- preserve strong headings and action grouping
- avoid tiny tables; use result cards instead where needed

---

## 6. Visual and UX Direction

### Design goals
- clean whitespace
- calm blue / teal / slate palette
- rounded but restrained cards
- clear information hierarchy
- subtle borders and elevated surfaces

### Suggested palette
- page background: very light blue-gray or neutral white
- primary accent: blue / teal
- warning accent: amber for refill reminders or pending tasks
- success accent: green for normal results or completed appointments
- text: slate / charcoal for clarity

### Trust-building cues
- privacy/security badge in header
- timestamps on medical info
- status chips for lab results and appointments
- clear labels on all medical data blocks

---

## 7. Feature-by-Feature Scope

### 7.1 Appointment Cards
Each card should show:
- doctor name
- specialty
- date/time
- location or visit type (in-person / telehealth)
- status (upcoming / completed)
- action button such as “View details” or “Check in”

### 7.2 Medical Records Summary
Should show concise record highlights:
- allergies
- chronic conditions
- blood type
- recent visit summary
- care team snapshot optional

### 7.3 Prescription Panel
Should show:
- medication name
- dosage
- refill status
- prescribing doctor
- refill due date or remaining refills

### 7.4 Doctor Messages
Should show:
- recent message threads or message cards
- sender name
- short preview
- timestamp
- unread indicator where relevant

### 7.5 Lab Results Section
Should show:
- test name
- date
- result summary or value
- status badge (normal / attention / pending)
- optional trend or comparison note

### 7.6 Profile Settings
Should show:
- patient name
- avatar or initials
- insurance / contact info summary
- preferred pharmacy
- notification preferences or account settings actions

---

## 8. Recommended Component Plan

### Shell / layout
- `App`
- `PortalLayout`
- `TopHeader`
- `SectionHeader`

### Appointments
- `AppointmentCards`
- `AppointmentCard`
- `StatusBadge`

### Records
- `MedicalRecordsSummary`
- `RecordItem`

### Prescriptions
- `PrescriptionPanel`
- `PrescriptionItem`

### Messages
- `DoctorMessages`
- `MessageItem`

### Labs
- `LabResultsSection`
- `LabResultCard`

### Profile
- `ProfileSettings`
- `ProfileStat`
- `PreferenceRow`

### Shared UI
- `Card`
- `Button`
- `Badge`
- `Avatar`

---

## 9. State and Data Model Plan

Local mock data is sufficient for MVP.
Use typed arrays/objects and only minimal UI state.

### Suggested types

#### Appointment
- id
- doctorName
- specialty
- dateTime
- visitType
- status
- location

#### MedicalRecordSummary
- allergies
- conditions
- bloodType
- recentVisit

#### Prescription
- id
- medication
- dosage
- refillsRemaining
- refillDue
- doctorName

#### Message
- id
- sender
- preview
- timestamp
- unread

#### LabResult
- id
- testName
- date
- value
- status
- note

#### ProfileSettings
- name
- initials
- email
- phone
- preferredPharmacy
- insuranceProvider

---

## 10. File Structure Recommendation

```text
src/
  main.tsx
  App.tsx
  styles.css
  components/
    layout/
      portal-layout.tsx
      top-header.tsx
    appointments/
      appointment-cards.tsx
      appointment-card.tsx
    records/
      medical-records-summary.tsx
    prescriptions/
      prescription-panel.tsx
    messages/
      doctor-messages.tsx
    labs/
      lab-results-section.tsx
    profile/
      profile-settings.tsx
    ui/
      card.tsx
      button.tsx
      badge.tsx
      avatar.tsx
  data/
    patient-portal-data.ts
  types/
    patient-portal.ts
  lib/
    format.ts
```

---

## 11. Interaction Scope

Keep interactions lightweight and reliable.

Recommended MVP interactions:
- action buttons on appointments and prescriptions
- unread indicator for messages
- status coloring for lab results
- editable-looking settings rows (UI-only)

Avoid in first pass:
- authentication flows
- real medical record editing
- live messaging
- complex filters
- file uploads

---

## 12. Accessibility and Reliability Expectations

The next role should ensure:
- strong contrast and readable text sizes
- explicit button labels
- semantic headings per section
- statuses not conveyed by color alone
- responsive behavior for narrow screens
- no misleading medical actions that imply real submission

---

## 13. Acceptance Criteria

Implementation is ready when:
- a React app renders successfully
- UI includes:
  - appointment cards
  - medical records summary
  - prescription panel
  - doctor messages
  - lab results section
  - profile settings
- design feels secure-looking and modern
- mock healthcare data is coherent and realistic
- layout is responsive
- components are modular and reviewable

---

## 14. Risks and Mitigations

### Risk: portal looks like generic SaaS
**Mitigation:** use healthcare-specific copy, statuses, and calm trust-oriented styling.

### Risk: medical data blocks feel cluttered
**Mitigation:** keep each card concise with strong headings and supportive metadata.

### Risk: UI implies real medical actions
**Mitigation:** use neutral labels like “View details” and “Manage settings” instead of operational workflows.

### Risk: lab results become table-heavy on mobile
**Mitigation:** use stacked result cards with badges rather than dense tables.

---

## 15. Recommended Build Sequence for Grunt

1. Scaffold Vite React TypeScript app
2. Create design tokens / core CSS foundation
3. Build portal shell and top header
4. Implement appointments section
5. Implement medical records summary
6. Implement prescriptions panel
7. Implement doctor messages
8. Implement lab results section
9. Implement profile settings panel
10. Finish responsive and visual polish pass

---

## 16. Handoff Guidance

### Grunt
Implement a polished single-page patient portal with modular components and realistic mock data.

### Pedant
Review build integrity, button semantics, status clarity, accessibility, and responsive behavior.

### Scribe
Prepare setup notes, feature summary, and release-ready handoff for automated PR creation.

---

## 17. Final Recommendation

The best delivery for this ticket is a **single-page React patient portal** using **Vite + React + TypeScript**, with a calm healthcare visual language, realistic mock patient data, and a modular layout that balances appointments, records, prescriptions, messages, labs, and settings in a trustworthy modern UI.
