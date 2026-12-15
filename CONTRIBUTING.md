# Contributing to ReliefPulse

Thank you for your interest in contributing to **ReliefPulse** — an open-source, zero-cost, MIT-licensed live disaster early-warning and preparedness web application.

Whether you are adding emergency helplines for a country, verifying a disaster relief charity, fixing a bug, or improving accessibility and documentation, every contribution helps make critical disaster information easier to reach.

---

## Table of Contents

- [Core Principles & Rules](#core-principles--rules)
- [Ways to Contribute](#ways-to-contribute)
  - [1. Add or Update Country Emergency Helplines](#1-add-or-update-country-emergency-helplines)
  - [2. Add Verified Disaster Relief Charities](#2-add-verified-disaster-relief-charities)
  - [3. Improve Disaster Classification Scales](#3-improve-disaster-classification-scales)
  - [4. Code, UI/UX & Accessibility Improvements](#4-code-ux--accessibility-improvements)
  - [5. Documentation & Issue Reporting](#5-documentation--issue-reporting)
- [Local Development Setup](#local-development-setup)
- [Code & Security Guidelines](#code--security-guidelines)
- [Pull Request & Live Preview Workflow](#pull-request--live-preview-workflow)
- [Data Corrections & Takedown Requests](#data-corrections--takedown-requests)
- [License](#license)

---

## Core Principles & Rules

To keep ReliefPulse **100% free to host and use** on GitHub Pages (`$0` infrastructure), all contributions must follow these principles:

1. **Zero-Cost & Keyless APIs Only**: Any external API must be public, free, CORS-accessible from the browser, and require **no API keys or secrets**.
2. **No Build Step Required**: The project uses plain HTML, CSS, and vanilla JavaScript so anyone can run or fork it directly as a static site. Do not introduce bundlers, transpilers, or heavy frameworks.
3. **MIT-Compatible Dependencies**: Any third-party library or asset must be compatible with the [MIT License](./LICENSE).
4. **Border-Neutral & Humanitarian Focus**: Keep maps, advisories, and copy neutral, factual, and focused on public safety.
5. **SI Units Standard**: Display weather and physical measurements in SI units (`°C`, `m/s`, `mm`, `km`).

---

## Ways to Contribute

### 1. Add or Update Country Emergency Helplines

Emergency phone numbers, local advisories, and official agency links live in [`assets/data/countries.js`](assets/data/countries.js) inside `RELIEFPULSE_COUNTRIES`.

Each entry uses a two-letter ISO country code key (for example `IN`, `JP`, `US`) and follows this exact structure:

```js
IN: {
  name: "India",
  numbers: [
    { code: "112", label: "National Emergency" },
    { code: "1078", label: "NDMA Helpline" },
    { code: "108", label: "Ambulance & Disaster" },
  ],
  advisory:
    "Advisory: Monitor IMD weather alerts and NDMA SACHET advisories.",
  portals: [
    { label: "NDMA India", url: "https://ndma.gov.in/" },
    { label: "IMD Weather", url: "https://mausam.imd.gov.in/" },
  ],
},
```

**Checklist for country updates:**
- Verify phone numbers and URLs against official government or national civil defense portals.
- Keep entries sorted alphabetically by country code (except `INTL`, which remains at the bottom as the international fallback).
- Use HTTPS URLs whenever supported by the official agency.

---

### 2. Add Verified Disaster Relief Charities

The A–Z charity directory on the DMRC page is populated from [`assets/data/charities.js`](assets/data/charities.js) (`RELIEFPULSE_CHARITIES`).

Each entry follows this structure:

```js
{
  name: "Direct Relief",
  region: "Global",
  focus: "Medical aid, emergency health kits, and cold-chain supplies.",
  url: "https://www.directrelief.org/",
},
```

**Checklist for charity additions:**
- Submit only established, verifiable humanitarian/disaster relief organizations or official national relief funds.
- Keep the array ordered alphabetically (`A–Z`) by `name`.
- Provide a concise, factual `focus` description (one sentence) and an official `https://` URL.

---

### 3. Improve Disaster Classification Scales

Severity tiers and disaster management action summaries are defined in [`assets/data/scales.js`](assets/data/scales.js) (`RELIEFPULSE_SCALES` and `classifyDisasterEvent`).

If you refine severity thresholds or response guidance:
- Keep classifications aligned with widely recognized meteorological, geological, or civil defense standards.
- Test how your changes render in both the **DMRC Classification Tables** ([`pages/dmrc.html`](pages/dmrc.html)) and the **Official Event Report** ([`pages/report.html`](pages/report.html)).

---

### 4. Code, UI/UX & Accessibility Improvements

Main application files:
- [`index.html`](index.html) & [`assets/js/app.js`](assets/js/app.js) — Live disaster map, early warning bar, filters, search, weather pill, CSV export, and Safety & Kit modal.
- [`pages/report.html`](pages/report.html) & [`assets/js/report.js`](assets/js/report.js) — Dedicated event report, classification scale, Leaflet map, and GDELT related news.
- [`pages/dmrc.html`](pages/dmrc.html) & [`assets/js/dmrc.js`](assets/js/dmrc.js) — DMRC preparedness phases, A–Z searchable charity grid, severity scales, and API attributions.
- [`pages/contribute.html`](pages/contribute.html) — In-app contributor overview page.
- [`assets/js/shared.js`](assets/js/shared.js) — Theme persistence, HTML escaping, URL sanitization, local date/time formatting, and external link redirect guard.
- [`assets/css/styles.css`](assets/css/styles.css) — Unified styling with `[data-theme="dark"]` and `[data-theme="light"]` CSS variables.

---

### 5. Documentation & Issue Reporting

- Improve clarity, setup guides, or examples in [`README.md`](README.md) or this file.
- Report bugs via GitHub Issues with:
  - Browser & OS version
  - Steps to reproduce
  - Browser DevTools console/network errors (if any)
  - Screenshots for layout or visual issues

---

## Local Development Setup

Because ReliefPulse has **no build step**, running it locally takes seconds:

1. **Fork and clone** the repository (`https://github.com/samyakjain24040/ReliefPulse`):
   ```bash
   git clone https://github.com/<your-username>/ReliefPulse.git
   cd ReliefPulse
   git remote add upstream https://github.com/samyakjain24040/ReliefPulse.git
   ```
2. **Start any local static file server** from the repository root:
   ```bash
   # Option A: Python 3
   python3 -m http.server 8080

   # Option B: Node.js
   npx serve .

   # Option C: VS Code Live Server extension
   # Right-click index.html -> "Open with Live Server"
   ```
3. Open `http://localhost:8080` in your browser.

---

## Code & Security Guidelines

- **XSS Protection**: Always sanitize dynamic or API-sourced text with `ReliefPulseShared.escapeHtml(...)` before inserting into HTML, or prefer `textContent`.
- **Safe External Links**: Validate external URLs with `ReliefPulseShared.safeExternalUrl(...)` and include `data-external="1"` on outbound links so users see the confirmation modal before leaving ReliefPulse.
- **Theme Support**: Test UI changes in both **Dark** and **Light** themes using the **Theme** toggle button.
- **Responsive Layout**: Verify layout on both desktop (`>= 1024px`) and mobile (`<= 768px`) viewports.
- **Browser Testing Checklist**:
  - Live USGS earthquake & NASA EONET feeds load and display markers on the map.
  - Category, Time, Custom Date/Time, Country, Earthquake Magnitude, and Sort filters work properly.
  - Location search (Open-Meteo / Photon) updates local weather (`°C`, `m/s`, `mm`) and nearby distances.
  - Clicking an event opens the detail drawer and **View Full Report** opens [`pages/report.html`](pages/report.html).
  - **Safety & Kit** modal displays country helplines and persists checklist items in `localStorage`.
  - [`pages/dmrc.html`](pages/dmrc.html) filters charities A–Z and renders all disaster classification tables.

---

## Pull Request & Live Preview Workflow

1. Create a descriptive branch from `main`:
   ```bash
   git checkout -b feat/add-country-helplines
   # or: fix/filter-reset, data/add-charities, docs/update-readme
   ```
2. Make focused, clean commits describing *why* the change is needed.
3. Push your branch and open a **Pull Request** targeting `main` at [samyakjain24040/ReliefPulse/pulls](https://github.com/samyakjain24040/ReliefPulse/pulls).
4. **Automatic Live PR Preview**:
   - The [`.github/workflows/pr-preview.yml`](.github/workflows/pr-preview.yml) GitHub Action automatically builds and deploys a live preview of your PR to `/pr-preview/pr-<number>/` on GitHub Pages and posts the preview URL as a comment on your Pull Request.
   - Verify your changes directly in the live PR preview link.
   - When the PR is merged or closed, the preview directory is automatically cleaned up.

---

## Data Corrections & Takedown Requests

If you spot outdated emergency numbers, broken agency portals, or any link that requires correction or removal, please open an issue at [samyakjain24040/ReliefPulse/issues](https://github.com/samyakjain24040/ReliefPulse/issues) with the exact URL and details.

---

## License

By contributing to ReliefPulse, you agree that your contributions will be licensed under the **MIT License** — see [`LICENSE`](LICENSE) for details.
