# Public Feedback Collection System

> Part of the **Officely — Unified Smart Government Office & E-Governance Suite** (Module #20 of 25)

## 1. Application Name
**Public Feedback Collection System**

## 2. Application ID
- **Module App ID:** `com.officely.egov.mod20`
- **Parent Android Package ID:** `com.officely.egov`
- **Portal Route:** `#feedback-system`
- **Source Module:** [`js/modules-citizen.js`](../../js/modules-citizen.js)

## 3. Application Features
- Interactive 1–5 star rating picker tied to any government office, hospital, or digital service.
- Live average CSAT score badge displayed across both this module and the Executive Overview dashboard.
- Horizontal SVG bar chart visualizing rating distribution (5★ down to 1★).
- Recent feedback feed with citizen comments, timestamps, and Officer-mode **Post Reply** workflow.

## 4. End Users
- Citizens rating service quality, waiting times, and online portal usability.
- Office Heads & Municipal Commissioners monitoring CSAT trends and responding publicly.
- Quality Assurance Teams identifying departments requiring process improvements.

## 5. Technical Flow
1. Citizen chooses office/hospital, picks star rating (1–5), enters comment, and submits.
2. New record prepends to `Officely.state.feedbacks` and recalculates average CSAT and bar chart distribution.
3. In Officer mode, clicking "Post Reply" attaches an official response displayed under the citizen review.

```mermaid
flowchart LR
    U["End User (Citizen / Officer)"] --> UI["Officely SPA UI<br/>(#feedback-system)"]
    UI --> MOD["Module Controller<br/>(js/modules-citizen.js)"]
    MOD --> STORE["State Store & Helpers<br/>(js/store.js)"]
    STORE --> LS[("localStorage Persistence<br/>officely_portal_state_v1")]
    STORE --> DOC["Printable Docs / QR / CSV<br/>(Optional Output)"]
```

---

### How to Launch This Module
- **Web (Localhost):** Open `http://localhost:8080/#feedback-system`
- **Offline / File:** Open `index.html#feedback-system` in any browser
- **Android APK:** Install `officely.apk`, open the sidebar menu, and tap module **#20**
