# Online Water Tax Payment Portal

> Part of the **Officely — Unified Smart Government Office & E-Governance Suite** (Module #21 of 25)

## 1. Application Name
**Online Water Tax Payment Portal**

## 2. Application ID
- **Module App ID:** `com.officely.egov.mod21`
- **Parent Android Package ID:** `com.officely.egov`
- **Portal Route:** `#water-tax`
- **Source Module:** [`js/modules-citizen.js`](../../js/modules-citizen.js)

## 3. Application Features
- 6-month water consumption SVG column chart measured in kilolitres (KL).
- Interactive **Water Tariff Slab Calculator** slider estimating monthly bill live (0–15 KL, 16–30 KL, 31+ KL tiers + base meter charge).
- Consumer bill table showing Consumer ID, meter reading, due/overdue status, and amount.
- Instant simulated bill payment and print-ready Water Tax Receipt with QR code.
- Shortcut to report pipe leaks or disruptions via Service Requests (#11).

## 4. End Users
- Domestic and commercial water consumers monitoring usage and paying monthly bills online.
- Water Board Engineers & Billing Staff reviewing consumption trends and unpaid accounts.
- Citizens reporting leaks or service interruptions.

## 5. Technical Flow
1. Chart renders `history` KL readings via `Officely.columnChartSvg()`.
2. Dragging the tariff calculator slider recomputes progressive slab pricing immediately.
3. Paying a bill marks it `Paid`, records payment date, logs activity, and updates Executive Overview revenue totals.
4. Receipt button opens a printable Water Supply & Tax Receipt modal.

```mermaid
flowchart LR
    U["End User (Citizen / Officer)"] --> UI["Officely SPA UI<br/>(#water-tax)"]
    UI --> MOD["Module Controller<br/>(js/modules-citizen.js)"]
    MOD --> STORE["State Store & Helpers<br/>(js/store.js)"]
    STORE --> LS[("localStorage Persistence<br/>officely_portal_state_v1")]
    STORE --> DOC["Printable Docs / QR / CSV<br/>(Optional Output)"]
```

---

### How to Launch This Module
- **Web (Localhost):** Open `http://localhost:8080/#water-tax`
- **Offline / File:** Open `index.html#water-tax` in any browser
- **Android APK:** Install `officely.apk`, open the sidebar menu, and tap module **#21**
