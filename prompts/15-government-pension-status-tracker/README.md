# Government Pension Status Tracker

> Part of the **Officely — Unified Smart Government Office & E-Governance Suite** (Module #15 of 25)

## 1. Application Name
**Government Pension Status Tracker**

## 2. Application ID
- **Module App ID:** `com.officely.egov.mod15`
- **Parent Android Package ID:** `com.officely.egov`
- **Portal Route:** `#pension-tracker`
- **Source Module:** [`js/modules-services.js`](../../js/modules-services.js)

## 3. Application Features
- Searchable tracker by PPO number, pensioner name, or scheme (Old Age, Widow, Disability, Retired Employee).
- KPI dashboard displaying Active Pensioners, Monthly Outlay, and Digital Life Certificate (DLC) actions needed.
- Masked bank account display, last credited date, next due date, and DLC status/expiry alerts.
- Modal **DBT Disbursement History** displaying monthly credited references.
- One-click **Renew DLC Now** button resuming pensions placed on hold for expired life certificates.

## 4. End Users
- Senior citizens, widows, differently-abled pensioners, and retired government employees.
- District Treasury & Pension Hub Officers monitoring monthly disbursements and DLC compliance.
- Bank Pension Cell Clerks checking PPO validity via Document Verification (#08).

## 5. Technical Flow
1. User searches PPO ID inside `Officely.state.pensions`.
2. Cards highlight DLC expiry (`Verified`, `Due Soon`, `Expired`) and payment status (`Active`, `On Hold`).
3. Clicking "Renew DLC Now" sets `dlcStatus = "Verified"`, extends expiry, reactivates pension, and logs activity.
4. DBT History button renders monthly treasury transfer references in a modal table.

```mermaid
flowchart LR
    U["End User (Citizen / Officer)"] --> UI["Officely SPA UI<br/>(#pension-tracker)"]
    UI --> MOD["Module Controller<br/>(js/modules-services.js)"]
    MOD --> STORE["State Store & Helpers<br/>(js/store.js)"]
    STORE --> LS[("localStorage Persistence<br/>officely_portal_state_v1")]
    STORE --> DOC["Printable Docs / QR / CSV<br/>(Optional Output)"]
```

---

### How to Launch This Module
- **Web (Localhost):** Open `http://localhost:8080/#pension-tracker`
- **Offline / File:** Open `index.html#pension-tracker` in any browser
- **Android APK:** Install `officely.apk`, open the sidebar menu, and tap module **#15**
