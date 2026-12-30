# Public Service Request Management

> Part of the **Officely — Unified Smart Government Office & E-Governance Suite** (Module #11 of 25)

## 1. Application Name
**Public Service Request Management**

## 2. Application ID
- **Module App ID:** `com.officely.egov.mod11`
- **Parent Android Package ID:** `com.officely.egov`
- **Portal Route:** `#service-requests`
- **Source Module:** [`js/modules-services.js`](../../js/modules-services.js)

## 3. Application Features
- Civic maintenance portal for Streetlight Repair, Road Pothole Patch, Garbage Pickup Miss, Storm Drain Desilting, Tree Branch Trimming, and Public Toilet Sanitation.
- Priority-based SLA hour assignments (e.g., 24h High, 48h Medium) and ward/location tracking.
- One-click workflow advancement (`Open → Assigned → In Progress → Completed`) with automatic squad assignment.
- KPI summary cards for Total, Active/Assigned, and Completed civic requests.
- Modal submission form generating unique request IDs (`PSR-2026-XXX`).

## 4. End Users
- Residents and Resident Welfare Associations reporting neighborhood infrastructure issues.
- Municipal Engineers and Field Squad Supervisors assigning and closing maintenance jobs.
- Ward Councillors tracking civic responsiveness across wards.

## 5. Technical Flow
1. Citizen submits a new civic service request with type, priority, ward, and landmark.
2. Record enters `Officely.state.serviceRequests` in `Open` state with SLA calculated from priority.
3. Officers advance the job through `Assigned → In Progress → Completed`.
4. KPI metrics recalculate automatically and persist in `localStorage`.

```mermaid
flowchart LR
    U["End User (Citizen / Officer)"] --> UI["Officely SPA UI<br/>(#service-requests)"]
    UI --> MOD["Module Controller<br/>(js/modules-services.js)"]
    MOD --> STORE["State Store & Helpers<br/>(js/store.js)"]
    STORE --> LS[("localStorage Persistence<br/>officely_portal_state_v1")]
    STORE --> DOC["Printable Docs / QR / CSV<br/>(Optional Output)"]
```

---

### How to Launch This Module
- **Web (Localhost):** Open `http://localhost:8080/#service-requests`
- **Offline / File:** Open `index.html#service-requests` in any browser
- **Android APK:** Install `officely.apk`, open the sidebar menu, and tap module **#11**
