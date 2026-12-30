# Government Office Location Finder

> Part of the **Officely — Unified Smart Government Office & E-Governance Suite** (Module #12 of 25)

## 1. Application Name
**Government Office Location Finder**

## 2. Application ID
- **Module App ID:** `com.officely.egov.mod12`
- **Parent Android Package ID:** `com.officely.egov`
- **Portal Route:** `#office-finder`
- **Source Module:** [`js/modules-services.js`](../../js/modules-services.js)

## 3. Application Features
- Interactive zero-dependency SVG district map displaying color-coded pins for every government office.
- Zone filter buttons (`All`, `Central`, `North`, `South`, `East`, `West`) dynamically focusing the map and list.
- Click any map pin or list item to inspect address, pincode, working hours, Open Now badge, active counters, and estimated distance from the civic hub.
- Step-by-step route directions modal with estimated road travel time and accessibility notes.
- Direct button to book an appointment slot at the selected office.

## 4. End Users
- Citizens and visitors locating the nearest Taluk Office, RTO, Sub-Registrar, or e-Sevai centre.
- Senior citizens and differently-abled visitors checking gate accessibility and operating hours.
- Field officers navigating between district branch offices.

## 5. Technical Flow
1. Map reads coordinates `(x, y)` directly from `Officely.state.offices` (including newly added offices from #01).
2. `Officely.officeMapSvg()` renders arterial roads, zone overlays, and interactive clickable pins.
3. Selecting a zone or pin updates the detail card and distance calculation (`Math.hypot`).
4. Directions button opens a structured timeline modal showing route guidance.

```mermaid
flowchart LR
    U["End User (Citizen / Officer)"] --> UI["Officely SPA UI<br/>(#office-finder)"]
    UI --> MOD["Module Controller<br/>(js/modules-services.js)"]
    MOD --> STORE["State Store & Helpers<br/>(js/store.js)"]
    STORE --> LS[("localStorage Persistence<br/>officely_portal_state_v1")]
    STORE --> DOC["Printable Docs / QR / CSV<br/>(Optional Output)"]
```

---

### How to Launch This Module
- **Web (Localhost):** Open `http://localhost:8080/#office-finder`
- **Offline / File:** Open `index.html#office-finder` in any browser
- **Android APK:** Install `officely.apk`, open the sidebar menu, and tap module **#12**
