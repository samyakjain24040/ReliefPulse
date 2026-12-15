(function () {
  "use strict";

  const Shared = window.ReliefPulseShared;
  const themeToggle = document.getElementById("theme-toggle");
  const repTag = document.getElementById("rep-tag");
  const repTitle = document.getElementById("rep-title");
  const repSubtitle = document.getElementById("rep-subtitle");
  const repMetrics = document.getElementById("rep-metrics");
  const repScaleBox = document.getElementById("rep-scale-box");
  const repUrlPreview = document.getElementById("rep-url-preview");
  const repExternalBtn = document.getElementById("rep-external-btn");
  const repNewsStatus = document.getElementById("rep-news-status");
  const repNewsList = document.getElementById("rep-news-list");

  function getEventFromParams() {
    const params = new URLSearchParams(window.location.search);
    const lat = parseFloat(params.get("lat"));
    const lng = parseFloat(params.get("lng"));
    const timeMs = Number(params.get("time")) || Date.now();
    return {
      title: params.get("title") || "Disaster Event Report",
      category: params.get("cat") || "earthquake",
      categoryLabel: params.get("label") || "Event",
      source: params.get("src") || "Official Feed",
      lat: Number.isNaN(lat) ? 22.5937 : lat,
      lng: Number.isNaN(lng) ? 78.9629 : lng,
      mag: params.get("mag") || "",
      depth: params.get("depth") || "",
      tsunami: params.get("tsunami") === "1",
      timeMs,
      url: Shared.safeExternalUrl(params.get("url") || ""),
    };
  }

  async function loadRelatedNews(ev) {
    repNewsStatus.textContent = "Searching news...";
    repNewsList.innerHTML = "";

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
    )}&mode=ArtList&maxrecords=6&format=json&sort=DateDesc`;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);

    try {
      const res = await fetch(gdeltUrl, { signal: controller.signal });
      clearTimeout(timer);
      if (res.ok) {
        const data = await res.json();
        const articles = Array.isArray(data.articles) ? data.articles : [];
        if (articles.length) {
          repNewsStatus.textContent = `${articles.length} articles`;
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
              )} · ${Shared.escapeHtml(
              art.seendate ? art.seendate.slice(0, 8) : ""
            )}</span>
            `;
            repNewsList.appendChild(li);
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
          repNewsList.appendChild(googleLi);
          return;
        }
      }
    } catch {
      clearTimeout(timer);
    }

    repNewsStatus.textContent = "Google Search";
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
    repNewsList.appendChild(li);
  }

  Shared.initTheme(themeToggle);
  Shared.initExternalRedirectGuard();

  const ev = getEventFromParams();
  repTag.className = `tag tag-${ev.category}`;
  repTag.textContent = ev.categoryLabel;
  repTitle.textContent = ev.title;
  repSubtitle.textContent = `Source: ${ev.source} · Local Time: ${Shared.formatLocalDateTime(
    ev.timeMs,
    true
  )}`;

  const metrics = [
    { label: "Coordinates", value: `${ev.lat.toFixed(4)}, ${ev.lng.toFixed(4)}` },
    { label: "Source Agency", value: ev.source },
  ];
  if (ev.mag) metrics.push({ label: "Magnitude", value: `M${ev.mag}` });
  if (ev.depth) metrics.push({ label: "Depth", value: `${ev.depth} km` });
  if (ev.tsunami) metrics.push({ label: "Tsunami Flag", value: "ACTIVE" });

  repMetrics.innerHTML = metrics
    .map(
      (m) =>
        `<div class="report-metric"><span>${Shared.escapeHtml(
          m.label
        )}</span><strong>${Shared.escapeHtml(m.value)}</strong></div>`
    )
    .join("");

  if (repScaleBox && window.classifyDisasterEvent) {
    const tier = window.classifyDisasterEvent({
      category: ev.category,
      magnitude: ev.mag ? Number(ev.mag) : 0,
      title: ev.title,
    });
    repScaleBox.innerHTML = `<strong>Classification: ${Shared.escapeHtml(
      tier.name
    )} (${Shared.escapeHtml(tier.range)})</strong><br>${Shared.escapeHtml(
      tier.action
    )}`;
    repScaleBox.hidden = false;
  }

  repUrlPreview.textContent = ev.url;
  repExternalBtn.href = ev.url;

  const map = L.map("rep-map", {
    center: [ev.lat, ev.lng],
    zoom: 6,
  });

  L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    {
      maxZoom: 18,
      attribution: "Tiles &copy; Esri",
    }
  ).addTo(map);

  L.circleMarker([ev.lat, ev.lng], {
    radius: 10,
    color: "#ffffff",
    weight: 2,
    fillColor: "#ef4444",
    fillOpacity: 0.9,
  }).addTo(map);

  loadRelatedNews(ev);
})();
