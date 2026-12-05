/* ============================================================
   OldApps v4 — 05-chips.js
   Chips de filtro + dropdown Lollipop (posicionado bajo el
   ancla, limitado al viewport) + acciones del menú de 3 puntos.
   ============================================================ */
(function () {
  "use strict";
  var UI = window.OLDA_UI;

  var ANDR_LABEL = { "all": "andrAll", "1.0-2.2": "1.0-2.2", "2.3": "2.3", "3.x": "3.x", "4.0": "4.0", "4.1-4.3": "4.1-4.3", "4.4": "4.4" };
  var CPU_LABEL = { "all": "cpuAll", "armv7": "cpuV7", "armv6v5": "cpuV67", "tegra2": "cpuT2", "x86": "cpuX86" };
  var ST_LABEL = { "all": "stAll", "works": "stWorks", "broken": "stBroken", "maintained": "stMaint", "legacy": "stLeg", "dead": "stDead" };
  var SORT_LABEL = { "rel": "sortRel", "name": "sortName", "size": "sortSize", "new": "sortNew" };

  UI.refreshChips = function () {
    var chips = [["sp-andr", ANDR_LABEL[UI.S.andr]], ["sp-cpu", CPU_LABEL[UI.S.cpu]], ["sp-st", ST_LABEL[UI.S.st]], ["sp-sort", SORT_LABEL[UI.S.sort]]];
    for (var i = 0; i < chips.length; i++) {
      var el = UI.$(chips[i][0]);
      var txt = UI.byClass(el, "ch-txt")[0];
      if (txt) { txt.innerHTML = UI.esc(UI.T(chips[i][1])); }
      var sel = (chips[i][0] === "sp-sort" && UI.S.sort !== "rel") ||
        (chips[i][0] === "sp-andr" && UI.S.andr !== "all") ||
        (chips[i][0] === "sp-cpu" && UI.S.cpu !== "all") ||
        (chips[i][0] === "sp-st" && UI.S.st !== "all");
      if (sel) { UI.addClass(el, "sel"); } else { UI.rmClass(el, "sel"); }
    }
  };

  var DD = null;
  UI.closeDD = function () {
    DD = null;
    UI.rmClass(UI.$("ddmask"), "open");
    UI.$("dd").style.display = "none";
  };

  UI.openDD = function (kind, anchor) {
    var items = [], key, i;
    if (kind === "andr") {
      for (key in ANDR_LABEL) { if (ANDR_LABEL.hasOwnProperty(key)) { items.push({ v: key, l: UI.T(ANDR_LABEL[key]), s: UI.S.andr === key }); } }
    } else if (kind === "cpu") {
      for (key in CPU_LABEL) { if (CPU_LABEL.hasOwnProperty(key)) { items.push({ v: key, l: UI.T(CPU_LABEL[key]), s: UI.S.cpu === key }); } }
    } else if (kind === "st") {
      for (key in ST_LABEL) { if (ST_LABEL.hasOwnProperty(key)) { items.push({ v: key, l: UI.T(ST_LABEL[key]), s: UI.S.st === key }); } }
    } else if (kind === "sort") {
      for (key in SORT_LABEL) { if (SORT_LABEL.hasOwnProperty(key)) { items.push({ v: key, l: UI.T(SORT_LABEL[key]), s: UI.S.sort === key }); } }
    } else if (kind === "menu") {
      items = [
        { v: "settings", l: UI.T("mSettings"), ic: "M19.4 13a7 7 0 0 0 .1-1 7 7 0 0 0-.1-1l2.1-1.7a.5.5 0 0 0 .1-.6l-2-3.4a.5.5 0 0 0-.6-.2l-2.5 1a7 7 0 0 0-1.7-1l-.4-2.6a.5.5 0 0 0-.5-.4h-4a.5.5 0 0 0-.5.4l-.4 2.6a7 7 0 0 0-1.7 1l-2.5-1a.5.5 0 0 0-.6.2l-2 3.4a.5.5 0 0 0 .1.6L4.6 11a7 7 0 0 0-.1 1 7 7 0 0 0 .1 1l-2.1 1.7a.5.5 0 0 0-.1.6l2 3.4c.1.2.4.3.6.2l2.5-1a7 7 0 0 0 1.7 1l.4 2.6c0 .2.3.4.5.4h4c.2 0 .5-.2.5-.4l.4-2.6a7 7 0 0 0 1.7-1l2.5 1c.2.1.5 0 .6-.2l2-3.4a.5.5 0 0 0-.1-.6zM12 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z" },
        { v: "random", l: UI.T("mRandom"), ic: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-4.5 6a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm9 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zM12 18c-2.8 0-5-1.8-5-4h10c0 2.2-2.2 4-5 4z" },
        { v: "policy", l: UI.T("mPolicy"), ic: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zm-1 7V3.5L18.5 9zM8 13h8v2H8zm0 4h8v2H8z" },
        { v: "guides", l: UI.T("mGuides"), ic: "M18 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zM6 4h5v8l-2.5-1.5L6 12z" },
        { v: "about", l: UI.T("mAbout"), ic: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-6h2zm0-8h-2V7h2z" }
      ];
    }
    var h = [];
    for (i = 0; i < items.length; i++) {
      h.push("<div class='dd-item" + (items[i].s ? " sel" : "") + "' data-v='" + UI.esc(items[i].v) + "'>" +
        (items[i].ic ? "<svg viewBox='0 0 24 24' style='width:18px;height:18px;fill:#9AA0A6;vertical-align:-4px;margin-right:12px;'><path d='" + items[i].ic + "'/></svg>" : "") +
        UI.esc(items[i].l) + (items[i].s ? "<span class='dchk'>&#10003;</span>" : "") + "</div>");
    }
    var dd = UI.$("dd");
    dd.innerHTML = h.join("");
    dd.style.display = "block";
    var ap = anchor.getBoundingClientRect ? anchor.getBoundingClientRect() : { left: 0, top: 0, bottom: 0 };
    dd.style.left = "6px";
    dd.style.top = "6px";
    var dh = dd.offsetHeight || 300;
    var vw = document.documentElement.clientWidth || 320;
    var vh = window.innerHeight || 480;
    var left = Math.max(6, Math.min(ap.left, vw - 230));
    var top = ap.bottom + 4;
    if (top + dh > vh) { top = Math.max(6, vh - dh - 10); }
    dd.style.left = left + "px";
    dd.style.top = top + "px";
    UI.addClass(UI.$("ddmask"), "open");
    DD = kind;
    var els = UI.byClass(dd, "dd-item");
    for (i = 0; i < els.length; i++) {
      els[i].onclick = function () {
        var v = this.getAttribute("data-v");
        if (DD === "andr") { UI.S.andr = v; UI.S.rendered = 0; UI.refreshChips(); UI.compute(); }
        else if (DD === "cpu") { UI.S.cpu = v; UI.S.rendered = 0; UI.refreshChips(); UI.compute(); }
        else if (DD === "st") { UI.S.st = v; UI.S.rendered = 0; UI.refreshChips(); UI.compute(); }
        else if (DD === "sort") { UI.S.sort = v; UI.compute(); }
        else if (DD === "menu") { UI.menuAction(v); }
        UI.writeHash();
        UI.closeDD();
      };
    }
  };

  UI.menuAction = function (v) {
    if (v === "settings") { UI.openSettings(); }
    else if (v === "random") {
      var apps = window.OLDA_APPS;
      var a = apps[Math.floor(Math.random() * apps.length)];
      UI.openDetail(a.id);
    }
    else if (v === "policy") { UI.openDialog(UI.T("mPolicy"), UI.T("policyHtml")); }
    else if (v === "about") { UI.openDialog(UI.T("mAbout"), UI.T("aboutHtml")); }
    else if (v === "guides") { UI.openGuides(); }
  };
})();
