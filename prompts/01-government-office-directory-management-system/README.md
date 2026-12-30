# Government Office Directory Management System

> Part of the **Officely — Unified Smart Government Office & E-Governance Suite** (Module #01 of 25)

## 1. Application Name
**Government Office Directory Management System**

## 2. Application ID
- **Module App ID:** `com.officely.egov.mod01`
- **Parent Android Package ID:** `com.officely.egov`
- **Portal Route:** `#office-directory`
- **Source Module:** [`js/modules-core.js`](../../js/modules-core.js)

## 3. Application Features
- Master searchable directory of Collectorates, Taluk Offices, Municipal Corporations, RTOs, Sub-Registrars, Civil Supplies, Treasury Hubs, and e-Sevai Centres.
- Real-time filtering by civic zone (Central, North, South, East, West) and office category with KPI counters.
- Detailed modal displaying head officer, contact phone/email, working hours, active counter count, address, pincode, and available services.
- Add new government offices and export the filtered directory to CSV; Officer mode unlocks delete controls.
- Direct one-click shortcuts to Appointment Booking (#06) and Office Locator Map (#12).

## 4. End Users
- Citizens seeking accurate office addresses, hours, phone numbers, and service availability before visiting.
- Government Administrative Officers managing branch listings, counter capacity, and public contact records.
- Helpdesk & e-Sevai Operators routing walk-in inquiries to the correct department office.

## 5. Technical Flow
1. User opens module `#office-directory` from the sidebar or Executive Overview.
2. State store (`js/store.js`) loads persisted office records from `localStorage` (`officely_portal_state_v1`) seeded by `js/data.js`.
3. User searches or filters by zone/category; UI updates instantly while keeping search input focus.
4. Adding or deleting an office validates inputs, updates `Officely.state.offices`, logs activity, and persists to `localStorage`.
5. CSV export serializes the filtered office array into a downloadable file.

```mermaid
flowchart LR
    U["End User (Citizen / Officer)"] --> UI["Officely SPA UI<br/>(#office-directory)"]
    UI --> MOD["Module Controller<br/>(js/modules-core.js)"]
    MOD --> STORE["State Store & Helpers<br/>(js/store.js)"]
    STORE --> LS[("localStorage Persistence<br/>officely_portal_state_v1")]
    STORE --> DOC["Printable Docs / QR / CSV<br/>(Optional Output)"]
```

---

### How to Launch This Module
- **Web (Localhost):** Open `http://localhost:8080/#office-directory`
- **Offline / File:** Open `index.html#office-directory` in any browser
- **Android APK:** Install `officely.apk`, open the sidebar menu, and tap module **#01**
