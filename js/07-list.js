/* ============================================================
   OldApps v4 — 07-list.js
   Render de la rejilla de tarjetas con entrada escalonada
   (--i), paginación (cargar más), contador y banner de intent.
   ============================================================ */
(function () {
  "use strict";
  var UI = window.OLDA_UI;

  UI.renderList = function () {
    var listEl = UI.$("list");
    if (!listEl) { return; }
    listEl.className = UI.S.grid ? "compact" : "";
    var apps = UI.S.results;
    var start = UI.S.rendered;
    var end = Math.min(start + UI.CHUNK, apps.length);
    var html = [];
    var i, a, dlsz, delay;
    if (start === 0 && apps.length === 0) {
      listEl.innerHTML = "<div class='empty'><div class='big'>&#128269;</div>" + UI.T("empty1") + "<br>" + UI.T("empty2") + "</div>";
      UI.$("morebtn").style.display = "none";
      return;
    }
    for (i = start; i < end; i++) {
      a = apps[i].a;
      dlsz = a.dl && a.dl[0] && a.dl[0].s ? UI.fmtSize(a.dl[0].s) : "";
      delay = i < 12 ? i : (i % 12);           /* escalonado, máx 12 pasos */
      html.push(
        "<div class='app rip' data-id='" + UI.esc(a.id) + "' style='--i:" + delay + "'>" +
        "<div class='a-in'>" +
        UI.appIcon(a) +
        "<div class='a-main'>" +
        "<div class='a-nm'>" + UI.esc(a.n) + (a.f ? " <span class='tag'>FOSS</span>" : "") +
        (a.rv ? " <span class='tag " + (a.rv === "p" ? "rvp" : "rvr") + "'>" + (a.rv === "p" ? UI.T("tagPat") : UI.T("tagRev")) + "</span>" : "") + "</div>" +
        "<div class='a-sub'>" + UI.esc(UI.S.lang === "es" ? a.es : a.en) + "</div>" +
        "<div class='a-chips'>" +
        "<span class='chip v min'>Android " + UI.esc(a.mn || "?") + "</span>" +
        UI.statusChip(a) + UI.worksChip(a) +
        (dlsz ? "<span class='chip v'>" + dlsz + "</span>" : "") +
        "</div></div></div></div>"
      );
    }
    if (start === 0) {
      listEl.innerHTML = html.join("");
    } else {
      var tmp = document.createElement("div");
      tmp.innerHTML = html.join("");
      while (tmp.firstChild) { listEl.appendChild(tmp.firstChild); }
    }
    UI.S.rendered = end;
    var mb = UI.$("morebtn");
    mb.innerHTML = UI.T("moreBtn") + " (" + end + "/" + apps.length + ")";
    mb.style.display = end < apps.length ? "block" : "none";
    UI.bindList();
  };

  UI.bindList = function () {
    var items = UI.byClass(UI.$("list"), "app");
    for (var i = 0; i < items.length; i++) {
      items[i].onclick = function () { UI.openDetail(this.getAttribute("data-id")); };
    }
    UI.markSel(UI.S.opened ? UI.S.opened.id : null);
  };

  UI.markSel = function (id) {
    var rows = UI.byClass(UI.$("list"), "app"), i;
    for (i = 0; i < rows.length; i++) {
      if (id && rows[i].getAttribute("data-id") === id) { UI.addClass(rows[i], "sel"); }
      else { UI.rmClass(rows[i], "sel"); }
    }
  };

  UI.renderCount = function () {
    var cb = UI.$("countbar");
    if (!cb) { return; }
    var total = window.OLDA_APPS.length;
    var n = UI.S.results.length;
    /* NUEVO v5.1: con filtros activos la barra muestra cuántas apps
       quedan respecto al total (ej. 123 / 294) y se resalta el número;
       sin filtros queda como siempre ("349 apps en el catálogo"). */
    if (UI.filterActive()) {
      cb.className = "count filtered";
      cb.innerHTML = "<b>" + n + "</b> " + UI.T("resultsOf").replace("{t}", total);
    } else {
      cb.className = "count";
      cb.innerHTML = "<b>" + total + "</b> " + UI.T("results");
    }
  };

  /* banner: "mostrando N alternativas para X" + ¿quisiste decir? */
  UI.renderHint = function () {
    var hb = UI.$("hintbar");
    if (!hb) { return; }
    var banner = "";
    var qn = UI.norm(UI.S.q);
    if (qn) {
      var target = null, i, j, k;
      var apps = window.OLDA_APPS;
      for (i = 0; i < apps.length; i++) {
        if (apps[i].r && apps[i].r.length) {
          for (j = 0; j < apps[i].r.length; j++) {
            if (UI.norm(apps[i].r[j]) === qn || UI.norm(apps[i].r[j]).indexOf(qn) === 0) { target = apps[i].r[j]; break; }
          }
        }
        if (target) { break; }
      }
      if (!target && UI.SYN[qn]) { target = UI.SYN[qn]; }
      if (target && target !== "light") {
        var cnt = 0;
        for (i = 0; i < apps.length; i++) {
          if (apps[i].r) {
            for (k = 0; k < apps[i].r.length; k++) {
              if (UI.norm(apps[i].r[k]).indexOf(UI.norm(target)) === 0) { cnt++; break; }
            }
          }
        }
        if (cnt > 0) {
          banner = UI.T("intentBanner").replace("{n}", cnt).replace("{t}", UI.esc(target));
        }
      }
    }
    var sug = "";
    if (UI.S.q && UI.S.results.length === 0) {
      var dym = UI.didYouMean(UI.tokens(UI.S.q));
      if (dym) {
        sug = "<br>" + UI.T("dymPre") + " <b>" + UI.esc(dym) + "</b>? <a href='#' id='dymgo' data-n='" + UI.esc(dym) + "'>" + UI.T("dymGo") + "</a>";
      }
    }
    if (banner || sug || UI.S.q) {
      var txt = banner ? banner + "<br>" : "";
      txt += "<b>" + UI.S.results.length + "</b> " + UI.T("resultsFor") + " &ldquo;" + UI.esc(UI.S.q) + "&rdquo;";
      txt += sug;
      hb.innerHTML = txt;
      hb.style.display = "block";
    } else {
      hb.style.display = "none";
    }
    var dymEl = UI.$("dymgo");
    if (dymEl) {
      dymEl.onclick = function (e) {
        e = e || window.event;
        if (e.preventDefault) { e.preventDefault(); }
        UI.S.q = this.getAttribute("data-n");
        UI.$("q").value = UI.S.q;
        UI.compute();
        return false;
      };
    }
  };
})();
