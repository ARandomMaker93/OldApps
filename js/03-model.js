/* ============================================================
   OldApps v5.1 — 03-model.js
   Estado global (S), filtros (matchFilters) y el pipeline
   compute(): filtra → puntúa → ordena → dispara renders.
   NUEVO v5.1: filterActive() y countFiltered() para que los
   contadores (drawer y barra) reflejen los filtros activos.
   ============================================================ */
(function () {
  "use strict";
  var UI = window.OLDA_UI;

  UI.S = {
    lang: UI.load("olda.lang", ((navigator.language || "es").indexOf("en") === 0 ? "en" : "es")),
    big: UI.load("olda.big", "0") === "1",
    grid: UI.load("olda.grid", "0") === "1",
    icons: UI.load("olda.icons", "1") === "1",
    q: "", cat: "all", andr: "all", cpu: "all", st: "all", sort: "rel",
    rendered: 0, results: [], opened: null, lastQ: "", wide: null, pendingApp: null
  };
  UI.CHUNK = 36;

  /* bandas de Android por API level */
  var ANDR = { "1.0-2.2": 8, "2.3": 10, "3.x": 13, "4.0": 15, "4.1-4.3": 18, "4.4": 19 };
  UI.ANDR = ANDR;

  /* ignoreCat=true omite el filtro de categoría: lo usa el drawer
     para contar cuántas apps verías al pulsar cada categoría. */
  UI.matchFilters = function (a, ignoreCat) {
    var S = UI.S;
    if (!ignoreCat && S.cat !== "all" && a.c !== S.cat) { return false; }
    if (S.andr !== "all") {
      var lim = ANDR[S.andr];
      if (!(typeof a.a === "number" && a.a <= lim)) { return false; }
    }
    if (S.cpu !== "all") {
      var ro = a.ro || [];
      var ok2 = false;
      if (S.cpu === "armv7") { ok2 = ro.indexOf("armv7") > -1; }
      else if (S.cpu === "armv6v5") { ok2 = ro.indexOf("armv5") > -1 || ro.indexOf("armv6") > -1; }
      else if (S.cpu === "tegra2") { ok2 = ro.indexOf("tegra2") > -1; }
      else if (S.cpu === "x86") { ok2 = ro.indexOf("x86") > -1; }
      if (!ok2) { return false; }
    }
    if (S.st === "works" && a.w !== "y") { return false; }
    if (S.st === "broken" && a.w === "y") { return false; }
    if (S.st === "maintained" && a.st !== "active") { return false; }
    if (S.st === "legacy" && a.st === "active") { return false; }
    if (S.st === "dead" && a.st !== "dead") { return false; }
    return true;
  };

  UI.catName = function (id) {
    var cats = window.OLDA_CATS, i;
    for (i = 0; i < cats.length; i++) {
      if (cats[i].id === id) { return UI.S.lang === "es" ? cats[i].es : cats[i].en; }
    }
    return id;
  };

  /* ¿hay algún filtro activo? (ordenar no cuenta: no cambia cuántas
     apps se ven) — lo usan la barra de contador y las stats del drawer */
  UI.filterActive = function () {
    var S = UI.S;
    return !!(S.q || S.cat !== "all" || S.andr !== "all" || S.cpu !== "all" || S.st !== "all");
  };

  /* cuántas apps cumplen los filtros actuales (+ búsqueda textual);
     ignoreCat=true excluye la categoría del recuento */
  UI.countFiltered = function (ignoreCat) {
    var qn = UI.norm(UI.S.q), qt = UI.tokens(UI.S.q);
    var n = 0, i, a;
    for (i = 0; i < window.OLDA_APPS.length; i++) {
      a = window.OLDA_APPS[i];
      if (!UI.matchFilters(a, ignoreCat)) { continue; }
      if (qn && UI.searchScore(a, qn, qt) <= 0) { continue; }
      n++;
    }
    return n;
  };

  UI.findApp = function (id) {
    var apps = window.OLDA_APPS;
    for (var i = 0; i < apps.length; i++) { if (apps[i].id === id) { return apps[i]; } }
    return null;
  };

  UI.compute = function () {
    var S = UI.S;
    var apps = window.OLDA_APPS;
    var qn = UI.norm(S.q);
    var qt = UI.tokens(S.q);
    var out = [];
    var i, a, sc;
    for (i = 0; i < apps.length; i++) {
      a = apps[i];
      if (!UI.matchFilters(a)) { continue; }
      sc = qn ? UI.searchScore(a, qn, qt) : (a.o ? 1.4 : 1);
      if (qn && sc <= 0) { continue; }
      out.push({ a: a, s: sc });
    }
    if (S.sort === "name") {
      out.sort(function (x, y) { return x.a.n < y.a.n ? -1 : (x.a.n > y.a.n ? 1 : 0); });
    } else if (S.sort === "size") {
      out.sort(function (x, y) {
        var sx = x.a.dl && x.a.dl[0] && x.a.dl[0].s ? x.a.dl[0].s : 999999999;
        var sy = y.a.dl && y.a.dl[0] && y.a.dl[0].s ? y.a.dl[0].s : 999999999;
        return sx - sy;
      });
    } else if (S.sort === "new") {
      out.sort(function (x, y) { return (y.a.lu || 0) - (x.a.lu || 0); });
    } else {
      out.sort(function (x, y) { return y.s - x.s || (x.a.n < y.a.n ? -1 : 1); });
    }
    S.results = out;
    S.rendered = 0;
    UI.renderHint();
    UI.renderList();
    UI.renderCount();
    UI.renderDrawerCounts();
  };
})();
