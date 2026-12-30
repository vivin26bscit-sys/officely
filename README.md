# Officely — Smart Government Office & E-Governance Management System

## 1. Application Name
**Officely — Smart Government Office & E-Governance Management System**

A unified, zero-dependency, offline-ready web and Android application integrating **25 citizen service, directory, verification, tax, record, welfare, and smart office management systems** into one cohesive portal.

## 2. Application ID
- **Android Package ID:** `com.officely.egov`
- **Version:** `1.0.0` (`versionCode: 1`)
- **Repository:** `https://github.com/vivin26bscit-sys/officely.git`
- **Git Author:** `vivin26bscit-sys`
- **Android Compatibility:** Android 7.0 (`minSdk 24`) to Android 14/15 (`targetSdk 34`)
- **Downloadable APK:** [`officely.apk`](officely.apk)

## 3. Application Features
- **All 25 Integrated E-Governance Modules** in one responsive workspace (sidebar navigation, live filter, and executive dashboard).
- **Citizen / Officer (Admin) Mode Switcher** unlocking approvals, resolutions, certificate issuance, bed-count updates, and status progression.
- **Global Search / Command Palette (`Ctrl+K` / `⌘K`)** searching across all 25 systems and live records by ID or keyword.
- **Cross-Module Document Verification (#08)** validating IDs across 7 live registries (Certificates, Birth, Land Patta, Property, Driving Licences, Ration Cards, and Pensions).
- **Printable Official Certificates & Receipts** with deterministic QR-style SVG verification codes and clean print CSS.
- **Interactive Data Visualizations & Vector Map**: SVG bar, column, donut charts, and an interactive district office locator map.
- **Light & Dark Themes**, **CSV / JSON Export**, and **Reset Demo Data** controls.
- **100% Offline Android APK** bundling all HTML, CSS, JavaScript, icons, charts, and maps inside `assets/www/` with `localStorage` persistence via WebView DOM Storage.

### All 25 Individual Prompt READMEs (Required 5-Section Format)

| # | Application Name | Application ID | Individual Documentation |
|---|------------------|----------------|--------------------------|
| 01 | **Government Office Directory Management System** | `com.officely.egov.mod01` | [README](prompts/01-government-office-directory-management-system/README.md) |
| 02 | **Online Government Service Information Portal** | `com.officely.egov.mod02` | [README](prompts/02-online-government-service-information-portal/README.md) |
| 03 | **Public Grievance Registration System** | `com.officely.egov.mod03` | [README](prompts/03-public-grievance-registration-system/README.md) |
| 04 | **Digital Certificate Application System** | `com.officely.egov.mod04` | [README](prompts/04-digital-certificate-application-system/README.md) |
| 05 | **Government Scheme Information Tracker** | `com.officely.egov.mod05` | [README](prompts/05-government-scheme-information-tracker/README.md) |
| 06 | **Online Appointment Booking for Government Offices** | `com.officely.egov.mod06` | [README](prompts/06-online-appointment-booking-for-government-offices/README.md) |
| 07 | **Public Complaint Tracking Application** | `com.officely.egov.mod07` | [README](prompts/07-public-complaint-tracking-application/README.md) |
| 08 | **Digital Document Verification System** | `com.officely.egov.mod08` | [README](prompts/08-digital-document-verification-system/README.md) |
| 09 | **Government Employee Directory** | `com.officely.egov.mod09` | [README](prompts/09-government-employee-directory/README.md) |
| 10 | **Online Tax Payment Management System** | `com.officely.egov.mod10` | [README](prompts/10-online-tax-payment-management-system/README.md) |
| 11 | **Public Service Request Management** | `com.officely.egov.mod11` | [README](prompts/11-public-service-request-management/README.md) |
| 12 | **Government Office Location Finder** | `com.officely.egov.mod12` | [README](prompts/12-government-office-location-finder/README.md) |
| 13 | **Digital Birth Certificate Management** | `com.officely.egov.mod13` | [README](prompts/13-digital-birth-certificate-management/README.md) |
| 14 | **Online Ration Card Service Portal** | `com.officely.egov.mod14` | [README](prompts/14-online-ration-card-service-portal/README.md) |
| 15 | **Government Pension Status Tracker** | `com.officely.egov.mod15` | [README](prompts/15-government-pension-status-tracker/README.md) |
| 16 | **Public Welfare Scheme Management** | `com.officely.egov.mod16` | [README](prompts/16-public-welfare-scheme-management/README.md) |
| 17 | **Digital Land Record Management** | `com.officely.egov.mod17` | [README](prompts/17-digital-land-record-management/README.md) |
| 18 | **Online Driving Licence Application** | `com.officely.egov.mod18` | [README](prompts/18-online-driving-licence-application/README.md) |
| 19 | **Government Hospital Directory** | `com.officely.egov.mod19` | [README](prompts/19-government-hospital-directory/README.md) |
| 20 | **Public Feedback Collection System** | `com.officely.egov.mod20` | [README](prompts/20-public-feedback-collection-system/README.md) |
| 21 | **Online Water Tax Payment Portal** | `com.officely.egov.mod21` | [README](prompts/21-online-water-tax-payment-portal/README.md) |
| 22 | **Digital Property Record System** | `com.officely.egov.mod22` | [README](prompts/22-digital-property-record-system/README.md) |
| 23 | **Government Job Notification Portal** | `com.officely.egov.mod23` | [README](prompts/23-government-job-notification-portal/README.md) |
| 24 | **Online Scholarship Application Tracker** | `com.officely.egov.mod24` | [README](prompts/24-online-scholarship-application-tracker/README.md) |
| 25 | **Smart Government Office Management System** | `com.officely.egov.mod25` | [README](prompts/25-smart-government-office-management-system/README.md) |

## 4. End Users
- **Citizens & Residents** applying for certificates, licences, ration cards, scholarships, and jobs; paying property/water taxes; booking office slots; locating offices/hospitals; and tracking grievances or pensions.
- **Government Officers & Department Heads** (Collectors, Tahsildars, Commissioners, RTOs, Sub-Registrars, Treasury Officers, Medical Officers) reviewing applications, resolving escalated complaints, updating hospital bed counts, releasing DBT grants, and managing office queues.
- **e-Sevai / Front-Desk & Administrative Staff** assisting walk-in citizens, checking in appointment tokens, routing paperless e-Files, and maintaining directories.
- **External Verifiers** (Universities, Employers, Banks, Legal Agencies) checking authenticity of issued digital documents via Module #08.

## 5. Technical Flow
1. **Entry & Shell (`index.html`, `css/styles.css`)**: Loads the responsive civic design system and classic scripts (compatible with `http://`, `file://`, GitHub Pages, and Android `WebView`).
2. **Data & State Initialization (`js/data.js`, `js/store.js`)**: Hydrates `Officely.state` from `localStorage` (`officely_portal_state_v1`), falling back to realistic seeded records across all 25 modules.
3. **Router & Command Center (`js/app.js`)**: Hash router (`#<module-id>`) maps routes to module controllers across `modules-core.js` (#01–#09), `modules-services.js` (#10–#17), and `modules-citizen.js` (#18–#25).
4. **Interactive Actions & Cross-Module Integration**: Forms validate input, generate unique prefixed IDs/hashes, append timeline/activity entries, refresh live KPIs/charts (`js/charts.js`), and persist immediately to `localStorage`.
5. **Output & Packaging**: Printable documents/receipts render through `Officely.showOfficialDoc()` with QR SVG (`Officely.qrSvg()`); `scripts/build-apk.sh` packages everything into a signed `officely.apk` via `aapt2`, `javac`, `d8`, `zipalign`, and `apksigner`.

```mermaid
flowchart TD
    USER["End Users<br/>(Citizens • Officers • Verifiers)"] --> PLATFORMAccess Platform
    PLATFORM -->|Web / Localhost| BROWSER["Browser<br/>http://localhost:8080"]
    PLATFORM -->|Android Phone| APK["Officely APK<br/>com.officely.egov (WebView)"]
    BROWSER --> SHELL["SPA Shell & Router<br/>(index.html + js/app.js)"]
    APK --> SHELL
    SHELL --> M1["Core Modules #01–#09<br/>(js/modules-core.js)"]
    SHELL --> M2["Services & Records #10–#17<br/>(js/modules-services.js)"]
    SHELL --> M3["Citizen & Smart Office #18–#25<br/>(js/modules-citizen.js)"]
    M1 & M2 & M3 --> STORE["State Store & Verification Engine<br/>(js/store.js + js/data.js)"]
    STORE --> LS[("localStorage Persistence")]
    STORE --> OUT["Charts, District Map,<br/>Printable PDF/QR & CSV/JSON"]
```

---

## Project Structure
```text
officely/
├── index.html                  # Main SPA shell
├── README.md                   # Master README (5-section format + index)
├── officely.apk                # Signed offline Android APK (com.officely.egov)
├── css/styles.css              # Design system (light/dark themes, responsive, print)
├── js/                         # Icons, data, store, charts, router & all 25 modules
├── android/                    # Native Android WebView wrapper & launcher icons
├── prompts/                    # 25 individual module READMEs in 5-section format
└── scripts/
    ├── verify.js               # Automated verification script (npm run verify)
    └── build-apk.sh            # Reproducible APK build & signing script
```

## Quick Start
- **Web App:** Open `index.html` directly or run `npm start` and visit `http://localhost:8080`.
- **Android APK:** Install [`officely.apk`](officely.apk) on Android 7.0+.
- **Verify All Modules:** Run `npm run verify`.

> **Disclaimer:** Officely is a demonstration/academic e-governance application using client-side sample data and simulated payment flows.
