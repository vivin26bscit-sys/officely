# Online Tax Payment Management System

> Part of the **Officely — Unified Smart Government Office & E-Governance Suite** (Module #10 of 25)

## 1. Application Name
**Online Tax Payment Management System**

## 2. Application ID
- **Module App ID:** `com.officely.egov.mod10`
- **Parent Android Package ID:** `com.officely.egov`
- **Portal Route:** `#tax-payment`
- **Source Module:** [`js/modules-services.js`](../../js/modules-services.js)

## 3. Application Features
- Unified billing for Property Tax, Professional Tax, Trade Licence Fee, Road Tax, and Municipal Cess.
- KPI cards showing Collected Revenue, Pending/Overdue Dues, and Overdue Accounts with late penalty calculation.
- Simulated online payment checkout supporting UPI, NetBanking, Debit/Credit Card, and NEFT/RTGS challan.
- Printable official Tax Demand Notice / Paid Receipt with QR code and SHA-256 style reference hash.
- Create new tax assessment entries, search/filter by status, and export ledger to CSV.

## 4. End Users
- Property owners, traders, salaried professionals, and vehicle owners paying statutory taxes online.
- Municipal Revenue Accountants reconciling collected taxes, pending dues, and overdue penalties.
- Auditors downloading structured CSV tax payment ledgers.

## 5. Technical Flow
1. Module loads `Officely.state.taxes` and computes revenue KPIs dynamically.
2. User filters unpaid or overdue assessments and clicks "Pay Now".
3. Checkout modal captures simulated payment mode and updates bill to `Paid` with date and mode.
4. Receipt button invokes `Officely.showOfficialDoc()` to generate a print-ready official receipt.

```mermaid
flowchart LR
    U["End User (Citizen / Officer)"] --> UI["Officely SPA UI<br/>(#tax-payment)"]
    UI --> MOD["Module Controller<br/>(js/modules-services.js)"]
    MOD --> STORE["State Store & Helpers<br/>(js/store.js)"]
    STORE --> LS[("localStorage Persistence<br/>officely_portal_state_v1")]
    STORE --> DOC["Printable Docs / QR / CSV<br/>(Optional Output)"]
```

---

### How to Launch This Module
- **Web (Localhost):** Open `http://localhost:8080/#tax-payment`
- **Offline / File:** Open `index.html#tax-payment` in any browser
- **Android APK:** Install `officely.apk`, open the sidebar menu, and tap module **#10**
