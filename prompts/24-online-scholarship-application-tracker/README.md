# Online Scholarship Application Tracker

> Part of the **Officely — Unified Smart Government Office & E-Governance Suite** (Module #24 of 25)

## 1. Application Name
**Online Scholarship Application Tracker**

## 2. Application ID
- **Module App ID:** `com.officely.egov.mod24`
- **Parent Android Package ID:** `com.officely.egov`
- **Portal Route:** `#scholarship-tracker`
- **Source Module:** [`js/modules-citizen.js`](../../js/modules-citizen.js)

## 3. Application Features
- Supports Pre-Matric, Post-Matric Merit, Technical Diploma, and Minority Higher Education scholarships.
- Visual 4-stage pipeline progress bar (`Submitted → Institution Verification → District Approval → DBT Disbursed`).
- Student card details covering institution, course, scholarship grant amount, and Aadhaar-linked DBT account.
- Officer-mode one-click advancement button moving applications to the next approval stage.
- Modal form allowing students to submit new scholarship applications (`SCHOL-2026-XXX`).

## 4. End Users
- School, diploma, undergraduate, and postgraduate students tracking scholarship disbursements.
- College Nodal Officers performing institution-level verification.
- District Scholarship Officers & Treasury Staff releasing DBT grants.

## 5. Technical Flow
1. Student submits the scholarship modal form, initializing at Stage 0 (`Submitted`).
2. Progress bar width computes `((stage + 1) / 4) * 100%`.
3. In Officer mode, advancing increments `stage` up to 3 (`DBT Disbursed`) and updates status badge live.

```mermaid
flowchart LR
    U["End User (Citizen / Officer)"] --> UI["Officely SPA UI<br/>(#scholarship-tracker)"]
    UI --> MOD["Module Controller<br/>(js/modules-citizen.js)"]
    MOD --> STORE["State Store & Helpers<br/>(js/store.js)"]
    STORE --> LS[("localStorage Persistence<br/>officely_portal_state_v1")]
    STORE --> DOC["Printable Docs / QR / CSV<br/>(Optional Output)"]
```

---

### How to Launch This Module
- **Web (Localhost):** Open `http://localhost:8080/#scholarship-tracker`
- **Offline / File:** Open `index.html#scholarship-tracker` in any browser
- **Android APK:** Install `officely.apk`, open the sidebar menu, and tap module **#24**
