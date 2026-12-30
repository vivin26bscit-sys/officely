# Officely — Smart Government Office & E-Governance Management System

**Officely** is a unified, zero-dependency, responsive web portal that brings **25 citizen service, directory, verification, tax, record, welfare, and smart office administration systems** into a single cohesive platform.

It runs instantly in any modern browser (including offline via `file://`, local server, or GitHub Pages), persists all changes in `localStorage`, supports **Citizen** and **Officer (Admin)** modes, includes **Light & Dark themes**, **Global Search (`Ctrl+K` / `⌘K`)**, **CSV/JSON export**, and **print-ready digital certificates & payment receipts** with deterministic QR verification codes.

---

## Included 25 Integrated Systems

| # | Module | Key Capabilities |
|---|--------|------------------|
| 01 | **Government Office Directory Management System** | Search, filter by zone/type, add/delete offices, view hours/contacts/counters, CSV export |
| 02 | **Online Government Service Information Portal** | Service catalog with fees, SLA timelines, eligibility, required document checklists, direct Apply links |
| 03 | **Public Grievance Registration System** | File grievances with department routing & priority, instant `GRV-2026-XXXX` ticket generation |
| 04 | **Digital Certificate Application System** | Income, Community, Residence, Nativity, Senior Citizen certificates; approval workflow & printable copy |
| 05 | **Government Scheme Information Tracker** | Central/State schemes, interactive **Eligibility Checker**, bookmarks, deadline tracking |
| 06 | **Online Appointment Booking for Government Offices** | Time-slot grid with live capacity tracking, queue token generator, printable appointment pass, check-in |
| 07 | **Public Complaint Tracking Application** | Track tickets with visual multi-step timeline, escalation, follow-up remarks, resolution workflow |
| 08 | **Digital Document Verification System** | Live cross-module verification across Certificates, Birth Registry, Land Patta, Property, DL, Ration & Pension IDs |
| 09 | **Government Employee Directory** | Searchable official directory, intercom extensions, duty status updates (Officer mode), add staff |
| 10 | **Online Tax Payment Management System** | Property, Professional, Trade Licence & Road tax billing, simulated payment checkout, printable receipts |
| 11 | **Public Service Request Management** | Civic maintenance requests (streetlights, roads, garbage, drainage) with SLA and status progression |
| 12 | **Government Office Location Finder** | Interactive SVG district map with clickable zone-filtered pins, distance estimator & route directions |
| 13 | **Digital Birth Certificate Management** | Birth registration ledger, verification approval, printable Form 5 digital birth certificate |
| 14 | **Online Ration Card Service Portal** | Family card lookup, monthly PDS quota progress bars (Rice/Wheat/Sugar/Oil), add member, smart card print |
| 15 | **Government Pension Status Tracker** | PPO lookup, monthly DBT history modal, Digital Life Certificate (DLC) expiry & one-click renewal |
| 16 | **Public Welfare Scheme Management** | Budget utilization progress bars, beneficiary enrollment, DBT disbursement approval queue |
| 17 | **Digital Land Record Management** | Survey/Patta/Chitta lookup, encumbrance status, mutation requests, printable land extract |
| 18 | **Online Driving Licence Application** | LL/DL applications, vehicle class & test slot booking, road-sign readiness quiz, printable DL preview |
| 19 | **Government Hospital Directory** | Live bed availability (General/ICU/Maternity/ER), blood bank stock, ambulance contacts, bed updates |
| 20 | **Public Feedback Collection System** | 1–5 star ratings, satisfaction distribution bar chart, CSAT score, officer response publishing |
| 21 | **Online Water Tax Payment Portal** | 6-month consumption column chart, interactive tariff slab calculator, bill payments & receipts |
| 22 | **Digital Property Record System** | Holding lookup, ownership chain, guideline valuation, title transfer requests, printable extract |
| 23 | **Government Job Notification Portal** | Active recruitments, qualification & vacancy details, online application submission & tracker |
| 24 | **Online Scholarship Application Tracker** | 4-stage pipeline tracker (Submitted → Institution → District → DBT Disbursed), apply online |
| 25 | **Smart Government Office Management System** | Live counter token board (`Call Next`), staff attendance KPIs, paperless e-file tracker & room bookings |

---

## Project Structure

```text
officely/
├── index.html              # SPA shell, navigation sidebar, modals & command palette
├── package.json            # Optional scripts (start, verify)
├── README.md               # Documentation
├── css/
│   └── styles.css          # Civic design system (light/dark themes, responsive, print CSS)
└── js/
    ├── icons.js            # Crisp inline SVG icon library
    ├── data.js             # Registry of all 25 modules & rich seeded demo data
    ├── store.js            # localStorage store, CRUD helpers, QR SVG, printable docs, verification engine
    ├── charts.js           # SVG bar/column/donut charts & interactive vector district map
    ├── modules-core.js     # Modules #01–#09
    ├── modules-services.js # Modules #10–#17
    ├── modules-citizen.js  # Modules #18–#25
    └── app.js              # Executive Overview dashboard, router, command palette, theme & role switcher
```

---

## Getting Started

### Option 1 — Open Directly
Open `index.html` in any modern web browser. No installation or build step is required.

### Option 2 — Local Web Server
```bash
npm start
# or
python3 -m http.server 8080
```
Then visit `http://localhost:8080`.

### Option 3 — Automated Verification
```bash
npm run verify
```

---

## Key Features
- **Citizen / Officer Mode Toggle** in the bottom-left sidebar unlocks approval, resolution, bed update, employee status, and issuance controls.
- **Global Search (`Ctrl+K` / `⌘K`)** searches across all 25 modules and live records by ID or keyword.
- **Printable Official Documents**: Certificates, birth certificates, ration cards, patta extracts, property extracts, tax receipts, water bills, and appointment passes render in a clean print-friendly layout with QR-style verification codes.
- **Local Persistence**: All edits stay in your browser's `localStorage` with one-click JSON export and Reset Demo Data options.

> **Disclaimer**: Officely is a demonstration/academic e-governance portal using client-side sample data and simulated payment flows. Do not enter real sensitive personal or banking information.

---

## Repository
- **GitHub**: `https://github.com/vivin26bscit-sys/officely.git`
- **Author**: `vivin26bscit-sys`
- **License**: MIT
