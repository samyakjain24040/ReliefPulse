(function () {
  "use strict";

  const Shared = window.ReliefPulseShared;
  const COUNTRY_DATA = window.RELIEFPULSE_COUNTRIES || {};
  const KIT_KEY = "reliefpulse-kit-v1";
  const INDIA_CENTER = { lat: 22.5937, lng: 78.9629, zoom: 5 };

  const USGS_URL =
    "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_week.geojson";
  const EONET_URL =
    "https://eonet.gsfc.nasa.gov/api/v3/events?status=open&limit=150";
  const EONET_FLOODS_URL =
    "https://eonet.gsfc.nasa.gov/api/v3/events?category=floods&limit=50&days=90";

  const CATEGORY_COLORS = {
    earthquake: "#dc2626",
    wildfire: "#ea580c",
    storm: "#2563eb",
    volcano: "#9333ea",
    flood: "#0d9488",
  };

  const KIT_ITEMS = [
    "Water (3 liters per person per day for 3 days)",
    "Non-perishable food & manual can opener",
    "Flashlight & extra batteries",
    "First aid kit & essential prescription medications",
    "Whistle (to signal for help)",
    "N95 / dust masks & plastic sheeting",
    "Power bank & charging cables",
    "Copies of government ID, insurance & emergency contacts",
    "Local paper maps & small amount of cash",
    "Emergency blanket / warm clothing",
  ];

  const BASEMAPS = {
    satellite: {
      url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      attribution: "Tiles &copy; Esri",
    },
    terrain: {
      url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}",
      attribution: "Tiles &copy; Esri",
    },
  };

  const state = {
    events: [],
    filtered: [],
    category: "all",
    magTier: "all",
    timeHours: 0,
    customDateActive: false,
    customRangeFetched: false,
    dateFromMs: null,
    dateToMs: null,
    countryFilter: "all",
    sortBy: "newest",
    showShading: true,
    location: null,
    countryCode: "IN",
    markersById: new Map(),
    topAlert: null,
    ewDismissed: false,
    autoRefreshTimer: null,
  };

  // DOM references
  const themeToggle = document.getElementById("theme-toggle");
  const searchForm = document.getElementById("search-form");
  const locationInput = document.getElementById("location-input");
  const geolocateBtn = document.getElementById("geolocate-btn");
  const refreshBtn = document.getElementById("refresh-btn");
  const autoRefreshCheckbox = document.getElementById("auto-refresh-checkbox");
  const exportBtn = document.getElementById("export-btn");
  const safetyBtn = document.getElementById("safety-btn");
  const safetyModal = document.getElementById("safety-modal");
  const closeSafetyBtn = document.getElementById("close-safety-btn");
  const resetKitBtn = document.getElementById("reset-kit-btn");
  const printKitBtn = document.getElementById("print-kit-btn");
  const kitProgress = document.getElementById("kit-progress");
  const kitChecklist = document.getElementById("kit-checklist");
  const countrySelect = document.getElementById("country-select");
  const countryEmergencyGrid = document.getElementById("country-emergency-grid");
  const countryAdvisory = document.getElementById("country-advisory");
  const countryPortals = document.getElementById("country-portals");

  const earlyWarningBar = document.getElementById("early-warning-bar");
  const ewMessage = document.getElementById("ew-message");
  const ewLocateBtn = document.getElementById("ew-locate-btn");
  const ewReportLink = document.getElementById("ew-report-link");
  const ewDismissBtn = document.getElementById("ew-dismiss-btn");

  const statQuakes = document.getElementById("stat-quakes");
  const statEonet = document.getElementById("stat-eonet");
  const statAlerts = document.getElementById("stat-alerts");
  const stat24h = document.getElementById("stat-24h");
  const statLocaltime = document.getElementById("stat-localtime");
  const weatherPill = document.getElementById("weather-pill");
  const weatherText = document.getElementById("weather-text");
  const lastUpdated = document.getElementById("last-updated");
  const errorBanner = document.getElementById("error-banner");

  const categoryFilters = document.getElementById("category-filters");
  const resetFiltersBtn = document.getElementById("reset-filters-btn");
  const timeSelect = document.getElementById("time-select");
  const customDateRow = document.getElementById("custom-date-row");
  const dateFromInput = document.getElementById("date-from");
  const dateToInput = document.getElementById("date-to");
  const dateRangeHint = document.getElementById("date-range-hint");
  const applyDateBtn = document.getElementById("apply-date-btn");
  const countryFilterSelect = document.getElementById("country-filter-select");
  const magSelect = document.getElementById("mag-select");
  const sortSelect = document.getElementById("sort-select");
  const basemapSelect = document.getElementById("basemap-select");
  const shadingToggle = document.getElementById("shading-toggle");
  const resetMapBtn = document.getElementById("reset-map-btn");
  const activeLocationBar = document.getElementById("active-location-bar");
  const activeLocationText = document.getElementById("active-location-text");
  const copyLocationBtn = document.getElementById("copy-location-btn");
  const clearLocationBtn = document.getElementById("clear-location-btn");
  const incidentList = document.getElementById("incident-list");

  const eventDrawer = document.getElementById("event-drawer");
  const drawerTag = document.getElementById("drawer-tag");
  const drawerTitle = document.getElementById("drawer-title");
  const drawerMeta = document.getElementById("drawer-meta");
  const drawerReportLink = document.getElementById("drawer-report-link");
  const drawerCloseBtn = document.getElementById("drawer-close-btn");
  const newsStatus = document.getElementById("news-status");
  const drawerNewsList = document.getElementById("drawer-news-list");

  // Map initialization (centered on India, border-neutral satellite tiles)
  const map = L.map("map", {
    center: [INDIA_CENTER.lat, INDIA_CENTER.lng],
    zoom: INDIA_CENTER.zoom,
    minZoom: 2,
    worldCopyJump: true,
  });

  let tileLayer = L.tileLayer(BASEMAPS.satellite.url, {
    maxZoom: 18,
    attribution: BASEMAPS.satellite.attribution,
  }).addTo(map);

  const regionLayer = L.layerGroup().addTo(map);
  const eventLayer = L.layerGroup().addTo(map);
  const locationLayer = L.layerGroup().addTo(map);

  function buildReportUrl(ev) {
    const params = new URLSearchParams({
      title: ev.title,
      cat: ev.category,
      label: ev.categoryLabel,
      src: ev.source,
      lat: ev.lat.toFixed(4),
      lng: ev.lng.toFixed(4),
      time: String(ev.timeMs),
      url: ev.url,
    });
    if (ev.magnitude != null) params.set("mag", ev.magnitude.toFixed(1));
    if (ev.depthKm != null) params.set("depth", ev.depthKm.toFixed(1));
    if (ev.tsunami) params.set("tsunami", "1");
    return `./pages/report.html?${params.toString()}`;
  }

  function haversineKm(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const toRad = (deg) => (deg * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function updateLocalClock() {
    if (!statLocaltime) return;
    try {
      statLocaltime.textContent = new Intl.DateTimeFormat(undefined, {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        timeZoneName: "short",
      }).format(new Date());
    } catch {
      statLocaltime.textContent = new Date().toLocaleTimeString();
    }
  }

  function formatTimeAgo(timestampMs) {
    const diffMin = Math.max(0, Math.floor((Date.now() - timestampMs) / 60000));
    if (diffMin < 60) return `${diffMin}m ago`;
    const diffHr = Math.floor(diffMin / 60);
    if (diffHr < 24) return `${diffHr}h ago`;
    const diffDays = Math.floor(diffHr / 24);
    return `${diffDays}d ago`;
  }

  function populateCountryFilter(events) {
    if (!countryFilterSelect) return;
    const prev = state.countryFilter;
    const regions = new Set([
      "India",
      "Indonesia",
      "Japan",
      "Philippines",
      "United States",
      "Chile",
      "Mexico",
      "Turkey",
    ]);

    for (const ev of events) {
      const parts = String(ev.title || "").split(",");
      if (parts.length > 1) {
        const tail = parts[parts.length - 1].trim();
        if (tail && tail.length > 1 && tail.length < 40 && !/\d/.test(tail)) {
          regions.add(tail);
        }
      }
    }

    const sorted = Array.from(regions).sort((a, b) => a.localeCompare(b));
    countryFilterSelect.innerHTML =
      '<option value="all">All Countries</option>' +
      sorted
        .map(
          (r) =>
            `<option value="${Shared.escapeHtml(r)}">${Shared.escapeHtml(
              r
            )}</option>`
        )
        .join("");

    if (prev !== "all" && sorted.includes(prev)) {
      countryFilterSelect.value = prev;
    } else {
      state.countryFilter = "all";
      countryFilterSelect.value = "all";
    }
  }

  function mapEonetCategory(catId, title) {
    if (catId === "wildfires") return "wildfire";
    if (catId === "severeStorms") return "storm";
    if (catId === "volcanoes") return "volcano";
    if (
      catId === "floods" ||
      String(title || "")
        .toLowerCase()
        .includes("flood")
    ) {
      return "flood";
    }
    return null;
  }

  function extractEonetGeometry(geometry) {
    if (!geometry || !geometry.coordinates) return null;
    if (geometry.type === "Point") {
      const [lng, lat] = geometry.coordinates;
      return typeof lat === "number" && typeof lng === "number"
        ? { lat, lng, polygonLatLngs: null }
        : null;
    }
    if (geometry.type === "Polygon" && Array.isArray(geometry.coordinates[0])) {
      const ring = geometry.coordinates[0];
      if (!ring.length) return null;
      let sumLng = 0;
      let sumLat = 0;
      const polygonLatLngs = [];
      for (const pt of ring) {
        sumLng += pt[0];
        sumLat += pt[1];
        polygonLatLngs.push([pt[1], pt[0]]);
      }
      return {
        lat: sumLat / ring.length,
        lng: sumLng / ring.length,
        polygonLatLngs,
      };
    }
    return null;
  }

  async function fetchUsgsQuakes(customUrl = USGS_URL) {
    const res = await fetch(customUrl);
    if (!res.ok) throw new Error(`USGS HTTP ${res.status}`);
    const data = await res.json();
    const features = Array.isArray(data.features) ? data.features : [];
    return features
      .map((f) => {
        const coords = f.geometry && f.geometry.coordinates;
        if (!coords || coords.length < 2) return null;
        const [lng, lat, depth] = coords;
        const props = f.properties || {};
        const mag = typeof props.mag === "number" ? props.mag : 0;
        const tsunami = Boolean(props.tsunami);
        return {
          id: `usgs-${f.id}`,
          source: "USGS",
          category: "earthquake",
          categoryLabel: `M${mag.toFixed(1)} Quake`,
          title: props.place || props.title || "Earthquake",
          lat,
          lng,
          depthKm: typeof depth === "number" ? depth : null,
          magnitude: mag,
          severity: mag * 10 + (tsunami ? 30 : 0),
          isEarlyWarning: tsunami || mag >= 5.0,
          timeMs: props.time || Date.now(),
          url: props.url || "https://earthquake.usgs.gov/",
          tsunami,
        };
      })
      .filter(Boolean);
  }

  async function fetchNasaEonetUrl(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`NASA EONET HTTP ${res.status}`);
    const data = await res.json();
    const events = Array.isArray(data.events) ? data.events : [];
    return events
      .map((ev) => {
        const geoms = Array.isArray(ev.geometry) ? ev.geometry : [];
        const latest = geoms[geoms.length - 1];
        const geomInfo = extractEonetGeometry(latest);
        if (!geomInfo) return null;
        const primaryCat = (ev.categories && ev.categories[0]) || {};
        const category = mapEonetCategory(primaryCat.id, ev.title);
        if (!category) return null;
        const timeMs =
          latest && latest.date ? Date.parse(latest.date) : Date.now();
        const sourceUrl =
          (ev.sources && ev.sources[0] && ev.sources[0].url) ||
          ev.link ||
          "https://eonet.gsfc.nasa.gov/";
        const magVal =
          latest && typeof latest.magnitudeValue === "number"
            ? latest.magnitudeValue
            : null;
        const magUnit =
          latest && latest.magnitudeUnit ? String(latest.magnitudeUnit) : "";
        const windMs =
          magVal != null && magUnit.toLowerCase() === "kts"
            ? magVal * 0.514444
            : null;
        return {
          id: `eonet-${ev.id}`,
          source: "NASA EONET",
          category,
          categoryLabel: primaryCat.title || "Natural Event",
          title: ev.title || "Natural Event",
          lat: geomInfo.lat,
          lng: geomInfo.lng,
          polygonLatLngs: geomInfo.polygonLatLngs,
          magnitudeValue: magVal,
          magnitudeUnit: magUnit,
          windMs,
          depthKm: null,
          magnitude: null,
          severity: category === "volcano" ? 65 : category === "storm" ? 58 : 45,
          isEarlyWarning: category === "storm" || category === "volcano",
          timeMs: Number.isNaN(timeMs) ? Date.now() : timeMs,
          url: sourceUrl,
          tsunami: false,
        };
      })
      .filter(Boolean);
  }

  async function fetchNasaEonet() {
    const [openRes, floodRes] = await Promise.allSettled([
      fetchNasaEonetUrl(EONET_URL),
      fetchNasaEonetUrl(EONET_FLOODS_URL),
    ]);
    const byId = new Map();
    if (openRes.status === "fulfilled") {
      for (const ev of openRes.value) byId.set(ev.id, ev);
    }
    if (floodRes.status === "fulfilled") {
      for (const ev of floodRes.value) byId.set(ev.id, ev);
    }
    if (!byId.size && openRes.status === "rejected") {
      throw openRes.reason;
    }
    return Array.from(byId.values());
  }

  async function loadDisasterFeeds(customRange = null) {
    errorBanner.hidden = true;
    errorBanner.textContent = "";
    lastUpdated.textContent = customRange
      ? "Fetching date range..."
      : "Fetching live feeds...";
    refreshBtn.disabled = true;
    refreshBtn.textContent = "Refreshing...";

    let usgsPromise;
    let eonetPromise;

    if (customRange) {
      state.customRangeFetched = true;
      const startIso = new Date(customRange.fromMs).toISOString();
      const endIso = new Date(customRange.toMs).toISOString();
      const usgsCustomUrl = `https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&starttime=${encodeURIComponent(
        startIso
      )}&endtime=${encodeURIComponent(endIso)}&minmagnitude=2.5&limit=300`;
      const startDate = startIso.slice(0, 10);
      const endDate = endIso.slice(0, 10);
      const eonetCustomUrl = `https://eonet.gsfc.nasa.gov/api/v3/events?start=${startDate}&end=${endDate}&limit=150`;
      usgsPromise = fetchUsgsQuakes(usgsCustomUrl);
      eonetPromise = fetchNasaEonetUrl(eonetCustomUrl);
    } else {
      state.customRangeFetched = false;
      usgsPromise = fetchUsgsQuakes();
      eonetPromise = fetchNasaEonet();
    }

    const results = await Promise.allSettled([usgsPromise, eonetPromise]);

    const combined = [];
    const errors = [];

    if (results[0].status === "fulfilled") {
      combined.push(...results[0].value);
      statQuakes.textContent = String(results[0].value.length);
    } else {
      errors.push(`USGS feed unavailable (${results[0].reason.message})`);
      statQuakes.textContent = "0";
    }

    if (results[1].status === "fulfilled") {
      combined.push(...results[1].value);
      statEonet.textContent = String(results[1].value.length);
    } else {
      errors.push(`NASA EONET feed unavailable (${results[1].reason.message})`);
      statEonet.textContent = "0";
    }

    if (errors.length) {
      errorBanner.textContent = errors.join(" · ");
      errorBanner.hidden = false;
    }

    state.events = combined;
    const oneDayAgo = Date.now() - 86400000;
    const past24hCount = combined.filter((ev) => ev.timeMs >= oneDayAgo).length;
    if (stat24h) stat24h.textContent = String(past24hCount);
    lastUpdated.textContent = `Updated ${new Date().toLocaleTimeString()}`;
    populateCountryFilter(combined);

    refreshBtn.disabled = false;
    refreshBtn.textContent = "Refresh";

    applyFiltersAndRender();
  }

  function updateEarlyWarningBanner(enrichedEvents) {
    const alerts = enrichedEvents.filter((ev) => ev.isEarlyWarning);
    statAlerts.textContent = String(alerts.length);

    if (!alerts.length || state.ewDismissed) {
      earlyWarningBar.hidden = true;
      state.topAlert = null;
      return;
    }

    const sorted = [...alerts].sort((a, b) => {
      if (state.location && a.distanceKm != null && b.distanceKm != null) {
        if (a.distanceKm <= 1500 || b.distanceKm <= 1500) {
          return a.distanceKm - b.distanceKm;
        }
      }
      return b.severity - a.severity;
    });

    const top = sorted[0];
    state.topAlert = top;
    const distPart =
      top.distanceKm != null ? ` (${Math.round(top.distanceKm)} km away)` : "";
    const tsunamiPart = top.tsunami ? " · TSUNAMI FLAG" : "";
    ewMessage.textContent = `${top.categoryLabel}: ${top.title}${distPart}${tsunamiPart}`;
    ewReportLink.href = buildReportUrl(top);
    earlyWarningBar.hidden = false;
  }

  function applyFiltersAndRender() {
    const loc = state.location;
    const now = Date.now();
    const maxAgeMs = state.timeHours > 0 ? state.timeHours * 3600000 : 0;
    const countryNeedle =
      state.countryFilter !== "all" ? state.countryFilter.toLowerCase() : "";

    const enriched = state.events.map((ev) => ({
      ...ev,
      distanceKm: loc
        ? haversineKm(loc.lat, loc.lng, ev.lat, ev.lng)
        : null,
    }));

    updateEarlyWarningBanner(enriched);

    const filtered = enriched.filter((ev) => {
      if (state.category !== "all" && ev.category !== state.category) {
        return false;
      }
      if (ev.category === "earthquake" && state.magTier !== "all") {
        const mag = typeof ev.magnitude === "number" ? ev.magnitude : 0;
        if (state.magTier === "micro" && mag >= 3.0) return false;
        if (state.magTier === "minor" && (mag < 3.0 || mag >= 5.0)) return false;
        if (state.magTier === "moderate" && (mag < 5.0 || mag >= 7.0))
          return false;
        if (state.magTier === "major" && mag < 7.0) return false;
      }
      if (state.customDateActive) {
        if (state.dateFromMs != null && ev.timeMs < state.dateFromMs) {
          return false;
        }
        if (state.dateToMs != null && ev.timeMs > state.dateToMs) {
          return false;
        }
      } else if (maxAgeMs > 0 && now - ev.timeMs > maxAgeMs) {
        return false;
      }
      if (countryNeedle && !ev.title.toLowerCase().includes(countryNeedle)) {
        return false;
      }
      return true;
    });

    filtered.sort((a, b) => {
      if (state.sortBy === "nearest" && loc) {
        return (a.distanceKm ?? Infinity) - (b.distanceKm ?? Infinity);
      }
      if (state.sortBy === "severity") {
        return b.severity - a.severity;
      }
      return b.timeMs - a.timeMs;
    });

    state.filtered = filtered;

    renderMapMarkers();
    renderIncidentList();
  }

  function resetAllFilters() {
    state.category = "all";
    state.magTier = "all";
    state.timeHours = 0;
    state.customDateActive = false;
    state.dateFromMs = null;
    state.dateToMs = null;
    state.countryFilter = "all";
    state.sortBy = state.location ? "nearest" : "newest";

    categoryFilters
      .querySelectorAll(".chip")
      .forEach((c) => c.classList.toggle("active", c.dataset.category === "all"));
    timeSelect.value = "0";
    customDateRow.hidden = true;
    dateFromInput.value = "";
    dateToInput.value = "";
    countryFilterSelect.value = "all";
    magSelect.value = "all";
    sortSelect.value = state.sortBy;

    applyFiltersAndRender();
  }

  async function loadRelatedNewsForDrawer(ev) {
    newsStatus.textContent = "Searching...";
    drawerNewsList.innerHTML = "";

    const keywords = ev.title
      .replace(/\b\d+(\.\d+)?\s*km\s+[NSEW]+\s+of\b/gi, "")
      .replace(/[^\w\s]/g, " ")
      .trim()
      .split(/\s+/)
      .slice(0, 4)
      .join(" ");

    const catWord =
      ev.category === "earthquake"
        ? "earthquake"
        : ev.category === "wildfire"
        ? "wildfire"
        : ev.category === "storm"
        ? "storm cyclone"
        : ev.category === "flood"
        ? "flood"
        : "volcano";

    const query = `${catWord} ${keywords}`.trim();
    const gdeltUrl = `https://api.gdeltproject.org/api/v2/doc/doc?query=${encodeURIComponent(
      query
    )}&mode=ArtList&maxrecords=5&format=json&sort=DateDesc`;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);

    try {
      const res = await fetch(gdeltUrl, { signal: controller.signal });
      clearTimeout(timer);
      if (res.ok) {
        const data = await res.json();
        const articles = Array.isArray(data.articles) ? data.articles : [];
        if (articles.length) {
          newsStatus.textContent = `${articles.length} found`;
          for (const art of articles) {
            const li = document.createElement("li");
            li.className = "news-item";
            li.innerHTML = `
              <a href="${Shared.escapeHtml(
                Shared.safeExternalUrl(art.url)
              )}" data-external="1">
                ${Shared.escapeHtml(art.title || "News Article")}
              </a>
              <span class="news-meta">${Shared.escapeHtml(
                art.domain || "News"
              )}</span>
            `;
            drawerNewsList.appendChild(li);
          }
          const googleLi = document.createElement("li");
          googleLi.className = "news-item";
          googleLi.innerHTML = `
            <a href="https://www.google.com/search?q=${encodeURIComponent(
              query
            )}" data-external="1">
              Search "${Shared.escapeHtml(query)}" on Google &nearr;
            </a>
            <span class="news-meta">Ask before leaving ReliefPulse</span>
          `;
          drawerNewsList.appendChild(googleLi);
          return;
        }
      }
    } catch {
      clearTimeout(timer);
    }

    newsStatus.textContent = "Google Search";
    const li = document.createElement("li");
    li.className = "news-item";
    li.innerHTML = `
      <a href="https://www.google.com/search?q=${encodeURIComponent(
        query
      )}" data-external="1">
        Search "${Shared.escapeHtml(query)}" on Google &nearr;
      </a>
      <span class="news-meta">Ask before leaving ReliefPulse</span>
    `;
    drawerNewsList.appendChild(li);
  }

  function openEventDrawer(ev) {
    drawerTag.className = `tag tag-${ev.category}`;
    drawerTag.textContent = ev.categoryLabel;
    drawerTitle.textContent = ev.title;

    const tier = window.classifyDisasterEvent
      ? window.classifyDisasterEvent(ev)
      : null;

    const radiusKm = getAffectedRadiusMeters(ev) / 1000;
    const areaKm2 = Math.PI * radiusKm * radiusKm;

    const lines = [
      `Source: ${ev.source} · ${Shared.formatLocalDateTime(ev.timeMs)} (Local)`,
      `Coordinates: ${ev.lat.toFixed(3)}, ${ev.lng.toFixed(3)}`,
      ev.polygonLatLngs
        ? `Impact Zone: Actual reported polygon boundary`
        : `Impact Zone: ~${radiusKm.toFixed(1)} km radius (~${Math.round(
            areaKm2
          ).toLocaleString()} km²)`,
    ];
    if (ev.depthKm != null) lines.push(`Depth: ${ev.depthKm.toFixed(1)} km`);
    if (ev.windMs != null)
      lines.push(`Max Wind: ${ev.windMs.toFixed(1)} m/s`);
    if (ev.magnitudeValue != null && ev.magnitudeUnit && ev.windMs == null) {
      lines.push(`Reported Area/Size: ${ev.magnitudeValue.toLocaleString()} ${ev.magnitudeUnit}`);
    }
    if (ev.distanceKm != null)
      lines.push(`Distance: ${Math.round(ev.distanceKm)} km`);
    if (ev.tsunami) lines.push("Alert: Tsunami flag active");

    let metaHtml = lines
      .map((l) => `<div>${Shared.escapeHtml(l)}</div>`)
      .join("");
    if (tier) {
      metaHtml += `<div class="scale-box"><strong>${Shared.escapeHtml(
        tier.name
      )} (${Shared.escapeHtml(tier.range)}):</strong> ${Shared.escapeHtml(
        tier.action
      )}</div>`;
    }
    drawerMeta.innerHTML = metaHtml;
    drawerReportLink.href = buildReportUrl(ev);
    eventDrawer.hidden = false;

    loadRelatedNewsForDrawer(ev);
  }

  function focusEvent(ev) {
    map.flyTo([ev.lat, ev.lng], Math.max(map.getZoom(), 6), {
      duration: 0.7,
    });
    openEventDrawer(ev);
  }

  function getAffectedRadiusMeters(ev) {
    // 1. Use actual reported area from EONET if available
    const val = ev.magnitudeValue;
    const unit = String(ev.magnitudeUnit || "").toLowerCase();
    if (val != null && val > 0) {
      if (unit === "acres") {
        return Math.min(120000, Math.max(2000, Math.sqrt((val * 4046.8564) / Math.PI)));
      }
      if (unit === "km2") {
        return Math.min(200000, Math.max(2000, Math.sqrt((val * 1e6) / Math.PI)));
      }
      if (unit === "hectares") {
        return Math.min(120000, Math.max(2000, Math.sqrt((val * 10000) / Math.PI)));
      }
    }

    // 2. Earthquakes: physical attenuation from magnitude & focal depth
    if (ev.category === "earthquake") {
      const mag = Math.max(0, ev.magnitude || 2.5);
      const depth = ev.depthKm != null ? ev.depthKm : 15;
      const depthFactor = depth <= 30 ? 1.15 : depth <= 100 ? 1.0 : 0.65;
      const radiusKm = Math.min(350, Math.max(4, Math.pow(10, 0.43 * mag - 0.85) * depthFactor));
      return radiusKm * 1000;
    }

    // 3. Storms: scale by SI wind speed if reported
    if (ev.category === "storm") {
      if (ev.windMs != null) {
        return Math.min(240000, Math.max(30000, ev.windMs * 3500));
      }
      return 120000;
    }

    if (ev.category === "volcano") return 35000;
    if (ev.category === "flood") return 35000;
    return 15000;
  }

  function getDisasterSvg(category) {
    if (category === "earthquake") {
      return '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8" stroke-dasharray="3 2"/></svg>';
    }
    if (category === "wildfire") {
      return '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M12 2c1 4-2 6-2 9a4 4 0 0 0 8 0c0-2-1-4-2-5 0 2-1 3-2 3 0-3-1-5-2-7zM8 10c-2 2-3 4-3 6a7 7 0 0 0 14 0c0-1.5-.5-3-1.5-4.2.2 1.8-1 3.2-2.5 3.2-2 0-3-1.5-3-3.5 0-1-.5-2-1.5-2.5-.5 1-1.5 1-2.5 1z"/></svg>';
    }
    if (category === "storm") {
      return '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 12a3 3 0 1 0-3-3c0 4 6 4 6 0a6 6 0 1 0-6 6c5 0 8-3 8-7"/></svg>';
    }
    if (category === "flood") {
      return '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M12 3s6 6.5 6 11a6 6 0 1 1-12 0c0-4.5 6-11 6-11z"/></svg>';
    }
    return '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M12 4l8 16H4L12 4zm0 5l-2.5 5h5L12 9z"/></svg>';
  }

  function createDisasterIcon(ev) {
    const color = CATEGORY_COLORS[ev.category] || "#dc2626";
    const size =
      ev.category === "earthquake"
        ? Math.round(Math.min(34, Math.max(22, (ev.magnitude || 2.5) * 4.5)))
        : 24;

    return L.divIcon({
      className: "disaster-div-icon",
      iconSize: [size, size],
      iconAnchor: [size / 2, size / 2],
      html: `<div class="disaster-pin" style="width:${size}px;height:${size}px;background:${color}">${getDisasterSvg(
        ev.category
      )}</div>`,
    });
  }

  function renderMapMarkers() {
    regionLayer.clearLayers();
    eventLayer.clearLayers();
    state.markersById.clear();

    for (const ev of state.filtered) {
      const color = CATEGORY_COLORS[ev.category] || "#dc2626";

      if (state.showShading) {
        const zoneOpts = {
          color,
          weight: 1.2,
          opacity: 0.55,
          dashArray: "4 4",
          fillColor: color,
          fillOpacity: 0.16,
          interactive: false,
        };
        if (ev.polygonLatLngs && ev.polygonLatLngs.length >= 3) {
          L.polygon(ev.polygonLatLngs, zoneOpts).addTo(regionLayer);
        } else {
          L.circle([ev.lat, ev.lng], {
            ...zoneOpts,
            radius: getAffectedRadiusMeters(ev),
          }).addTo(regionLayer);
        }
      }

      const marker = L.marker([ev.lat, ev.lng], {
        icon: createDisasterIcon(ev),
      });

      marker.on("click", () => focusEvent(ev));
      marker.addTo(eventLayer);
      state.markersById.set(ev.id, marker);
    }
  }

  function renderIncidentList() {
    incidentList.innerHTML = "";

    if (!state.filtered.length) {
      const li = document.createElement("li");
      li.className = "empty-state";
      const msg = document.createElement("span");
      msg.textContent = "No active events match your current filters.";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-secondary btn-sm";
      btn.textContent = "Reset Filters";
      btn.addEventListener("click", resetAllFilters);
      li.append(msg, btn);
      incidentList.appendChild(li);
      return;
    }

    const fragment = document.createDocumentFragment();
    const visible = state.filtered.slice(0, 120);

    for (const ev of visible) {
      const li = document.createElement("li");
      li.className = `incident-card${ev.isEarlyWarning ? " is-warning" : ""}`;
      li.tabIndex = 0;

      const distText =
        ev.distanceKm != null
          ? `${Math.round(ev.distanceKm)} km away`
          : ev.source;

      li.innerHTML = `
        <div class="incident-top">
          <span class="tag tag-${Shared.escapeHtml(
            ev.category
          )}">${Shared.escapeHtml(ev.categoryLabel)}</span>
          <span title="${Shared.escapeHtml(
            Shared.formatLocalDateTime(ev.timeMs)
          )}">${Shared.escapeHtml(formatTimeAgo(ev.timeMs))}</span>
        </div>
        <div class="incident-title">${Shared.escapeHtml(ev.title)}</div>
        <div class="incident-meta">
          <span>${Shared.escapeHtml(distText)}</span>
          <span>${ev.lat.toFixed(2)}, ${ev.lng.toFixed(2)}</span>
        </div>
      `;

      li.addEventListener("click", () => focusEvent(ev));
      li.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          focusEvent(ev);
        }
      });

      fragment.appendChild(li);
    }

    incidentList.appendChild(fragment);
  }

  function renderLocationOverlay() {
    locationLayer.clearLayers();

    if (!state.location) {
      activeLocationBar.hidden = true;
      weatherPill.hidden = true;
      return;
    }

    const { lat, lng, label } = state.location;
    activeLocationText.textContent = `Centered: ${label}`;
    activeLocationBar.hidden = false;

    L.circleMarker([lat, lng], {
      radius: 8,
      color: "#ffffff",
      weight: 2,
      fillColor: "#16a34a",
      fillOpacity: 1,
    })
      .bindPopup(`<strong>${Shared.escapeHtml(label)}</strong>`)
      .addTo(locationLayer);
  }

  async function fetchLocalWeather(lat, lng) {
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(
        lat
      )}&longitude=${encodeURIComponent(
        lng
      )}&current=temperature_2m,wind_speed_10m,precipitation&wind_speed_unit=ms`;
      const res = await fetch(url);
      if (!res.ok) return;
      const data = await res.json();
      const cur = data.current;
      if (!cur) return;
      weatherText.textContent = `Weather: ${cur.temperature_2m} °C · Wind ${cur.wind_speed_10m} m/s · Precip ${cur.precipitation} mm`;
      weatherPill.hidden = false;
    } catch {
      weatherPill.hidden = true;
    }
  }

  function setLocation(lat, lng, label) {
    state.location = { lat, lng, label };
    if (state.sortBy === "newest") {
      state.sortBy = "nearest";
      sortSelect.value = "nearest";
    }
    map.flyTo([lat, lng], 5, { duration: 0.8 });
    renderLocationOverlay();
    applyFiltersAndRender();
    fetchLocalWeather(lat, lng);

    const hash = `#lat=${lat.toFixed(4)}&lng=${lng.toFixed(
      4
    )}&q=${encodeURIComponent(label)}`;
    history.replaceState(null, "", hash);
  }

  function clearLocation() {
    state.location = null;
    if (state.sortBy === "nearest") {
      state.sortBy = "newest";
      sortSelect.value = "newest";
    }
    locationInput.value = "";
    renderLocationOverlay();
    applyFiltersAndRender();
    history.replaceState(null, "", window.location.pathname);
  }

  function setCountryCode(code) {
    const normalized = String(code || "").toUpperCase();
    state.countryCode = COUNTRY_DATA[normalized] ? normalized : "INTL";
    if (countrySelect) countrySelect.value = state.countryCode;
    renderCountrySafety();
  }

  function renderCountrySafety() {
    const info = COUNTRY_DATA[state.countryCode] || COUNTRY_DATA.INTL;
    if (!info) return;
    countryEmergencyGrid.innerHTML = info.numbers
      .map(
        (n) =>
          `<div class="em-card"><strong>${Shared.escapeHtml(
            n.code
          )}</strong><span>${Shared.escapeHtml(n.label)}</span></div>`
      )
      .join("");
    countryAdvisory.textContent = info.advisory;
    countryPortals.innerHTML = info.portals
      .map(
        (p) =>
          `<a href="${Shared.escapeHtml(p.url)}" data-external="1">${Shared.escapeHtml(
            p.label
          )} &rarr;</a>`
      )
      .join("");
  }

  function initCountrySelect() {
    const entries = Object.entries(COUNTRY_DATA).sort(
      ([aCode, aInfo], [bCode, bInfo]) => {
        if (aCode === "INTL") return 1;
        if (bCode === "INTL") return -1;
        return aInfo.name.localeCompare(bInfo.name);
      }
    );
    countrySelect.innerHTML = entries
      .map(
        ([code, info]) =>
          `<option value="${Shared.escapeHtml(code)}">${Shared.escapeHtml(
            info.name
          )}</option>`
      )
      .join("");
    setCountryCode(state.countryCode);
  }

  async function geocodeLocation(query) {
    const clean = query.trim();
    if (!clean) return;

    errorBanner.hidden = true;
    try {
      const omUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
        clean
      )}&count=1&language=en&format=json`;
      const omRes = await fetch(omUrl);
      if (omRes.ok) {
        const omData = await omRes.json();
        if (omData.results && omData.results.length) {
          const hit = omData.results[0];
          const label = [hit.name, hit.admin1, hit.country]
            .filter(Boolean)
            .join(", ");
          if (hit.country_code) setCountryCode(hit.country_code);
          setLocation(hit.latitude, hit.longitude, label);
          return;
        }
      }

      const phUrl = `https://photon.komoot.io/api/?q=${encodeURIComponent(
        clean
      )}&limit=1`;
      const phRes = await fetch(phUrl);
      if (phRes.ok) {
        const phData = await phRes.json();
        const feat = phData.features && phData.features[0];
        if (feat && feat.geometry && feat.geometry.coordinates) {
          const [lng, lat] = feat.geometry.coordinates;
          const p = feat.properties || {};
          const label =
            [p.name, p.city, p.country].filter(Boolean).join(", ") || clean;
          if (p.countrycode) setCountryCode(p.countrycode);
          setLocation(lat, lng, label);
          return;
        }
      }

      errorBanner.textContent = `No matching location found for "${clean}".`;
      errorBanner.hidden = false;
    } catch (err) {
      errorBanner.textContent = `Location search failed: ${err.message}`;
      errorBanner.hidden = false;
    }
  }

  function exportCsv() {
    const headers = [
      "ID",
      "Source",
      "Category",
      "Label",
      "Title",
      "Latitude",
      "Longitude",
      "Distance_KM",
      "Time_Local",
      "URL",
    ];
    const csvCell = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const rows = state.filtered.map((ev) => [
      ev.id,
      ev.source,
      ev.category,
      ev.categoryLabel,
      ev.title,
      ev.lat,
      ev.lng,
      ev.distanceKm != null ? Math.round(ev.distanceKm) : "",
      Shared.formatLocalDateTime(ev.timeMs, true),
      ev.url,
    ]);
    const csv = [headers, ...rows]
      .map((row) => row.map(csvCell).join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `reliefpulse-events-${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  function loadKitState() {
    try {
      const raw = localStorage.getItem(KIT_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveKitState(kitState) {
    try {
      localStorage.setItem(KIT_KEY, JSON.stringify(kitState));
    } catch {
      // Ignore storage errors.
    }
  }

  function updateKitProgress(kitState) {
    if (!kitProgress) return;
    const checkedCount = KIT_ITEMS.filter((_, i) => Boolean(kitState[`item-${i}`])).length;
    kitProgress.textContent = `${checkedCount} / ${KIT_ITEMS.length}`;
  }

  function renderKitChecklist() {
    const kitState = loadKitState();
    kitChecklist.innerHTML = "";
    updateKitProgress(kitState);

    KIT_ITEMS.forEach((item, idx) => {
      const key = `item-${idx}`;
      const li = document.createElement("li");
      const label = document.createElement("label");
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = Boolean(kitState[key]);
      checkbox.addEventListener("change", () => {
        const next = loadKitState();
        next[key] = checkbox.checked;
        saveKitState(next);
        updateKitProgress(next);
      });
      const text = document.createElement("span");
      text.textContent = item;
      label.append(checkbox, text);
      li.appendChild(label);
      kitChecklist.appendChild(li);
    });
  }

  function restoreLocationFromHash() {
    const hash = window.location.hash.replace(/^#/, "");
    if (!hash) return;
    const params = new URLSearchParams(hash);
    const lat = parseFloat(params.get("lat"));
    const lng = parseFloat(params.get("lng"));
    const q = params.get("q") || "Shared Location";
    if (!Number.isNaN(lat) && !Number.isNaN(lng)) {
      locationInput.value = q;
      setLocation(lat, lng, q);
    }
  }

  function syncAutoRefresh() {
    if (state.autoRefreshTimer) {
      clearInterval(state.autoRefreshTimer);
      state.autoRefreshTimer = null;
    }
    if (autoRefreshCheckbox && autoRefreshCheckbox.checked) {
      state.autoRefreshTimer = setInterval(() => loadDisasterFeeds(), 300000);
    }
  }

  // Event listeners
  Shared.initTheme(themeToggle);
  Shared.initExternalRedirectGuard();

  searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    geocodeLocation(locationInput.value);
  });

  geolocateBtn.addEventListener("click", () => {
    if (!navigator.geolocation) {
      errorBanner.textContent = "Geolocation is not supported by your browser.";
      errorBanner.hidden = false;
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation(
          pos.coords.latitude,
          pos.coords.longitude,
          "My Current Location"
        );
      },
      (err) => {
        errorBanner.textContent = `Could not get location: ${err.message}`;
        errorBanner.hidden = false;
      },
      { enableHighAccuracy: false, timeout: 10000 }
    );
  });

  ewLocateBtn.addEventListener("click", () => {
    if (state.topAlert) focusEvent(state.topAlert);
  });

  ewDismissBtn.addEventListener("click", () => {
    state.ewDismissed = true;
    earlyWarningBar.hidden = true;
  });

  drawerCloseBtn.addEventListener("click", () => {
    eventDrawer.hidden = true;
  });

  copyLocationBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      copyLocationBtn.textContent = "Copied!";
      setTimeout(() => {
        copyLocationBtn.textContent = "Share";
      }, 1500);
    } catch {
      copyLocationBtn.textContent = "Copy URL";
    }
  });

  clearLocationBtn.addEventListener("click", clearLocation);
  refreshBtn.addEventListener("click", () => loadDisasterFeeds());
  autoRefreshCheckbox.addEventListener("change", syncAutoRefresh);
  exportBtn.addEventListener("click", exportCsv);
  resetFiltersBtn.addEventListener("click", resetAllFilters);

  basemapSelect.addEventListener("change", () => {
    const choice = BASEMAPS[basemapSelect.value] || BASEMAPS.satellite;
    map.removeLayer(tileLayer);
    tileLayer = L.tileLayer(choice.url, {
      maxZoom: 18,
      attribution: choice.attribution,
    }).addTo(map);
  });

  shadingToggle.addEventListener("change", () => {
    state.showShading = shadingToggle.checked;
    renderMapMarkers();
  });

  resetMapBtn.addEventListener("click", () => {
    map.flyTo([INDIA_CENTER.lat, INDIA_CENTER.lng], INDIA_CENTER.zoom, {
      duration: 0.7,
    });
  });

  categoryFilters.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-category]");
    if (!btn) return;
    state.category = btn.dataset.category;
    categoryFilters
      .querySelectorAll(".chip")
      .forEach((c) => c.classList.toggle("active", c === btn));
    applyFiltersAndRender();
  });

  function toLocalInputString(ms) {
    const d = new Date(ms);
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(
      d.getDate()
    )}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  timeSelect.addEventListener("change", () => {
    if (timeSelect.value === "custom") {
      state.customDateActive = true;
      customDateRow.hidden = false;
      if (!dateFromInput.value) {
        dateFromInput.value = toLocalInputString(Date.now() - 48 * 3600000);
      }
      if (!dateToInput.value) {
        dateToInput.value = toLocalInputString(Date.now());
      }
      updateCustomDates(false);
    } else {
      state.customDateActive = false;
      customDateRow.hidden = true;
      state.timeHours = Number(timeSelect.value);
      if (state.customRangeFetched) {
        loadDisasterFeeds();
      } else {
        applyFiltersAndRender();
      }
    }
  });

  function updateCustomDates(fetchIfOlder = true) {
    const fromMs = dateFromInput.value ? Date.parse(dateFromInput.value) : null;
    const toMs = dateToInput.value ? Date.parse(dateToInput.value) : null;

    if (fromMs != null && toMs != null && fromMs > toMs) {
      if (dateRangeHint) {
        dateRangeHint.textContent = "From must be before To";
        dateRangeHint.style.color = "var(--danger)";
      }
      return;
    }

    if (dateRangeHint) {
      dateRangeHint.textContent = "Local time";
      dateRangeHint.style.color = "";
    }

    state.dateFromMs = Number.isNaN(fromMs) ? null : fromMs;
    state.dateToMs = Number.isNaN(toMs) ? null : toMs;

    const sevenDaysAgo = Date.now() - 7 * 86400000;
    if (
      fetchIfOlder &&
      state.dateFromMs != null &&
      state.dateToMs != null &&
      (state.dateFromMs < sevenDaysAgo || state.customRangeFetched)
    ) {
      loadDisasterFeeds({ fromMs: state.dateFromMs, toMs: state.dateToMs });
    } else {
      applyFiltersAndRender();
    }
  }

  dateFromInput.addEventListener("change", () => updateCustomDates(false));
  dateToInput.addEventListener("change", () => updateCustomDates(false));
  if (applyDateBtn) {
    applyDateBtn.addEventListener("click", () => updateCustomDates(true));
  }

  countryFilterSelect.addEventListener("change", () => {
    state.countryFilter = countryFilterSelect.value;
    applyFiltersAndRender();
  });

  magSelect.addEventListener("change", () => {
    state.magTier = magSelect.value;
    applyFiltersAndRender();
  });

  sortSelect.addEventListener("change", () => {
    state.sortBy = sortSelect.value;
    applyFiltersAndRender();
  });

  safetyBtn.addEventListener("click", () => {
    safetyModal.showModal();
    const body = safetyModal.querySelector(".modal-body");
    if (body) body.scrollTop = 0;
  });
  closeSafetyBtn.addEventListener("click", () => safetyModal.close());
  safetyModal.addEventListener("click", (e) => {
    if (e.target === safetyModal) safetyModal.close();
  });
  countrySelect.addEventListener("change", () => {
    setCountryCode(countrySelect.value);
  });
  resetKitBtn.addEventListener("click", () => {
    saveKitState({});
    renderKitChecklist();
  });
  if (printKitBtn) {
    printKitBtn.addEventListener("click", () => window.print());
  }

  // Boot
  initCountrySelect();
  renderKitChecklist();
  updateLocalClock();
  setInterval(updateLocalClock, 1000);
  syncAutoRefresh();
  restoreLocationFromHash();
  loadDisasterFeeds();
})();
