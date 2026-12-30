# Digital Certificate Application System

> Part of the **Officely — Unified Smart Government Office & E-Governance Suite** (Module #04 of 25)

## 1. Application Name
**Digital Certificate Application System**

## 2. Application ID
- **Module App ID:** `com.officely.egov.mod04`
- **Parent Android Package ID:** `com.officely.egov`
- **Portal Route:** `#certificate-applications`
- **Source Module:** [`js/modules-core.js`](../../js/modules-core.js)

## 3. Application Features
- Online applications for Income, Community, Residence/Domicile, Nativity, Non-Creamy Layer, and Senior Citizen certificates.
- Status filter bar and KPI cards tracking Total, Issued & Signed, Under Review, and Verified Ready certificates.
- Officer-mode workflow progression (`Submitted → Under Review → Verified → Issued`) assigning verifier name and SHA-256 style verification hash.
- Print-ready official certificate preview modal with seal, document metadata, and deterministic SVG QR verification code.
- CSV export of certificate ledger; issued certificates automatically become verifiable in Document Verification (#08).

## 4. End Users
- Students, job applicants, and residents applying for official government certificates.
- Tahsildars, Revenue Inspectors, and Verification Officers reviewing and issuing signed certificates.
- Educational institutions and employers verifying digital certificate authenticity.

## 5. Technical Flow
1. Applicant submits the certificate modal form; system creates record `CERT-2026-XXXX` in `Submitted` state.
2. Officer toggles to Officer Mode and advances the workflow through `Under Review → Verified → Issued`.
3. On verification/issuance, `Officely.genHash("CERT")` creates a unique verification hash.
4. Preview renders a print-optimized official certificate with QR code via `Officely.showOfficialDoc()`.

```mermaid
flowchart LR
    U["End User (Citizen / Officer)"] --> UI["Officely SPA UI<br/>(#certificate-applications)"]
    UI --> MOD["Module Controller<br/>(js/modules-core.js)"]
    MOD --> STORE["State Store & Helpers<br/>(js/store.js)"]
    STORE --> LS[("localStorage Persistence<br/>officely_portal_state_v1")]
    STORE --> DOC["Printable Docs / QR / CSV<br/>(Optional Output)"]
```

---

### How to Launch This Module
- **Web (Localhost):** Open `http://localhost:8080/#certificate-applications`
- **Offline / File:** Open `index.html#certificate-applications` in any browser
- **Android APK:** Install `officely.apk`, open the sidebar menu, and tap module **#04**
