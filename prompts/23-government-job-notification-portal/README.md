# Government Job Notification Portal

> Part of the **Officely — Unified Smart Government Office & E-Governance Suite** (Module #23 of 25)

## 1. Application Name
**Government Job Notification Portal**

## 2. Application ID
- **Module App ID:** `com.officely.egov.mod23`
- **Parent Android Package ID:** `com.officely.egov`
- **Portal Route:** `#job-notifications`
- **Source Module:** [`js/modules-citizen.js`](../../js/modules-citizen.js)

## 3. Application Features
- Tabbed portal separating **Active Notifications** and **My Applications** tracker.
- Job cards showing department, vacancy count, pay scale, required qualification, job location, and closing date.
- Inline **Apply Online** modal pre-filling qualification and generating unique application IDs (`JAPP-XXX`).
- Live `Applied ✓` badge preventing duplicate submissions and updating the My Applications tab immediately.

## 4. End Users
- Job seekers, graduates, engineers, nurses, and IT students looking for public sector careers.
- Government Recruitment Cells publishing vacancies and shortlisting online applications.
- Career Guidance Centres sharing active notification deadlines.

## 5. Technical Flow
1. User browses `Officely.state.jobs` cards and switches between Active Notifications and My Applications tabs.
2. Submitting the application modal sets `job.applied = true`, inserts a new `JAPP-XXX` entry into `jobApplications`, and switches to the tracker tab.
3. All applications persist in `localStorage`.

```mermaid
flowchart LR
    U["End User (Citizen / Officer)"] --> UI["Officely SPA UI<br/>(#job-notifications)"]
    UI --> MOD["Module Controller<br/>(js/modules-citizen.js)"]
    MOD --> STORE["State Store & Helpers<br/>(js/store.js)"]
    STORE --> LS[("localStorage Persistence<br/>officely_portal_state_v1")]
    STORE --> DOC["Printable Docs / QR / CSV<br/>(Optional Output)"]
```

---

### How to Launch This Module
- **Web (Localhost):** Open `http://localhost:8080/#job-notifications`
- **Offline / File:** Open `index.html#job-notifications` in any browser
- **Android APK:** Install `officely.apk`, open the sidebar menu, and tap module **#23**
