# Public Welfare Scheme Management

> Part of the **Officely — Unified Smart Government Office & E-Governance Suite** (Module #16 of 25)

## 1. Application Name
**Public Welfare Scheme Management**

## 2. Application ID
- **Module App ID:** `com.officely.egov.mod16`
- **Parent Android Package ID:** `com.officely.egov`
- **Portal Route:** `#welfare-management`
- **Source Module:** [`js/modules-services.js`](../../js/modules-services.js)

## 3. Application Features
- Executive KPI summary showing Total Budget Allocation, Budget Utilized %, and Active Beneficiaries.
- Welfare program cards with visual budget utilization progress bars and target vs. enrolled counters.
- Live **DBT Beneficiary Disbursement Queue** listing grant amounts and transfer status.
- One-click **Release DBT** approval action updating status to `Disbursed` with date stamp.
- Modal enrollment form to register new beneficiaries directly into any welfare program.

## 4. End Users
- District Welfare Officers managing scheme budgets and approving Direct Benefit Transfers (DBT).
- Treasury Accountants monitoring utilization caps across programs.
- Citizens and social workers verifying beneficiary enrollment and grant release status.

## 5. Technical Flow
1. Module aggregates `budget`, `utilized`, and `enrolled` across `Officely.state.welfarePrograms`.
2. Enrolling a new beneficiary adds a row to `welfareBeneficiaries` and increments the program enrollment counter.
3. Clicking "Release DBT" transitions status to `Disbursed` and persists the updated date.
4. Progress bars reflect live budget capacity thresholds (`warning` when > 85%).

```mermaid
flowchart LR
    U["End User (Citizen / Officer)"] --> UI["Officely SPA UI<br/>(#welfare-management)"]
    UI --> MOD["Module Controller<br/>(js/modules-services.js)"]
    MOD --> STORE["State Store & Helpers<br/>(js/store.js)"]
    STORE --> LS[("localStorage Persistence<br/>officely_portal_state_v1")]
    STORE --> DOC["Printable Docs / QR / CSV<br/>(Optional Output)"]
```

---

### How to Launch This Module
- **Web (Localhost):** Open `http://localhost:8080/#welfare-management`
- **Offline / File:** Open `index.html#welfare-management` in any browser
- **Android APK:** Install `officely.apk`, open the sidebar menu, and tap module **#16**
