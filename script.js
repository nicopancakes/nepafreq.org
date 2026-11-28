(function () {
  "use strict";
  const DB_SCRIPT = "https://nepafreq.org/db/db.js";
  let frequencies = [];
  let loaded = false;
  let currentCountyFilter = "all";
  const tbody = document.querySelector("#freqTable tbody");
  const searchInput = document.getElementById("searchInput");
  function showError() {
    if (tbody) {
      tbody.innerHTML = `
        <tr>
          <td colspan="4" style="text-align:center;padding:2.5rem;color:#c00;">
            Error loading database. Please check your connection and refresh the page.
          </td>
        </tr>`;
    }
  }
  function renderTable(data) {
    if (!tbody) return;

    if (!data || data.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="4" style="text-align:center;padding:2.5rem;color:#888;">
            No frequencies found.
          </td>
        </tr>`;
      return;
    }
    tbody.innerHTML = data
      .map(
        (item) => `
      <tr>
        <td><span class="freq">${escapeHtml(item.freq || "")}</span></td>
        <td>${escapeHtml(item.service || "")}</td>
        <td>${escapeHtml(item.county || "")}</td>
        <td>${escapeHtml(item.desc || "")}</td>
      </tr>`
      )
      .join("");
  }
  function useDatabase() {
    if (loaded) return true;
    if (window.DB && Array.isArray(window.DB.frequencies)) {
      if (window.DB.frequencies.length === 0) {
        console.error("[site] database is empty");
        showError();
        return false;
      }
      frequencies = window.DB.frequencies;
      loaded = true;
      console.log("[site] using database -", frequencies.length, "frequencies");
      filterFrequencies();
      return true;
    }
    return false;
  }

  function loadDatabase() {
    if (useDatabase()) return;
    const s = document.createElement("script");
    s.src = DB_SCRIPT;
    s.onerror = () => {
      console.error("[site] failed to load", DB_SCRIPT);
      showError();
    };
    document.head.appendChild(s);
    setTimeout(() => {
      if (!loaded && !(window.DB && window.DB.frequencies && window.DB.frequencies.length === 0)) {
        console.error("[site] timed out waiting for database");
        showError();
      }
    }, 10000);
  }

  function filterFrequencies() {
    const term = (searchInput?.value || "").toLowerCase().trim();
    let filtered = frequencies;

    if (currentCountyFilter !== "all") {
      filtered = filtered.filter((f) => f.county === currentCountyFilter);
    }

    if (term) {
      filtered = filtered.filter(
        (f) =>
          (f.freq && f.freq.toLowerCase().includes(term)) ||
          (f.service && f.service.toLowerCase().includes(term)) ||
          (f.county && f.county.toLowerCase().includes(term)) ||
          (f.desc && f.desc.toLowerCase().includes(term))
      );
    }

    renderTable(filtered);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function setupEvents() {
    if (searchInput) {
      searchInput.addEventListener("input", filterFrequencies);
    }

    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document
          .querySelectorAll(".filter-btn")
          .forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentCountyFilter = btn.dataset.county || "all";
        filterFrequencies();
      });
    });
  }
  window.addEventListener("db-ready", useDatabase);
  document.addEventListener("DOMContentLoaded", () => {
    setupEvents();
    loadDatabase();
  });
})();
