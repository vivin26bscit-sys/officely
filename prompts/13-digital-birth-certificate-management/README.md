# Digital Birth Certificate Management

> Part of the **Officely — Unified Smart Government Office & E-Governance Suite** (Module #13 of 25)

## 1. Application Name
**Digital Birth Certificate Management**

## 2. Application ID
- **Module App ID:** `com.officely.egov.mod13`
- **Parent Android Package ID:** `com.officely.egov`
- **Portal Route:** `#birth-certificate`
- **Source Module:** [`js/modules-services.js`](../../js/modules-services.js)

## 3. Application Features
- Digital birth registration ledger capturing child name, gender, DOB, parents, hospital/place of birth, and municipal ward.
- New Birth Registration modal generating official registration numbers (`BC-2026-XXXXX`).
- Officer-mode approval control switching provisional entries to `Issued` with SHA-256 verification hash.
- Print-ready official **Form 5 Digital Birth Certificate** with municipal seal and QR code.
- Automatic live registration in Document Verification (#08).

## 4. End Users
- Parents registering newborns and downloading verified digital birth certificates.
- Hospital Records Clerks & Municipal Registrars validating birth entries.
- School Admissions & Passport Officers verifying birth certificate authenticity.

## 5. Technical Flow
1. User submits newborn details via the Birth Registration modal.
2. Entry is saved to `Officely.state.birthCerts` in `Pending Verification` status.
3. In Officer mode, Registrar approves the record, assigning `Issued` status and verification hash.
4. Certificate preview prints Form 5 via `Officely.showOfficialDoc()` and is immediately searchable in `#document-verification`.

```mermaid
flowchart LR
    U["End User (Citizen / Officer)"] --> UI["Officely SPA UI<br/>(#birth-certificate)"]
    UI --> MOD["Module Controller<br/>(js/modules-services.js)"]
    MOD --> STORE["State Store & Helpers<br/>(js/store.js)"]
    STORE --> LS[("localStorage Persistence<br/>officely_portal_state_v1")]
    STORE --> DOC["Printable Docs / QR / CSV<br/>(Optional Output)"]
```

---

### How to Launch This Module
- **Web (Localhost):** Open `http://localhost:8080/#birth-certificate`
- **Offline / File:** Open `index.html#birth-certificate` in any browser
- **Android APK:** Install `officely.apk`, open the sidebar menu, and tap module **#13**
