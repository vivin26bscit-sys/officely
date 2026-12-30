# Smart Government Office Management System

> Part of the **Officely — Unified Smart Government Office & E-Governance Suite** (Module #25 of 25)

## 1. Application Name
**Smart Government Office Management System**

## 2. Application ID
- **Module App ID:** `com.officely.egov.mod25`
- **Parent Android Package ID:** `com.officely.egov`
- **Portal Route:** `#smart-office`
- **Source Module:** [`js/modules-citizen.js`](../../js/modules-citizen.js)

## 3. Application Features
- Unified executive command suite combining 4 smart administration tools.
- **Live Token & Counter Board**: monitor active desks, waiting counts, and trigger `Call Next Token` live.
- **Staff Attendance KPIs**: track present, on-field, on-leave, and overall attendance percentage.
- **Paperless e-File Tracker**: route new digital dak/files across wings and approve pending signatures.
- **Meeting Rooms & Halls**: live room availability with one-click Reserve / Release toggles.

## 4. End Users
- District Collectors, Municipal Commissioners, and Office Superintendents overseeing daily operations.
- Counter Officers calling citizen queue tokens in real time.
- Department Clerks routing paperless inter-office e-Files and reserving conference halls.

## 5. Technical Flow
1. Suite loads `Officely.state.smartOffice` (`counters`, `eFiles`, `rooms`, `attendance`).
2. Tabbed UI switches between Live Queue Board, e-File Tracker, and Meeting Rooms.
3. Calling next token increments the counter token number and decrements waiting count; approving an e-file updates status and timestamp; toggling a room reserves or releases capacity.
4. All smart-office state persists automatically in `localStorage`.

```mermaid
flowchart LR
    U["End User (Citizen / Officer)"] --> UI["Officely SPA UI<br/>(#smart-office)"]
    UI --> MOD["Module Controller<br/>(js/modules-citizen.js)"]
    MOD --> STORE["State Store & Helpers<br/>(js/store.js)"]
    STORE --> LS[("localStorage Persistence<br/>officely_portal_state_v1")]
    STORE --> DOC["Printable Docs / QR / CSV<br/>(Optional Output)"]
```

---

### How to Launch This Module
- **Web (Localhost):** Open `http://localhost:8080/#smart-office`
- **Offline / File:** Open `index.html#smart-office` in any browser
- **Android APK:** Install `officely.apk`, open the sidebar menu, and tap module **#25**
