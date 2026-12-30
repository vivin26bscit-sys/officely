# Online Appointment Booking for Government Offices

> Part of the **Officely — Unified Smart Government Office & E-Governance Suite** (Module #06 of 25)

## 1. Application Name
**Online Appointment Booking for Government Offices**

## 2. Application ID
- **Module App ID:** `com.officely.egov.mod06`
- **Parent Android Package ID:** `com.officely.egov`
- **Portal Route:** `#appointment-booking`
- **Source Module:** [`js/modules-core.js`](../../js/modules-core.js)

## 3. Application Features
- Office selector populated live from the Government Office Directory (#01).
- Interactive time-slot grid (`09:30 AM` to `04:00 PM`) showing remaining slot capacity and disabling full slots.
- Automatic appointment ID (`APT-2026-XXX`) and queue token generation (`A-XXX`, `R-XXX`, etc.).
- Printable digital Appointment Entry Pass with QR code, date/slot, and visitor instructions.
- One-click Check In and Cancel actions updating slot availability dynamically.

## 4. End Users
- Citizens booking guaranteed time slots to avoid long queues at Collectorates, Taluk Offices, and RTOs.
- Front-desk Reception Staff checking in arriving visitors using queue tokens.
- Office Managers balancing daily citizen footfall across time windows.

## 5. Technical Flow
1. User selects an office, enters visitor details, chooses a date, and clicks an available slot button.
2. Capacity is calculated dynamically from non-cancelled bookings matching the slot.
3. On submit, a new booking and token are saved into `Officely.state.appointments`.
4. Entry Pass modal invokes `Officely.showOfficialDoc()` with QR code for printing or mobile display.

```mermaid
flowchart LR
    U["End User (Citizen / Officer)"] --> UI["Officely SPA UI<br/>(#appointment-booking)"]
    UI --> MOD["Module Controller<br/>(js/modules-core.js)"]
    MOD --> STORE["State Store & Helpers<br/>(js/store.js)"]
    STORE --> LS[("localStorage Persistence<br/>officely_portal_state_v1")]
    STORE --> DOC["Printable Docs / QR / CSV<br/>(Optional Output)"]
```

---

### How to Launch This Module
- **Web (Localhost):** Open `http://localhost:8080/#appointment-booking`
- **Offline / File:** Open `index.html#appointment-booking` in any browser
- **Android APK:** Install `officely.apk`, open the sidebar menu, and tap module **#06**
