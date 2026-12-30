# Online Government Service Information Portal

> Part of the **Officely — Unified Smart Government Office & E-Governance Suite** (Module #02 of 25)

## 1. Application Name
**Online Government Service Information Portal**

## 2. Application ID
- **Module App ID:** `com.officely.egov.mod02`
- **Parent Android Package ID:** `com.officely.egov`
- **Portal Route:** `#service-portal`
- **Source Module:** [`js/modules-core.js`](../../js/modules-core.js)

## 3. Application Features
- Department-wise catalog of public citizen services with fee badges (Free or INR fee) and delivery mode (Online, Track Test, Biometric, Instant).
- Clear eligibility rules, SLA turnaround timelines (in days), and required document checklists rendered as quick-scan chips.
- Instant keyword search across service names, eligibility criteria, and document requirements, plus department filter.
- Direct "Apply Online" deep links routing straight into the corresponding functional module (Certificates, Birth, DL, Tax, Ration, Water, Pension, Scholarships).
- Shortcut button to book an in-person counter slot at any office.

## 4. End Users
- First-time applicants checking required documents and eligibility before applying online or visiting an office.
- Students, senior citizens, and business owners comparing fees and SLA timelines across departments.
- Common Service Centre (CSC / e-Sevai) staff assisting citizens with pre-application document verification.

## 5. Technical Flow
1. Portal loads `Officely.state.services` metadata registry.
2. User filters services by department or enters a keyword (e.g., "Aadhaar" or "Income").
3. Matching service cards display SLA, mode, fees, eligibility, and required document chips.
4. Clicking "Apply Online" invokes `Officely.navigate(targetRoute)` to open the exact application module.

```mermaid
flowchart LR
    U["End User (Citizen / Officer)"] --> UI["Officely SPA UI<br/>(#service-portal)"]
    UI --> MOD["Module Controller<br/>(js/modules-core.js)"]
    MOD --> STORE["State Store & Helpers<br/>(js/store.js)"]
    STORE --> LS[("localStorage Persistence<br/>officely_portal_state_v1")]
    STORE --> DOC["Printable Docs / QR / CSV<br/>(Optional Output)"]
```

---

### How to Launch This Module
- **Web (Localhost):** Open `http://localhost:8080/#service-portal`
- **Offline / File:** Open `index.html#service-portal` in any browser
- **Android APK:** Install `officely.apk`, open the sidebar menu, and tap module **#02**
