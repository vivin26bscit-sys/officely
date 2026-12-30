# Digital Land Record Management

> Part of the **Officely — Unified Smart Government Office & E-Governance Suite** (Module #17 of 25)

## 1. Application Name
**Digital Land Record Management**

## 2. Application ID
- **Module App ID:** `com.officely.egov.mod17`
- **Parent Android Package ID:** `com.officely.egov`
- **Portal Route:** `#land-records`
- **Source Module:** [`js/modules-services.js`](../../js/modules-services.js)

## 3. Application Features
- Searchable land registry by Survey Number, Patta/Khata Number, village, or owner name.
- Displays extent/area, land classification (Agricultural, Commercial, Residential), guideline valuation, encumbrance status, and mutation status.
- Submit new **Land Mutation / Ownership Update** requests directly through a modal form.
- Print-ready **Digital Patta / Chitta Extract** with clear/encumbrance seal, verification hash, and QR code.
- Instant cross-module verification in Document Verification (#08) via Record ID or Patta No.

## 4. End Users
- Landowners, buyers, farmers, and real-estate professionals checking land titles and encumbrances.
- Village Administrative Officers (VAOs) and Tahsildars processing land mutations.
- Banks and legal counsel verifying collateral property titles.

## 5. Technical Flow
1. User queries `Officely.state.landRecords` by Survey No., Patta No., village, or owner.
2. Encumbrance and mutation statuses are clearly color-coded.
3. Mutation submissions create a `Mutation Pending` entry stored in `localStorage`.
4. Patta Extract invokes `Officely.showOfficialDoc()` generating a printable official extract with QR.

```mermaid
flowchart LR
    U["End User (Citizen / Officer)"] --> UI["Officely SPA UI<br/>(#land-records)"]
    UI --> MOD["Module Controller<br/>(js/modules-services.js)"]
    MOD --> STORE["State Store & Helpers<br/>(js/store.js)"]
    STORE --> LS[("localStorage Persistence<br/>officely_portal_state_v1")]
    STORE --> DOC["Printable Docs / QR / CSV<br/>(Optional Output)"]
```

---

### How to Launch This Module
- **Web (Localhost):** Open `http://localhost:8080/#land-records`
- **Offline / File:** Open `index.html#land-records` in any browser
- **Android APK:** Install `officely.apk`, open the sidebar menu, and tap module **#17**
