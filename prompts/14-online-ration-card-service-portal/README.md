# Online Ration Card Service Portal

> Part of the **Officely — Unified Smart Government Office & E-Governance Suite** (Module #14 of 25)

## 1. Application Name
**Online Ration Card Service Portal**

## 2. Application ID
- **Module App ID:** `com.officely.egov.mod14`
- **Parent Android Package ID:** `com.officely.egov`
- **Portal Route:** `#ration-card`
- **Source Module:** [`js/modules-services.js`](../../js/modules-services.js)

## 3. Application Features
- Searchable Public Distribution System (PDS) card portal supporting `PHH`, `AAY`, and `NPHH` card categories.
- Visual monthly entitlement progress bars tracking drawn vs. eligible quotas for **Rice, Wheat, Sugar, and Cooking Oil**.
- Inline **Add Family Member** workflow that appends members and automatically recalculates monthly rice quota.
- Apply for a new Smart Ration Card with address and category selection.
- Print-ready Smart Family Ration Card preview with QR code; linked live to Document Verification (#08).

## 4. End Users
- Households tracking monthly PDS food grain entitlements and family member lists.
- Fair Price Shop (PDS) Operators verifying card category and quota balances.
- Civil Supplies Officers approving new card and member-addition applications.

## 5. Technical Flow
1. Portal loads and filters `Officely.state.rationCards` by card number, holder name, or type.
2. Progress bars calculate percentage ratios for each commodity (`drawn / quota`).
3. Adding a family member pushes the entry into `card.members` and increments `riceQuota` by 5 kg.
4. Smart Card preview generates a printable verified card with Fair Price Shop code.

```mermaid
flowchart LR
    U["End User (Citizen / Officer)"] --> UI["Officely SPA UI<br/>(#ration-card)"]
    UI --> MOD["Module Controller<br/>(js/modules-services.js)"]
    MOD --> STORE["State Store & Helpers<br/>(js/store.js)"]
    STORE --> LS[("localStorage Persistence<br/>officely_portal_state_v1")]
    STORE --> DOC["Printable Docs / QR / CSV<br/>(Optional Output)"]
```

---

### How to Launch This Module
- **Web (Localhost):** Open `http://localhost:8080/#ration-card`
- **Offline / File:** Open `index.html#ration-card` in any browser
- **Android APK:** Install `officely.apk`, open the sidebar menu, and tap module **#14**
