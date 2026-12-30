# Public Grievance Registration System

> Part of the **Officely — Unified Smart Government Office & E-Governance Suite** (Module #03 of 25)

## 1. Application Name
**Public Grievance Registration System**

## 2. Application ID
- **Module App ID:** `com.officely.egov.mod03`
- **Parent Android Package ID:** `com.officely.egov`
- **Portal Route:** `#grievance-registration`
- **Source Module:** [`js/modules-core.js`](../../js/modules-core.js)

## 3. Application Features
- Structured grievance filing form capturing citizen name, mobile, department, priority (Low/Medium/High), category, ward/location, subject, and description.
- Automatic unique ticket ID generation (`GRV-2026-XXXX`) with timestamped initial timeline entry.
- Live grievance register showing active vs. total tickets, priority badges, and status indicators.
- Officer-mode quick Resolve action and one-click navigation into Complaint Tracking (#07).
- CSV export of all registered grievances for administrative reporting.

## 4. End Users
- Citizens reporting civic, revenue, transport, water, health, or ration distribution problems.
- Department Grievance Officers reviewing incoming priority tickets and assigning resolution teams.
- District Collectorate Monitoring Staff auditing SLA compliance and open ticket counts.

## 5. Technical Flow
1. Citizen fills out and submits the validated grievance form.
2. System generates ticket ID `GRV-2026-XXXX`, appends an initial `Registered` event to the ticket timeline, and prepends it to `Officely.state.grievances`.
3. Activity feed records the filing and persists state to `localStorage`.
4. Clicking "Track" sets `Officely.tempQuery` and routes straight to `#complaint-tracking`.

```mermaid
flowchart LR
    U["End User (Citizen / Officer)"] --> UI["Officely SPA UI<br/>(#grievance-registration)"]
    UI --> MOD["Module Controller<br/>(js/modules-core.js)"]
    MOD --> STORE["State Store & Helpers<br/>(js/store.js)"]
    STORE --> LS[("localStorage Persistence<br/>officely_portal_state_v1")]
    STORE --> DOC["Printable Docs / QR / CSV<br/>(Optional Output)"]
```

---

### How to Launch This Module
- **Web (Localhost):** Open `http://localhost:8080/#grievance-registration`
- **Offline / File:** Open `index.html#grievance-registration` in any browser
- **Android APK:** Install `officely.apk`, open the sidebar menu, and tap module **#03**
