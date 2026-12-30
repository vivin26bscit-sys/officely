# Online Driving Licence Application

> Part of the **Officely — Unified Smart Government Office & E-Governance Suite** (Module #18 of 25)

## 1. Application Name
**Online Driving Licence Application**

## 2. Application ID
- **Module App ID:** `com.officely.egov.mod18`
- **Parent Android Package ID:** `com.officely.egov`
- **Portal Route:** `#driving-licence`
- **Source Module:** [`js/modules-citizen.js`](../../js/modules-citizen.js)

## 3. Application Features
- Apply for Learner’s Licence (LL), Permanent DL, Renewal, Duplicate DL, or International Permit.
- Vehicle class selector (`LMV`, `MCWG`, `MCWG + LMV`, `HMV`) with preferred RTO track test date and slot.
- Interactive **Road Sign Readiness Check** mini-quiz helping Learner Licence applicants prepare.
- Officer-mode **Issue DL** button updating status to `Issued` with unique verification hash.
- Print-ready Digital Driving Licence preview with QR code, linked live to Document Verification (#08).

## 4. End Users
- First-time drivers and motorists applying for, renewing, or printing driving licences.
- Regional Transport Officers (RTOs) scheduling track tests and issuing licences.
- Traffic Enforcement & Verification Staff confirming licence authenticity.

## 5. Technical Flow
1. Applicant completes the DL form with vehicle class and preferred track slot.
2. System generates application ID `DL-TN37-2026XXXX` and adds it to `Officely.state.drivingLicences`.
3. Optional Readiness Quiz calculates score client-side and displays instant pass/review guidance.
4. Officer issues the DL, attaching a verification hash so it verifies cleanly in Module #08.

```mermaid
flowchart LR
    U["End User (Citizen / Officer)"] --> UI["Officely SPA UI<br/>(#driving-licence)"]
    UI --> MOD["Module Controller<br/>(js/modules-citizen.js)"]
    MOD --> STORE["State Store & Helpers<br/>(js/store.js)"]
    STORE --> LS[("localStorage Persistence<br/>officely_portal_state_v1")]
    STORE --> DOC["Printable Docs / QR / CSV<br/>(Optional Output)"]
```

---

### How to Launch This Module
- **Web (Localhost):** Open `http://localhost:8080/#driving-licence`
- **Offline / File:** Open `index.html#driving-licence` in any browser
- **Android APK:** Install `officely.apk`, open the sidebar menu, and tap module **#18**
