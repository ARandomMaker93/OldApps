/* ============================================================
   OldApps v4 — 06-drawer.js
   Navigation drawer con grupos, contadores por categoría y
  selección con barra de acento.
   ============================================================ */
(function () {
  "use strict";
  var UI = window.OLDA_UI;

  var CAT_ICONS = {
    "all": '<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>',
    "revival": '<path d="M13 3a9 9 0 0 0-9 9H1l4 4 4-4H6a7 7 0 1 1 7 7v2a9 9 0 0 0 0-18z"/>',
    "games-retro": '<path d="M7 6h10a5 5 0 0 1 5 5c0 2.8-2.2 5-5 5-1.6 0-3-.8-4-2h-2c-1 1.2-2.4 2-4 2a5 5 0 0 1-5-5c0-2.8 2.2-5 5-5zm1 3v2H6v2h2v2h2v-2h2v-2h-2V9zm8.5 1a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/>',
    "games-emu": '<path d="M9 6h6v2H9zM15 8h2v8h-2zM7 8h2v8H7zM15 16v2H9v-2zM17 10h2v4h-2zM5 10h2v4H5zM11 4h2v2h-2zM11 18h2v2h-2zM8 9h8v6H8z"/>',
    "games-puzzle": '<path d="M20.5 11H19V7a2 2 0 0 0-2-2h-4V3.5a1.5 1.5 0 1 0-3 0V5H6a2 2 0 0 0-2 2v3.8h1.5a1.7 1.7 0 1 1 0 3.4H4V18a2 2 0 0 0 2 2h3.8v-1.5a1.7 1.7 0 1 1 3.4 0V20H17a2 2 0 0 0 2-2v-4h1.5a1.5 1.5 0 1 0 0-3z"/>',
    "games-rpg": '<path d="M12 2 4 5v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V5zm-1 5h2v3h3v2h-3v4h-2v-4H8v-2h3z"/>',
    "games-action": '<path d="M7 2v11h3v9l7-12h-4l4-8z"/>',
    "browser": '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm7.9 6h-3a15 15 0 0 0-1.3-3.6A8 8 0 0 1 19.9 8zM12 4.2c.7 1 1.6 2.3 2 3.8h-4c.4-1.5 1.3-2.8 2-3.8zM4.3 14a8 8 0 0 1 0-4h3.2a17 17 0 0 0 0 4zm.8 2h2.9a15 15 0 0 0 1.3 3.6A8 8 0 0 1 5.1 16zm2.9-8H5.1a8 8 0 0 1 4.2-3.6A15 15 0 0 0 8 8zM12 19.8c-.7-1-1.6-2.3-2-3.8h4c-.4 1.5-1.3 2.8-2 3.8zM14.3 14H9.7a15 15 0 0 1 0-4h4.6a15 15 0 0 1 0 4zm.4 5.6a15 15 0 0 0 1.3-3.6h2.9a8 8 0 0 1-4.2 3.6zM16.6 14a17 17 0 0 0 0-4h3.1a8 8 0 0 1 0 4z"/>',
    "youtube": '<path d="M21.6 7.2a2.8 2.8 0 0 0-2-2C17.9 4.8 12 4.8 12 4.8s-5.9 0-7.6.4a2.8 2.8 0 0 0-2 2A29 29 0 0 0 2 12a29 29 0 0 0 .4 4.8 2.8 2.8 0 0 0 2 2c1.7.4 7.6.4 7.6.4s5.9 0 7.6-.4a2.8 2.8 0 0 0 2-2A29 29 0 0 0 22 12a29 29 0 0 0-.4-4.8zM10 15.2V8.8L15.5 12z"/>',
    "social": '<path d="M16 11a3 3 0 1 0-3-3 3 3 0 0 0 3 3zm-8 0a3 3 0 1 0-3-3 3 3 0 0 0 3 3zm0 2c-2.3 0-7 1.2-7 3.5V19h14v-2.5C15 14.2 10.3 13 8 13zm8 0c-.3 0-.6 0-1 .1a4.2 4.2 0 0 1 2 3.4V19h6v-2.5c0-2.3-4.7-3.5-7-3.5z"/>',
    "chat": '<path d="M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zM7 9h10v2H7zm0 4h7v2H7z"/>',
    "reddit": '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-3.5 6a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm7 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zM12 18c-2.8 0-5-1.8-5-4h10c0 2.2-2.2 4-5 4z"/>',
    "media": '<path d="M12 3v10.6A4 4 0 1 0 14 17V7h6V3zM9 17a2 2 0 1 1 2 2 2 2 0 0 1-2-2z"/>',
    "camera": '<path d="M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4zM9 3 7.2 5H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3.2L15 3zm3 14.4a5.4 5.4 0 1 1 0-10.8 5.4 5.4 0 0 1 0 10.8z"/>',
    "reading": '<path d="M18 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zM6 4h5v8l-2.5-1.5L6 12z"/>',
    "office": '<path d="M20 6h-4V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2H4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2zm-10-2h4v2h-4z"/>',
    "files": '<path d="M10 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-8z"/>',
    "tools": '<path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.7 4.7C.6 7.1 1 10.1 3 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1a1 1 0 0 0 1.4 0l2.3-2.3a1 1 0 0 0 0-1.4z"/>',
    "system": '<path d="M19.4 13a7 7 0 0 0 .1-1 7 7 0 0 0-.1-1l2.1-1.7a.5.5 0 0 0 .1-.6l-2-3.4a.5.5 0 0 0-.6-.2l-2.5 1a7 7 0 0 0-1.7-1l-.4-2.6a.5.5 0 0 0-.5-.4h-4a.5.5 0 0 0-.5.4l-.4 2.6a7 7 0 0 0-1.7 1l-2.5-1a.5.5 0 0 0-.6.2l-2 3.4a.5.5 0 0 0 .1.6L4.6 11a7 7 0 0 0-.1 1 7 7 0 0 0 .1 1l-2.1 1.7a.5.5 0 0 0-.1.6l2 3.4c.1.2.4.3.6.2l2.5-1a7 7 0 0 0 1.7 1l.4 2.6c0 .2.3.4.5.4h4c.2 0 .5-.2.5-.4l.4-2.6a7 7 0 0 0 1.7-1l2.5 1c.2.1.5 0 .6-.2l2-3.4a.5.5 0 0 0-.1-.6zM12 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z"/>',
    "network": '<path d="M12 21l3-3.7a4.7 4.7 0 0 0-6 0zM5.3 12.8a9.4 9.4 0 0 1 13.4 0l2.1-2.6a12.7 12.7 0 0 0-17.6 0zM8.7 17a6.1 6.1 0 0 1 6.6 0l1.6-2a8.8 8.8 0 0 0-9.8 0z"/>',
    "security": '<path d="M18 8h-1V6a5 5 0 0 0-10 0v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2zM9 6a3 3 0 0 1 6 0v2H9zm3 14a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"/>',
    "look": '<path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17l-6.1 3.6 1.4-6.8L2.2 9.1l6.9-.8z"/>',
    "maps": '<path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/>',
    "weather": '<path d="M19.4 10a6 6 0 0 0-11.6-1.5A4.8 4.8 0 0 0 6.5 18h12a4 4 0 0 0 .9-8z"/>',
    "time": '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 5h-2v6l5.2 3.1 1-1.7-4.2-2.5z"/>',
    "science": '<path d="M9 2h6v2H9zm1 4h4v5l5.5 9.6a1 1 0 0 1-.9 1.4H5.4a1 1 0 0 1-.9-1.4L10 11zm1 5.8L7.7 19h8.6L13 11.8V8h-2z"/>',
    "phone": '<path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1z"/>',
    "health": '<path d="M12 21s-7.5-4.6-10-9.3C.4 8.6 2.4 5 5.9 5c2 0 3.4 1 4.1 2.4h4C14.7 6 16.1 5 18.1 5c3.5 0 5.5 3.6 3.9 6.7C19.5 16.4 12 21 12 21z"/>',
    "finance": '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15.9V19h-2v-1.1a4 4 0 0 1-2.8-1.7l1.6-1.2A2.5 2.5 0 0 0 12 16c1 0 1.8-.5 1.8-1.1 0-.7-.6-1-2.4-1.5-1.9-.5-3.3-1.2-3.3-3 0-1.5 1.2-2.6 2.9-3V6h2v1.4a3.6 3.6 0 0 1 2.4 1.5l-1.5 1.2c-.4-.6-1-1-1.9-1-.9 0-1.5.4-1.5 1 0 .6.5.9 2.3 1.4 2 .5 3.4 1.3 3.4 3.1 0 1.6-1.2 2.8-3.2 3.3z"/>'
  };
  UI.CAT_ICONS = CAT_ICONS;

  function catCounts() {
    /* NUEVO v5.1: los contadores del drawer reflejan los filtros activos
       (Android, CPU, estado y búsqueda) — ignora la categoría, porque el
       drawer ES el selector de categoría: cada número dice cuántas apps
       verías al pulsarla con los filtros que ya pusiste. */
    var counts = { __all__: 0 }, i, a;
    var qn = UI.norm(UI.S.q), qt = UI.tokens(UI.S.q);
    for (i = 0; i < window.OLDA_APPS.length; i++) {
      a = window.OLDA_APPS[i];
      if (!UI.matchFilters(a, true)) { continue; }
      if (qn && UI.searchScore(a, qn, qt) <= 0) { continue; }
      counts[a.c] = (counts[a.c] || 0) + 1;
      counts.__all__++;
    }
    return counts;
  }

  UI.renderDrawer = function () {
    var groups = window.OLDA_GROUPS || [];
    var counts = catCounts();
    var on = UI.filterActive() ? " on" : "";   /* contadores resaltados si hay filtros */
    var h = [], i, j;
    for (i = 0; i < groups.length; i++) {
      var g = groups[i];
      var any = false;
      var inner = [];
      for (j = 0; j < g.cats.length; j++) {
        var cid = g.cats[j];
        var n = cid === "all" ? (counts.__all__ || 0) : (counts[cid] || 0);
        if (n === 0) { continue; }
        any = true;
        var icon = CAT_ICONS[cid] || CAT_ICONS.tools;
        inner.push("<div class='dw-item" + (UI.S.cat === cid ? " sel" : "") + "' data-c='" + cid + "'>" +
          "<span class='dw-ic'><svg viewBox='0 0 24 24'>" + icon + "</svg></span>" +
          "<span class='dw-t'>" + UI.esc(UI.catName(cid)) + "</span>" +
          "<span class='dw-cnt" + on + "'>" + n + "</span></div>");
      }
      if (!any) { continue; }
      h.push("<div class='dw-group'>" + UI.esc(UI.S.lang === "es" ? g.es : g.en) + "</div>");
      h.push(inner.join(""));
    }
    UI.$("dwList").innerHTML = h.join("");
    var items = UI.byClass(UI.$("dwList"), "dw-item");
    for (i = 0; i < items.length; i++) {
      items[i].onclick = function () {
        UI.S.cat = this.getAttribute("data-c");
        UI.S.rendered = 0;
        UI.renderDrawer();
        UI.compute();
        UI.closeDrawer();
        UI.writeHash();
      };
    }
    UI.renderDrawerStats();
  };

  UI.renderDrawerStats = function () {
    var el = UI.$("dwStats");
    if (el) {
      var n = window.OLDA_APPS.length;
      var v = 0, i;
      for (i = 0; i < n; i++) {
        v += (window.OLDA_APPS[i].dl || []).length;
      }
      /* NUEVO v5.1: con filtros activos muestra "N de TOTAL apps",
         y el check verde ahora dice qué cuenta (enlaces verificados). */
      var txt;
      if (UI.filterActive()) {
        txt = UI.countFiltered(false) + " " + UI.T("dwOf") + " " + n + " " + UI.T("dwCount");
      } else {
        txt = n + " " + UI.T("dwCount");
      }
      el.innerHTML = txt + " · " + v + " " + UI.T("dwLinks") + " &#10003;";
    }
  };

  UI.renderDrawerCounts = function () {
    var counts = catCounts(), i;
    var on = UI.filterActive() ? " on" : "";
    var items = UI.byClass(UI.$("dwList"), "dw-item");
    for (i = 0; i < items.length; i++) {
      var cid = items[i].getAttribute("data-c");
      var el = UI.byClass(items[i], "dw-cnt")[0];
      if (el) {
        var n = cid === "all" ? (counts.__all__ || 0) : (counts[cid] || 0);
        el.className = "dw-cnt" + on;
        el.innerHTML = "" + n;
      }
    }
    UI.renderDrawerStats();
  };

  UI.openDrawer = function () { UI.addClass(document.body, "drawer-open"); };
  UI.closeDrawer = function () { UI.rmClass(document.body, "drawer-open"); };
})();
