/* ============================================================
   OldApps v4 — 11-main.js
   Arranque: preferencias, modo ancho/estrecho, eventos (búsqueda,
   chips, drawer, scroll, teclado, resize) y render inicial.
   ============================================================ */
(function () {
  "use strict";
  var UI = window.OLDA_UI;
  var S;

  /* ---------- preferencias ---------- */
  UI.applyPrefs = function () {
    var b = document.body;
    b.className = b.className.replace(/\s?bigtext/g, "");
    if (S.big) { UI.addClass(b, "bigtext"); }
    UI.$("langBadge").innerHTML = S.lang.toUpperCase();
    UI.$("q").setAttribute("placeholder", UI.T("searchHint"));
  };

  /* ---------- ancho/estrecho (dos paneles vs overlay) ---------- */
  UI.applyWide = function () {
    var w = window.innerWidth || 320;
    var wide = w >= 1024;
    if (wide !== S.wide) {
      S.wide = wide;
      var b = document.body;
      if (wide) { UI.addClass(b, "wide"); UI.rmClass(b, "narrow"); }
      else { UI.rmClass(b, "wide"); UI.addClass(b, "narrow"); }
      if (!wide) { UI.closeDrawer(); }
      /* al cerrar el modo ancho, la animación de entrada del detalle
         no debe volver a dispararse: la quitamos */
      if (wide && S.opened) { UI.openDetail(S.opened.id); }
    }
  };

  /* ---------- búsqueda ---------- */
  function bindSearch() {
    var q = UI.$("q");
    var box = UI.$("searchbox");
    function onSearchChange() {
      if (q.value !== S.lastQ) {
        S.lastQ = q.value;
        S.q = q.value;
        S.rendered = 0;
        UI.compute();
      }
      if (q.value) { UI.addClass(box, "active"); } else { UI.rmClass(box, "active"); }
    }
    /* FIX v5: oninput cubre pegar texto y autocompletar del teclado
       (onkeyup solo responde a teclas físicas). Se ligan ambos; el
       guard S.lastQ evita computar dos veces. */
    if ("oninput" in q) { q.oninput = onSearchChange; }
    q.onkeyup = onSearchChange;
    /* navegadores muy viejos sin oninput: al menos onchange */
    q.onchange = onSearchChange;
    q.onfocus = function () { UI.addClass(box, "active"); };
    UI.$("sclear").onclick = function () {
      q.value = ""; S.q = ""; S.lastQ = ""; S.rendered = 0;
      UI.rmClass(box, "active");
      UI.compute();
    };
  }

  /* ---------- estadísticas al pie ---------- */
  function renderStats() {
    var el = UI.$("statsbar");
    if (!el) { return; }
    var n = window.OLDA_APPS.length;
    var v = 0, i;
    for (i = 0; i < n; i++) { v += (window.OLDA_APPS[i].dl || []).length; }
    el.innerHTML = UI.T("stats").replace("{n}", "<b>" + n + "</b>")
      .replace("{v}", "<b>" + v + "</b>")
      .replace("{d}", (window.OLDA_META && window.OLDA_META.gen) || "");
  }

  /* ---------- render inicial ---------- */
  function renderAll() {
    UI.renderDrawer();
    UI.refreshChips();
    UI.compute();
    if (S.pendingApp) {
      UI.openDetail(S.pendingApp);
      S.pendingApp = null;
    }
    UI.$("q").value = S.q || "";
    if (S.q) { UI.addClass(UI.$("searchbox"), "active"); }
  }

  /* ---------- arranque ---------- */
  UI.boot = function () {
    S = UI.S;
    UI.readHash();
    UI.applyPrefs();
    UI.applyWide();
    /* pantallas estrechas nunca entran en la rama diff de applyWide */
    if (S.wide === null) { S.wide = false; UI.applyWide(); }
    UI.attachRipples();
    bindSearch();
    UI.$("morebtn").onclick = function () { UI.renderList(); };
    UI.$("drawerBtn").onclick = function () {
      if (S.wide) { return; }
      if (UI.hasClass(document.body, "drawer-open")) { UI.closeDrawer(); } else { UI.openDrawer(); }
    };
    UI.$("drawer-mask").onclick = function () { UI.closeDrawer(); };
    UI.$("searchBtn").onclick = function () { UI.$("q").focus(); };
    UI.$("langBtn").onclick = function () {
      S.lang = S.lang === "es" ? "en" : "es";
      UI.store("olda.lang", S.lang);
      UI.applyPrefs(); UI.renderDrawer(); UI.refreshChips(); UI.compute();
    };
    UI.$("menuBtn").onclick = function (e) { e = e || window.event; UI.openDD("menu", this); };
    UI.$("backBtn").onclick = function () { UI.closeDetail(); };
    UI.$("sp-andr").onclick = function () { UI.openDD("andr", this); };
    UI.$("sp-cpu").onclick = function () { UI.openDD("cpu", this); };
    UI.$("sp-st").onclick = function () { UI.openDD("st", this); };
    UI.$("sp-sort").onclick = function () { UI.openDD("sort", this); };
    UI.$("ddmask").onclick = function () { UI.closeDD(); };
    UI.$("dlgclose").onclick = function () { UI.closeDialog(); };
    UI.$("neonq").onclick = function (e) {
      e = e || window.event;
      if (e.stopPropagation) { e.stopPropagation(); }
      UI.openNeon();
      return false;
    };
    UI.$("dwPolicy").onclick = function (e) {
      e = e || window.event;
      if (e.preventDefault) { e.preventDefault(); }
      UI.openDialog(UI.T("mPolicy"), UI.T("policyHtml"));
      return false;
    };

    /* scroll: FAB + elevación de la app bar
       (FIX v5: el umbral era 500px y con 36 tarjetas en una pantalla
       alta apenas hay 245px de scroll: el FAB nunca aparecía en PC) */
    window.onscroll = function () {
      var y = window.pageYOffset || document.documentElement.scrollTop || 0;
      UI.setFab(y > 200);
      var ab = UI.$("appbar");
      if (y > 4) { UI.addClass(ab, "scrolled"); } else { UI.rmClass(ab, "scrolled"); }
    };

    /* FAB: subir suave */
    UI.$("fab").onclick = function () {
      var start = window.pageYOffset || 0;
      var step = Math.max(16, Math.round(start / 12));
      var iv = window.setInterval(function () {
        var y = window.pageYOffset || document.documentElement.scrollTop || 0;
        if (y <= 0) { window.clearInterval(iv); return; }
        window.scrollTo(0, Math.max(0, y - step));
      }, 16);
      window.setTimeout(function () { window.clearInterval(iv); window.scrollTo(0, 0); }, 700);
    };

    /* resize / orientación */
    function onResize() {
      UI.applyWide();
    }
    if (window.addEventListener) {
      window.addEventListener("resize", onResize, false);
      window.addEventListener("orientationchange", onResize, false);
    } else {
      window.onresize = onResize;
    }

    /* teclado */
    document.onkeydown = function (e) {
      e = e || window.event;
      if (e.keyCode === 27) {
        UI.closeDD(); UI.closeDialog(); UI.closeDrawer();
        if (UI.hasClass(document.body, "detail-open")) { UI.closeDetail(); }
      }
      if (e.keyCode === 13 && document.activeElement && document.activeElement.id === "q") {
        if (S.results.length) { UI.openDetail(S.results[0].a.id); }
      }
    };

    renderStats();
    renderAll();
  };

  /* autoarranque (DOM ya cargado: scripts al final del body) */
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { UI.boot(); }, false);
  } else {
    UI.boot();
  }
})();
