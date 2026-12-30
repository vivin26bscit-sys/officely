# Government Employee Directory

> Part of the **Officely — Unified Smart Government Office & E-Governance Suite** (Module #09 of 25)

## 1. Application Name
**Government Employee Directory**

## 2. Application ID
- **Module App ID:** `com.officely.egov.mod09`
- **Parent Android Package ID:** `com.officely.egov`
- **Portal Route:** `#employee-directory`
- **Source Module:** [`js/modules-core.js`](../../js/modules-core.js)

## 3. Application Features
- Searchable directory of public officials with Employee ID, designation, department, assigned office, phone, intercom extension, and email.
- Department filter dropdown and live duty status badges (`On Duty`, `In Meeting`, `On Field`, `On Leave`).
- Officer-mode inline dropdown to update any employee’s duty status in real time.
- Modal form to add new employees to the directory and export full staff list to CSV.

## 4. End Users
- Citizens finding the right official contact or intercom extension for their work.
- Government staff collaborating internally across Collectorate, Revenue, Health, and Municipal offices.
- HR & Office Administrators maintaining active duty rosters and staff directories.

## 5. Technical Flow
1. Directory loads `Officely.state.employees` and derives department filter options dynamically.
2. Typing in the search box filters across name, ID, designation, and office while preserving input focus.
3. In Officer mode, changing a status select updates the employee record and writes to `localStorage`.
4. New employees added via modal are immediately searchable and included in CSV exports.

```mermaid
flowchart LR
    U["End User (Citizen / Officer)"] --> UI["Officely SPA UI<br/>(#employee-directory)"]
    UI --> MOD["Module Controller<br/>(js/modules-core.js)"]
    MOD --> STORE["State Store & Helpers<br/>(js/store.js)"]
    STORE --> LS[("localStorage Persistence<br/>officely_portal_state_v1")]
    STORE --> DOC["Printable Docs / QR / CSV<br/>(Optional Output)"]
```

---

### How to Launch This Module
- **Web (Localhost):** Open `http://localhost:8080/#employee-directory`
- **Offline / File:** Open `index.html#employee-directory` in any browser
- **Android APK:** Install `officely.apk`, open the sidebar menu, and tap module **#09**
