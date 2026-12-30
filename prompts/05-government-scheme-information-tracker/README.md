# Government Scheme Information Tracker

> Part of the **Officely — Unified Smart Government Office & E-Governance Suite** (Module #05 of 25)

## 1. Application Name
**Government Scheme Information Tracker**

## 2. Application ID
- **Module App ID:** `com.officely.egov.mod05`
- **Parent Android Package ID:** `com.officely.egov`
- **Portal Route:** `#scheme-tracker`
- **Source Module:** [`js/modules-core.js`](../../js/modules-core.js)

## 3. Application Features
- Central and State government scheme directory covering Agriculture, Education, Housing, Social Welfare, Employment, and Healthcare.
- Interactive **Eligibility Checker** filtering schemes by citizen age, annual family income, and occupation.
- One-click scheme bookmarking (`★ Saved`) with dedicated Saved filter count.
- Live applicant counters, deadline/status badges (`Open`, `Closing Soon`), and benefit amount highlights.
- Track / register interest action that increments live applicant counts and logs system activity.

## 4. End Users
- Citizens, farmers, students, women entrepreneurs, and senior citizens discovering schemes they qualify for.
- Welfare Awareness Volunteers assisting rural and urban families with eligibility screening.
- Policy & Social Welfare Officers tracking scheme popularity and approaching deadlines.

## 5. Technical Flow
1. User loads `#scheme-tracker` and filters by level (`All`, `Central`, `State`) or saved bookmarks.
2. Opening the Eligibility Checker captures age, income, and occupation into an active filter object.
3. Schemes are evaluated against `maxIncome`, `minAge..maxAge`, and `occupation` criteria.
4. Bookmarking or applying updates `Officely.state.schemes` and persists immediately to `localStorage`.

```mermaid
flowchart LR
    U["End User (Citizen / Officer)"] --> UI["Officely SPA UI<br/>(#scheme-tracker)"]
    UI --> MOD["Module Controller<br/>(js/modules-core.js)"]
    MOD --> STORE["State Store & Helpers<br/>(js/store.js)"]
    STORE --> LS[("localStorage Persistence<br/>officely_portal_state_v1")]
    STORE --> DOC["Printable Docs / QR / CSV<br/>(Optional Output)"]
```

---

### How to Launch This Module
- **Web (Localhost):** Open `http://localhost:8080/#scheme-tracker`
- **Offline / File:** Open `index.html#scheme-tracker` in any browser
- **Android APK:** Install `officely.apk`, open the sidebar menu, and tap module **#05**
