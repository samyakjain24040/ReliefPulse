(function (global) {
  "use strict";

  const THEME_KEY = "reliefpulse-theme";

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeExternalUrl(url) {
    try {
      const parsed = new URL(url);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        return parsed.href;
      }
    } catch {
      // Ignore invalid URL.
    }
    return "https://earthquake.usgs.gov/";
  }

  function formatLocalDateTime(timestampMs, includeTz = false) {
    try {
      const opts = { dateStyle: "medium", timeStyle: "short" };
      if (includeTz) {
        opts.timeStyle = "medium";
        opts.timeZoneName = "short";
      }
      return new Intl.DateTimeFormat(undefined, opts).format(
        new Date(timestampMs)
      );
    } catch {
      return new Date(timestampMs).toLocaleString();
    }
  }

  function detectEnvironment(pathname, hostname) {
    const prMatch = pathname.match(/\/pr-preview\/(pr-\d+)/);
    if (prMatch) return `PR Preview (${prMatch[1]})`;
    if (hostname.endsWith("github.io")) return "GitHub Pages";
    if (hostname === "localhost" || hostname === "127.0.0.1") return "Local";
    return hostname ? "Deployed" : "Local File";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage errors.
    }
  }

  function initTheme(toggleBtn) {
    let saved = null;
    try {
      saved = localStorage.getItem(THEME_KEY);
    } catch {
      // Ignore storage errors.
    }
    applyTheme(saved === "light" || saved === "dark" ? saved : "dark");

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const next =
          document.documentElement.getAttribute("data-theme") === "dark"
            ? "light"
            : "dark";
        applyTheme(next);
      });
    }
  }

  function initExternalRedirectGuard() {
    const modal = document.getElementById("external-confirm-modal");
    const targetUrl = document.getElementById("ext-target-url");
    const proceed = document.getElementById("ext-proceed-link");
    const cancelBtn = document.getElementById("ext-cancel-btn");
    const cancelX = document.getElementById("ext-cancel-x");

    if (!modal || !targetUrl || !proceed) return;

    if (cancelBtn) cancelBtn.addEventListener("click", () => modal.close());
    if (cancelX) cancelX.addEventListener("click", () => modal.close());
    proceed.addEventListener("click", () => modal.close());
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.close();
    });

    document.addEventListener("click", (e) => {
      const link = e.target.closest("a[data-external='1']");
      if (!link) return;
      e.preventDefault();
      const safeUrl = safeExternalUrl(link.href);
      targetUrl.textContent = safeUrl;
      proceed.href = safeUrl;
      modal.showModal();
    });
  }

  global.ReliefPulseShared = {
    escapeHtml,
    safeExternalUrl,
    formatLocalDateTime,
    detectEnvironment,
    initTheme,
    initExternalRedirectGuard,
  };
})(window);
