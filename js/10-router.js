/* ============================================================
   OldApps v4 — 10-router.js
   Enrutado por hash (#q=…&cat=…&a=…): la búsqueda, filtros y
   app abierta quedan en la URL para poder compartir estados.
   ============================================================ */
(function () {
  "use strict";
  var UI = window.OLDA_UI;

  UI.writeHash = function () {
    var S = UI.S;
    var h = [];
    if (S.q) { h.push("q=" + encodeURIComponent(S.q)); }
    if (S.cat !== "all") { h.push("cat=" + S.cat); }
    if (S.andr !== "all") { h.push("and=" + S.andr); }
    if (S.cpu !== "all") { h.push("cpu=" + S.cpu); }
    if (S.st !== "all") { h.push("st=" + S.st); }
    if (S.opened) { h.push("a=" + S.opened.id); }
    try { window.location.hash = h.length ? "#" + h.join("&") : "#"; } catch (e) {}
  };

  UI.readHash = function () {
    var h = (window.location.hash || "").replace(/^#/, "");
    if (!h) { return; }
    var parts = h.split("&"), i, kv;
    for (i = 0; i < parts.length; i++) {
      kv = parts[i].split("=");
      if (kv.length < 2) { continue; }
      var k = kv[0], v = decodeURIComponent(kv.slice(1).join("="));
      if (k === "q") { UI.S.q = v; }
      else if (k === "cat") { UI.S.cat = v; }
      else if (k === "and") { UI.S.andr = v; }
      else if (k === "cpu") { UI.S.cpu = v; }
      else if (k === "st") { UI.S.st = v; }
      else if (k === "a") { UI.S.pendingApp = v; }
    }
  };
})();
