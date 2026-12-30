# Public Complaint Tracking Application

> Part of the **Officely — Unified Smart Government Office & E-Governance Suite** (Module #07 of 25)

## 1. Application Name
**Public Complaint Tracking Application**

## 2. Application ID
- **Module App ID:** `com.officely.egov.mod07`
- **Parent Android Package ID:** `com.officely.egov`
- **Portal Route:** `#complaint-tracking`
- **Source Module:** [`js/modules-core.js`](../../js/modules-core.js)

## 3. Application Features
- Instant ticket lookup by ID (`GRV-2026-XXXX`) with quick-pick chips for active complaints.
- Visual 5-stage resolution timeline (`Registered → Assigned → Field Inspection → Action Taken → Resolved`).
- Full ticket details displaying citizen info, assigned officer, department, location, and SLA ETA.
- One-click **Escalate Complaint**, **Mark Resolved**, and **Add Follow-up Remark** controls.
- Seamless handoff from Public Grievance Registration (#03) and Global Search (`Ctrl+K`).

## 4. End Users
- Citizens checking live progress and follow-up remarks on submitted grievances.
- Department Heads monitoring escalated issues needing immediate intervention.
- Call-centre & Public Relations Officers answering status inquiry calls.

## 5. Technical Flow
1. User enters a ticket ID or clicks a quick-select pill (or arrives from `#grievance-registration`).
2. App finds the matching record inside `Officely.state.grievances`.
3. Timeline maps completed stages, highlights the current stage, and lists any extra follow-up remarks.
4. Escalation, remark, or resolution actions append timestamped audit entries and persist state.

```mermaid
flowchart LR
    U["End User (Citizen / Officer)"] --> UI["Officely SPA UI<br/>(#complaint-tracking)"]
    UI --> MOD["Module Controller<br/>(js/modules-core.js)"]
    MOD --> STORE["State Store & Helpers<br/>(js/store.js)"]
    STORE --> LS[("localStorage Persistence<br/>officely_portal_state_v1")]
    STORE --> DOC["Printable Docs / QR / CSV<br/>(Optional Output)"]
```

---

### How to Launch This Module
- **Web (Localhost):** Open `http://localhost:8080/#complaint-tracking`
- **Offline / File:** Open `index.html#complaint-tracking` in any browser
- **Android APK:** Install `officely.apk`, open the sidebar menu, and tap module **#07**
