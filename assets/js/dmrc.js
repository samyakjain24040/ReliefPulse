(function () {
  "use strict";

  const Shared = window.ReliefPulseShared;
  const CHARITIES = window.RELIEFPULSE_CHARITIES || [];

  Shared.initTheme(document.getElementById("theme-toggle"));
  Shared.initExternalRedirectGuard();

  const grid = document.getElementById("charity-grid");
  const filterInput = document.getElementById("charity-filter");

  function renderCharities(query) {
    const q = (query || "").trim().toLowerCase();
    const list = CHARITIES.filter(
      (c) =>
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.region.toLowerCase().includes(q) ||
        c.focus.toLowerCase().includes(q)
    );
    grid.innerHTML = "";
    if (!list.length) {
      grid.innerHTML =
        '<p class="muted-note">No charities match your search.</p>';
      return;
    }
    for (const c of list) {
      const card = document.createElement("article");
      card.className = "guide-card";

      const h4 = document.createElement("h4");
      h4.textContent = c.name;

      const reg = document.createElement("span");
      reg.className = "badge";
      reg.style.marginBottom = "0.35rem";
      reg.style.display = "inline-block";
      reg.textContent = c.region;

      const p = document.createElement("p");
      p.textContent = c.focus;
      p.style.marginBottom = "0.5rem";

      const a = document.createElement("a");
      a.href = c.url;
      a.dataset.external = "1";
      a.className = "link-btn";
      a.textContent = "Visit Official Website ↗";

      card.append(h4, reg, p, a);
      grid.appendChild(card);
    }
  }

  renderCharities("");
  filterInput.addEventListener("input", () =>
    renderCharities(filterInput.value)
  );

  const scalesContainer = document.getElementById("scales-container");
  const SCALES = window.RELIEFPULSE_SCALES || {};
  if (scalesContainer) {
    Object.values(SCALES).forEach((scale) => {
      const wrap = document.createElement("div");
      wrap.className = "guide-card";
      const h4 = document.createElement("h4");
      h4.textContent = scale.title;
      h4.style.marginBottom = "0.5rem";

      const table = document.createElement("table");
      table.className = "scale-table";
      table.innerHTML = `
        <thead>
          <tr>
            <th>${Shared.escapeHtml(scale.unitLabel)}</th>
            <th>Classification</th>
            <th>Typical Impact &amp; Disaster Management Action</th>
          </tr>
        </thead>
        <tbody>
          ${scale.tiers
            .map(
              (t) => `
            <tr>
              <td><strong>${Shared.escapeHtml(t.range)}</strong></td>
              <td>${Shared.escapeHtml(t.name)}</td>
              <td>${Shared.escapeHtml(t.action)}</td>
            </tr>`
            )
            .join("")}
        </tbody>
      `;
      const scrollWrap = document.createElement("div");
      scrollWrap.className = "table-scroll";
      scrollWrap.appendChild(table);
      wrap.append(h4, scrollWrap);
      scalesContainer.appendChild(wrap);
    });
  }
})();
