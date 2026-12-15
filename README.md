<div align="center">

# ReliefPulse

**Real-Time Global Disaster Early Warning, Interactive Map & Emergency Preparedness Dashboard**

[![License: MIT](https://img.shields.io/badge/License-MIT-6366f1.svg)](./LICENSE)
[![Zero-Cost](https://img.shields.io/badge/Cost-%240%20%7C%20No%20API%20Keys-10b981.svg)](#-public-apis--data-sources)
[![Stack](https://img.shields.io/badge/Stack-HTML%20%7C%20CSS%20%7C%20Vanilla%20JS-f59e0b.svg)](#-project-structure)
[![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub%20Pages%20%2B%20PR%20Previews-2563eb.svg)](https://samyakjain24040.github.io/ReliefPulse/)

A zero-cost, **MIT-licensed**, privacy-friendly disaster monitoring web application built with plain HTML, CSS, and JavaScript—ready for **GitHub Pages** with automatic **Pull Request live previews**.

[**Live Site**](https://samyakjain24040.github.io/ReliefPulse/) · [Key Features](#-key-features) · [Screenshots](#-screenshots) · [APIs & Data Sources](#-public-apis--data-sources) · [Project Structure](#-project-structure) · [Run Locally](#-running-locally) · [Deployment](#-github-pages-deployment--pr-previews) · [Contributing](#-contributing)

</div>

---

![ReliefPulse Live Disaster Early Warning Dashboard](assets/img/screenshots/dashboard-dark.png)

---

## Overview

**ReliefPulse** aggregates live global hazard feeds into a fast, responsive, border-neutral dashboard without requiring a backend server, database, build pipeline, or paid API keys.

Everything runs directly in the browser using public, keyless endpoints and stores user preferences (color theme and 72-hour emergency kit checklist progress) locally via `localStorage`.

### Why ReliefPulse?

- **100% Free & Open Source**: MIT-licensed codebase powered strictly by free, public, keyless APIs (`$0` hosting on GitHub Pages).
- **Zero Build Step**: Pure static HTML, CSS, and ES6+ JavaScript—clone and serve immediately.
- **Border-Neutral Cartography**: Uses Esri World Imagery and World Shaded Relief tiles via Leaflet `1.9.4`.
- **Actionable Preparedness**: Combines live telemetry with 58+ country emergency helplines, an interactive 72-hour go-bag checklist, disaster severity scales, and an A–Z relief charity directory.
- **Safe Outbound Navigation**: Inspects and confirms every external URL in a modal before leaving ReliefPulse.

---

## Screenshots

### 1. Live Disaster Map & Early Warning Dashboard (Dark Theme)
Real-time USGS earthquake feed, NASA EONET natural events, early-warning alert bar, live summary counters, multi-filter sidebar, and satellite map with toggleable impact zones.

![Live Disaster Dashboard in Dark Theme](assets/img/screenshots/dashboard-dark.png)

---

### 2. Event Details Drawer, Impact Zone & Related News
Clicking **Locate on Map** or any incident opens the slide-over inspector showing coordinates, depth, estimated impact radius, tsunami flags, disaster tier classification, and live related news.

![Event Details Drawer and Impact Zone](assets/img/screenshots/event-drawer.png)

---

### 3. Dedicated Official Event Report (`pages/report.html`)
Every disaster event can be opened in a shareable full-page report with a focused Leaflet satellite map, metric cards, severity classification guidance, official source link guard, and GDELT news coverage.

![Official Disaster Report Page](assets/img/screenshots/report-page.png)

---

### 4. Emergency Preparedness, Country Helplines & 72-Hour Kit
Built-in safety modal featuring emergency phone numbers, advisories, and official agency portals across 58 countries plus an international fallback, paired with a printable, `localStorage`-persisted 10-item 72-hour emergency kit checklist and quick action guides.

![Emergency Preparedness and Country Helplines Modal](assets/img/screenshots/safety-modal.png)

---

### 5. Disaster Management Resource Center (DMRC) & A–Z Charities (Light Theme)
Dedicated resource center (`pages/dmrc.html`) showcasing ReliefPulse's Light Theme, a searchable A–Z directory of 17 verified disaster relief organizations, Before/During/After preparedness phases, severity scale tables, and API attributions.

![DMRC and Charities Directory in Light Theme](assets/img/screenshots/dmrc-light.png)

---

## Key Features

### Live Monitoring & Early Warning
- **Automated Early Warning Bar**: Highlights high-risk events (`M5.0+` earthquakes, active tsunami flags, severe storms, and volcanic alerts) with distance awareness when a location is active, plus quick **Locate on Map** and **View Report** actions.
- **Auto-Refresh (5 Minutes)**: Automatically refreshes USGS and NASA EONET feeds every 5 minutes (toggleable from the status bar) with manual **Refresh** support.
- **Live Summary Metrics**: Displays live counts for **Earthquakes**, **Natural Events**, **Early Alerts**, **Past 24h** incidents, and your **Local Time**.

### Interactive Border-Neutral Map
- **Dual Basemaps**: Switch between **Satellite (Neutral)** (`Esri World Imagery`) and **Terrain** (`Esri World Shaded Relief`) powered by **Leaflet 1.9.4**.
- **Distinct Hazard Markers**: Color-coded custom SVG icons for **Earthquakes**, **Wildfires**, **Storms**, **Volcanoes**, and **Floods**, plus a green location pin for searched/geolocated coordinates.
- **Toggleable Impact Zones**: Renders estimated affected-radius circles around active events and offers a one-click **Reset View** control.

### Location Search, Geolocation & SI Weather
- **City & Region Search**: Powered by **Open-Meteo Geocoding** with automatic fallback to **Photon (Komoot / OSM)**.
- **My Location**: Uses browser geolocation to center on your area, calculate distances (`km`) to active disasters, and auto-select matching country emergency helplines.
- **SI Weather Pill**: Fetches current local temperature (`°C`), wind speed (`m/s`), and precipitation (`mm`) via **Open-Meteo Forecast API**.
- **Shareable Location URLs**: Copies a hash-encoded link (`#lat=...&lng=...&q=...`) so others can open the exact location view.

### Advanced Filtering & CSV Export
- **Category Chips**: `All`, `Earthquakes`, `Wildfires`, `Storms`, `Volcanoes`, `Floods`.
- **Timeframe Presets & Custom Range**: `Last 7 Days`, `Last 24 Hours`, `Last 6 Hours`, `Last 1 Hour`, or **Specific Date & Time** (`From` / `To` in local time, dynamically querying historical USGS/EONET ranges).
- **Country & Magnitude Tiers**: Filter by dynamically populated countries/regions and earthquake magnitude (`M0.0–M2.9`, `M3.0–M4.9`, `M5.0–M6.9`, `M7.0+`).
- **Sorting & Reset**: Sort by `Newest`, `Severity`, or `Nearest to Search`, and reset everything with **Reset Filters**.
- **One-Click CSV Export**: Downloads filtered events as `reliefpulse-events-YYYY-MM-DD.csv` (`ID`, `Source`, `Category`, `Label`, `Title`, `Latitude`, `Longitude`, `Distance_KM`, `Time_Local`, `URL`).

### Safety, Helplines & DMRC
- **59 Emergency Profiles**: 58 countries + `INTL` fallback in [`assets/data/countries.js`](assets/data/countries.js) with emergency numbers, regional advisories, and official agency links.
- **72-Hour Emergency Kit**: Interactive 10-item checklist saved in `localStorage` (`reliefpulse-kit-v1`) with live progress counter (`0 / 10`), print support, and reset control.
- **DMRC Directory (`pages/dmrc.html`)**: Searchable A–Z list of 17 relief charities, 3-phase disaster response guide, full hazard classification tables, and API documentation.
- **External Redirect Guard**: Intercepts links marked `data-external="1"` and shows the exact destination URL in a confirmation dialog before opening a new tab.

---

## Public APIs & Data Sources

All live data is fetched client-side from free, keyless public endpoints:

| Service / Source | Purpose | Auth / Key | License / Terms |
| :--- | :--- | :--- | :--- |
| **[USGS Earthquake Hazards API](https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_week.geojson)** | Real-time `M2.5+` earthquake GeoJSON feed & custom historical queries | None | Public Domain |
| **[NASA EONET v3 API](https://eonet.gsfc.nasa.gov/api/v3/events?status=open&limit=150)** | Active wildfires, severe storms, volcanoes, and recent floods | None | Public Domain |
| **[Open-Meteo Geocoding & Weather](https://open-meteo.com/)** | Location search and live SI weather (`°C`, `m/s`, `mm`) | None | Free / Open API |
| **[Photon (Komoot / OSM)](https://photon.komoot.io/)** | Open-source geocoding fallback for city/region search | None | Open Data (OSM) |
| **[GDELT Project 2.0 Doc API](https://api.gdeltproject.org/api/v2/doc/doc)** | Live related news article lookup for selected disaster events | None | Open Data |
| **[Esri World Imagery & Shaded Relief](https://leafletjs.com/)** | Border-neutral satellite and terrain map tiles via Leaflet `1.9.4` | None | Tiles © Esri / Leaflet BSD-2 |

---

## Disaster Classification & Impact Scales

ReliefPulse classifies events in [`assets/data/scales.js`](assets/data/scales.js) and displays actionable tiers on both [`pages/report.html`](pages/report.html) and [`pages/dmrc.html`](pages/dmrc.html):

| Hazard | Classification Scale | Tier Levels Covered |
| :--- | :--- | :--- |
| **Earthquake** | Magnitude Tier | `M0.0–M2.9` (Micro) · `M3.0–M4.9` (Minor–Light) · `M5.0–M6.9` (Moderate–Strong) · `M7.0+` (Major–Great) |
| **Flood** | Flood Stage | `Level 1` (Watch) · `Level 2` (Warning) · `Level 3` (Danger) · `Level 4` (Extreme / Flash Flood) |
| **Wildfire** | Fire Danger & Intensity | `Tier 1` (Low / Spot) · `Tier 2` (Moderate) · `Tier 3` (High / Severe) · `Tier 4` (Extreme / Megafire) |
| **Cyclone / Storm** | SI Wind Intensity | `17–32 m/s` (Tropical Storm) · `33–46 m/s` (Cyclonic Storm) · `47–61 m/s` (Severe Cyclone) · `> 61 m/s` (Super Cyclone) |
| **Volcano** | Volcanic Alert Level | `Level 1` (Background) · `Level 2` (Advisory) · `Level 3` (Watch) · `Level 4` (Warning) |

---

## Project Structure

```text
ReliefPulse/
├── index.html                        # Main live disaster map, filters & early warning dashboard
├── 404.html                          # Custom 404 fallback page
├── LICENSE                           # MIT License
├── README.md                         # Project documentation
├── CONTRIBUTING.md                   # GitHub contribution guidelines
├── .nojekyll                          # Disables Jekyll processing on GitHub Pages
├── .github/
│   └── workflows/
│       ├── deploy.yml                # Deploys main branch to gh-pages
│       └── pr-preview.yml            # Deploys PR previews to /pr-preview/pr-<number>/
├── assets/
│   ├── css/
│   │   └── styles.css                # Unified responsive dark/light theme & component styles
│   ├── data/
│   │   ├── countries.js              # 58 countries + INTL emergency numbers, advisories & portals
│   │   ├── charities.js              # 17 verified disaster relief charities (A–Z)
│   │   └── scales.js                 # Disaster classification scales & severity classifier
│   ├── img/
│   │   ├── favicon.svg               # App vector icon
│   │   └── screenshots/              # Website screenshots used in README
│   └── js/
│       ├── shared.js                 # Theme toggle, HTML escaping, URL safety, local time & redirect guard
│       ├── app.js                    # Map, live feeds, filters, early warning, weather, CSV & safety modal
│       ├── report.js                 # Official event report, Leaflet map & GDELT related news controller
│       └── dmrc.js                   # DMRC A–Z charity filter & classification table renderer
└── pages/
    ├── report.html                   # Dedicated disaster event report & external redirect page
    ├── dmrc.html                     # Disaster Management Resource Center, charities & API attributions
    └── contribute.html               # In-app open-source contribution guide
```

---

## Running Locally

No package installation or build step is required. Any static HTTP server works:

```bash
# 1. Clone the repository
git clone https://github.com/samyakjain24040/ReliefPulse.git
cd ReliefPulse

# 2. Serve with Python 3
python3 -m http.server 8080

# OR serve with Node.js
npx serve .
```

Then open **`http://localhost:8080`** in your browser.

---

## GitHub Pages Deployment & PR Previews

ReliefPulse includes ready-to-use GitHub Actions workflows:

- [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) — Automatically publishes `main` to the `gh-pages` branch.
- [`.github/workflows/pr-preview.yml`](.github/workflows/pr-preview.yml) — Automatically deploys every open Pull Request to `/pr-preview/pr-<number>/`, comments the preview link on the PR, and removes it when the PR closes.

### One-Time Repository Setup

1. **Push `main` to GitHub**:
   ```bash
   git remote add origin https://github.com/samyakjain24040/ReliefPulse.git
   git push -u origin main
   ```
2. **Allow GitHub Actions to publish**:
   - Navigate to **Settings → Actions → General → Workflow permissions**
   - Select **Read and write permissions** and click **Save**.
3. **Enable GitHub Pages** (after the first `Deploy to GitHub Pages` workflow creates `gh-pages`):
   - Navigate to **Settings → Pages**
   - Set **Source** to **Deploy from a branch** → **`gh-pages`** → **`/ (root)`** and click **Save**.
   - Your site will be live at **`https://samyakjain24040.github.io/ReliefPulse/`**.

---

## Contributing

Contributions are warmly welcomed! You can help by:

- Adding or verifying country emergency numbers and agency portals in [`assets/data/countries.js`](assets/data/countries.js)
- Adding verified relief charities in [`assets/data/charities.js`](assets/data/charities.js)
- Improving UI/UX, accessibility, disaster classification guidance, or documentation
- Reporting bugs or broken links via [GitHub Issues](https://github.com/samyakjain24040/ReliefPulse/issues)

Please read **[`CONTRIBUTING.md`](CONTRIBUTING.md)** for full formatting rules, security/zero-cost guidelines, and the Pull Request preview workflow.

---

## Disclaimer & License

> **Emergency Disclaimer:** ReliefPulse aggregates public feeds for situational awareness and preparedness education. During an active emergency, always prioritize official alerts, evacuation orders, and instructions from your local civil defense and national disaster management authorities.

Released under the **[MIT License](./LICENSE)** — Copyright © 2026 Samyak Jain.
