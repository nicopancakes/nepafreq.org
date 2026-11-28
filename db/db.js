(function () {
  "use strict";
  var ALLOWED = ["nepafreq.org", "cdpn.io", "codepen.io", "neparadio.org"];
  var host = location.hostname.toLowerCase();
  var ok = ALLOWED.some(function (d) { return host === d || host.endsWith("." + d); });
  window.__HOST_OK__ = ok;
  if (!ok) {
    console.error("[db] domain not allowed:", host);
    return;
  }
  var base = document.currentScript
    ? document.currentScript.src.replace(/[^\/]*$/, "")
    : "/db/";
  var URL_ = base + "https://nepafreq.org/db/data.json";
  var MAX = 3;

  function done(db) {
    window.DB = db;
    console.log("[db] OK,", db.frequencies.length, "frequencies");
    window.dispatchEvent(new Event("db-ready"));
  }
  function load(n) {
    fetch(URL_)
      .then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.json();
      })
      .then(function (data) {
        if (!data || !Array.isArray(data.frequencies)) throw new Error("bad data format");
        done(data);
      })
      .catch(function (err) {
        if (n < MAX) {
          console.warn("[db] retry", n + 1, err);
          setTimeout(function () { load(n + 1); }, 600 * n);
        } else {
          console.error("[db] failed after", MAX, "tries", err);
          done({ frequencies: [] });
        }
      });
  }
  load(1);
})();
