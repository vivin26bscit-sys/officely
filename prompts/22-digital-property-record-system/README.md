# Digital Property Record System

> Part of the **Officely — Unified Smart Government Office & E-Governance Suite** (Module #22 of 25)

## 1. Application Name
**Digital Property Record System**

## 2. Application ID
- **Module App ID:** `com.officely.egov.mod22`
- **Parent Android Package ID:** `com.officely.egov`
- **Portal Route:** `#property-records`
- **Source Module:** [`js/modules-citizen.js`](../../js/modules-citizen.js)

## 3. Application Features
- Searchable urban property registry by Holding Number, Record ID, owner name, or address.
- Ownership chain display showing current and previous owners with transfer year.
- Built-up area, plot area/UDS, property type, zone, guideline valuation, and tax compliance status.
- One-click **Title Transfer Request** submission flagging pending transfer status.
- Print-ready **Urban Property Ownership & Valuation Extract** verified in Document Verification (#08).

## 4. End Users
- Homeowners, commercial property owners, and apartment buyers verifying holding records.
- Sub-Registrar & Municipal Assessment Staff tracking property transfers and tax status.
- Financial Institutions evaluating guideline valuations for mortgages.

## 5. Technical Flow
1. User searches `Officely.state.properties` by holding number, owner, or address.
2. Clicking "Transfer" sets `transferStatus = "Transfer Requested"` and persists to `localStorage`.
3. Extract button invokes `Officely.showOfficialDoc()` with valuation and ownership chain details.
4. Holding numbers resolve immediately in Module #08.

```mermaid
flowchart LR
    U["End User (Citizen / Officer)"] --> UI["Officely SPA UI<br/>(#property-records)"]
    UI --> MOD["Module Controller<br/>(js/modules-citizen.js)"]
    MOD --> STORE["State Store & Helpers<br/>(js/store.js)"]
    STORE --> LS[("localStorage Persistence<br/>officely_portal_state_v1")]
    STORE --> DOC["Printable Docs / QR / CSV<br/>(Optional Output)"]
```

---

### How to Launch This Module
- **Web (Localhost):** Open `http://localhost:8080/#property-records`
- **Offline / File:** Open `index.html#property-records` in any browser
- **Android APK:** Install `officely.apk`, open the sidebar menu, and tap module **#22**
