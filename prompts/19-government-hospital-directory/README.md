# Government Hospital Directory

> Part of the **Officely — Unified Smart Government Office & E-Governance Suite** (Module #19 of 25)

## 1. Application Name
**Government Hospital Directory**

## 2. Application ID
- **Module App ID:** `com.officely.egov.mod19`
- **Parent Android Package ID:** `com.officely.egov`
- **Portal Route:** `#hospital-directory`
- **Source Module:** [`js/modules-citizen.js`](../../js/modules-citizen.js)

## 3. Application Features
- Directory of Tertiary District Hospitals, CHCs, PHCs, and Specialty Government Hospitals.
- Live bed availability chips for **General, ICU, Maternity, and Emergency** beds.
- Blood bank stock snapshot by blood group (`O+`, `A+`, `B+`, `AB+`, `O-`), specialty tags, and prominent `108` ambulance badge.
- Instant search by hospital name, zone, or specialty (e.g., Cardiology, NICU) plus hospital type filter.
- Officer-mode modal to update real-time bed counts per hospital.

## 4. End Users
- Patients and families checking emergency bed availability, specialties, and ambulance contacts.
- Hospital Administrators and Duty Medical Officers updating shift bed counts.
- Ambulance & Emergency Dispatch Coordinators routing urgent referrals.

## 5. Technical Flow
1. Module sums General and ICU beds live across `Officely.state.hospitals`.
2. User filters by specialty text or facility type (`Tertiary`, `CHC`, `PHC`, `Specialty`).
3. In Officer mode, "Update Bed Count" edits exact numeric bed counts in the modal.
4. Changes persist to `localStorage` and refresh KPI totals immediately.

```mermaid
flowchart LR
    U["End User (Citizen / Officer)"] --> UI["Officely SPA UI<br/>(#hospital-directory)"]
    UI --> MOD["Module Controller<br/>(js/modules-citizen.js)"]
    MOD --> STORE["State Store & Helpers<br/>(js/store.js)"]
    STORE --> LS[("localStorage Persistence<br/>officely_portal_state_v1")]
    STORE --> DOC["Printable Docs / QR / CSV<br/>(Optional Output)"]
```

---

### How to Launch This Module
- **Web (Localhost):** Open `http://localhost:8080/#hospital-directory`
- **Offline / File:** Open `index.html#hospital-directory` in any browser
- **Android APK:** Install `officely.apk`, open the sidebar menu, and tap module **#19**
