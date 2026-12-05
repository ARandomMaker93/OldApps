/* ============================================================
   OldApps v4 — 09-overlays.js
   Diálogos (ajustes, guías, política, NEON), snackbar, ripple
   y FAB (con animación de salida).
   ============================================================ */
(function () {
  "use strict";
  var UI = window.OLDA_UI;

  /* ---------- diálogo ---------- */
  UI.openDialog = function (title, html) {
    UI.$("dlgtitle").innerHTML = UI.esc(title);
    UI.$("dlgbody").innerHTML = html;
    UI.addClass(UI.$("dlgmask"), "open");
  };
  UI.closeDialog = function () { UI.rmClass(UI.$("dlgmask"), "open"); };

  /* ---------- guías ---------- */
  UI.openGuides = function () {
    var h = [];
    var g = window.OLDA_GUIDES || [];
    var i;
    for (i = 0; i < g.length; i++) {
      h.push("<h4>" + UI.esc(UI.S.lang === "es" ? g[i].es.t : g[i].en.t) + "</h4><p>" +
        UI.esc(UI.S.lang === "es" ? g[i].es.d : g[i].en.d) +
        " <a href='" + UI.esc(g[i].u) + "' target='_blank'>" + UI.T("openLink") + "</a></p>");
    }
    if (!g.length) { h.push("<p>" + UI.T("noGuides") + "</p>"); }
    UI.openDialog(UI.T("mGuides"), h.join(""));
  };
  UI.openNeon = function () { UI.openDialog(UI.T("neonTitle"), UI.T("neonHtml")); };

  /* ---------- ajustes ---------- */
  UI.openSettings = function () {
    var h = [];
    h.push("<div class='set-row' data-k='lang'><div class='lab'>" + UI.T("setLang") + "</div><div class='sub2'>" + (UI.S.lang === "es" ? "Español" : "English") + "</div></div>");
    h.push("<div class='set-row' data-k='icons'><div class='lab'>" + UI.T("setIcons") + "</div><div class='sub2'>" + UI.T("setIconsSub") + "</div></div>");
    h.push("<div class='set-row' data-k='big'><div class='lab'>" + UI.T("setBig") + "</div><div class='sub2'>" + UI.T("setBigSub") + "</div></div>");
    h.push("<div class='set-row' data-k='grid'><div class='lab'>" + UI.T("setGrid") + "</div><div class='sub2'>" + UI.T("setGridSub") + "</div></div>");
    h.push("<h4>" + UI.T("setReset") + "</h4><p><a href='#' id='resethref'>" + UI.T("setResetA") + "</a></p>");
    UI.openDialog(UI.T("mSettings"), h.join(""));
    var rows = UI.byClass(UI.$("dlgbody"), "set-row");
    for (var i = 0; i < rows.length; i++) {
      rows[i].onclick = function () {
        var k = this.getAttribute("data-k");
        if (k === "lang") {
          UI.S.lang = UI.S.lang === "es" ? "en" : "es";
          UI.store("olda.lang", UI.S.lang);
          UI.applyPrefs(); UI.renderDrawer(); UI.refreshChips(); UI.compute();
          UI.$("q").setAttribute("placeholder", UI.T("searchHint"));
          UI.closeDialog(); UI.openSettings();
        }
        else if (k === "icons") { UI.S.icons = !UI.S.icons; UI.store("olda.icons", UI.S.icons ? "1" : "0"); UI.compute(); UI.closeDialog(); UI.openSettings(); }
        else if (k === "big") { UI.S.big = !UI.S.big; UI.store("olda.big", UI.S.big ? "1" : "0"); UI.applyPrefs(); UI.closeDialog(); UI.openSettings(); }
        else if (k === "grid") { UI.S.grid = !UI.S.grid; UI.store("olda.grid", UI.S.grid ? "1" : "0"); UI.compute(); UI.closeDialog(); UI.openSettings(); }
      };
    }
    var rs = UI.$("resethref");
    if (rs) {
      rs.onclick = function (e) {
        e = e || window.event;
        if (e.preventDefault) { e.preventDefault(); }
        try {
          window.localStorage.removeItem("olda.lang");
          window.localStorage.removeItem("olda.icons");
          window.localStorage.removeItem("olda.big");
          window.localStorage.removeItem("olda.grid");
        } catch (ex) {}
        UI.S.lang = "es"; UI.S.icons = true; UI.S.big = false; UI.S.grid = false;
        UI.applyPrefs(); UI.closeDialog(); UI.renderDrawer(); UI.refreshChips(); UI.compute();
        UI.$("q").setAttribute("placeholder", UI.T("searchHint"));
        UI.toast(UI.T("resetDone"));
        return false;
      };
    }
  };

  /* ---------- snackbar ---------- */
  var toastTimer = null;
  UI.toast = function (msg) {
    var el = UI.$("toast");
    el.innerHTML = msg;
    UI.addClass(el, "show");
    if (toastTimer) { window.clearTimeout(toastTimer); }
    toastTimer = window.setTimeout(function () { UI.rmClass(el, "show"); }, 2400);
  };

  /* ---------- FAB ---------- */
  var fabTimer = null;
  UI.setFab = function (show) {
    var fab = UI.$("fab");
    if (show) {
      if (fabTimer) { window.clearTimeout(fabTimer); fabTimer = null; }
      if (!UI.hasClass(fab, "show")) {
        UI.addClass(fab, "show");
        UI.rmClass(fab, "hide-anim");
      }
    } else {
      if (UI.hasClass(fab, "show")) {
        UI.addClass(fab, "hide-anim");
        if (fabTimer) { window.clearTimeout(fabTimer); }
        fabTimer = window.setTimeout(function () {
          UI.rmClass(fab, "show");
          UI.rmClass(fab, "hide-anim");
          fabTimer = null;
        }, 190);
      }
    }
  };

  /* ---------- ripple ---------- */
  function rippleAt(el, x, y) {
    if (!document.createElement) { return; }
    var r = document.createElement("span");
    r.className = "rip-e";
    var w = el.offsetWidth || 40, h = el.offsetHeight || 40;
    var sz = Math.max(w, h) * 2;
    r.style.width = r.style.height = sz + "px";
    r.style.left = (x - sz / 2) + "px";
    r.style.top = (y - sz / 2) + "px";
    el.appendChild(r);
    window.setTimeout(function () {
      try {
        r.style.opacity = "0";
        if (r.style.webkitTransform !== undefined) { r.style.webkitTransform = "scale(1)"; }
        r.style.transform = "scale(1)";
      } catch (e) {}
    }, 10);
    window.setTimeout(function () {
      if (r.parentNode) { r.parentNode.removeChild(r); }
    }, 480);
  }

  UI.attachRipples = function () {
    if (document.addEventListener) {
      document.addEventListener("click", function (e) {
        e = e || window.event;
        var t = e.target || e.srcElement;
        while (t && t !== document.body) {
          if (UI.hasClass(t, "rip")) { break; }
          t = t.parentNode;
        }
        if (t && UI.hasClass(t, "rip") && t.getBoundingClientRect) {
          var rc = t.getBoundingClientRect();
          rippleAt(t, e.clientX - rc.left, e.clientY - rc.top);
        }
      }, false);
    }
  };
})();
