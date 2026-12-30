# Digital Document Verification System

> Part of the **Officely — Unified Smart Government Office & E-Governance Suite** (Module #08 of 25)

## 1. Application Name
**Digital Document Verification System**

## 2. Application ID
- **Module App ID:** `com.officely.egov.mod08`
- **Parent Android Package ID:** `com.officely.egov`
- **Portal Route:** `#document-verification`
- **Source Module:** [`js/modules-core.js`](../../js/modules-core.js)

## 3. Application Features
- Unified cross-module authenticity verification engine scanning **7 live registries**: Digital Certificates, Birth Certificates, Land Patta, Property Records, Driving Licences, Ration Cards, and Pensions.
- Lookup by Document ID, Patta Number, Holding Number, or SHA-256 verification hash.
- Sample ID chips for instant testing plus clear green/red verification result banners.
- Displays issuer authority, holder/owner name, current status, hash token, and verification QR code.
- Live registry ledger summarizing total, verified/issued, and pending record counts across modules.

## 4. End Users
- Employers, universities, banks, and legal agencies verifying government-issued credentials.
- Government officers validating applicant documents before approving new benefits or licences.
- Citizens confirming that their issued digital certificates are active and tamper-free.

## 5. Technical Flow
1. User enters an ID or hash and clicks "Verify Authenticity".
2. `Officely.verifyLookup(query)` normalizes the input and searches 7 arrays in `Officely.state`.
3. If matched, returns standardized record metadata rendered in a verified card with SVG QR code.
4. If unmatched, displays an explicit invalid/unverified warning state.

```mermaid
flowchart LR
    U["End User (Citizen / Officer)"] --> UI["Officely SPA UI<br/>(#document-verification)"]
    UI --> MOD["Module Controller<br/>(js/modules-core.js)"]
    MOD --> STORE["State Store & Helpers<br/>(js/store.js)"]
    STORE --> LS[("localStorage Persistence<br/>officely_portal_state_v1")]
    STORE --> DOC["Printable Docs / QR / CSV<br/>(Optional Output)"]
```

---

### How to Launch This Module
- **Web (Localhost):** Open `http://localhost:8080/#document-verification`
- **Offline / File:** Open `index.html#document-verification` in any browser
- **Android APK:** Install `officely.apk`, open the sidebar menu, and tap module **#08**
