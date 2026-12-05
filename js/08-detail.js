/* ============================================================
   OldApps v5 — 08-detail.js
   Panel de detalle. FIX v5:
   - el botón de descarga muestra una versión LEGIBLE (p. ej.
     "S3/S4 (clásica)" o "0.7.2", nunca códigos tipo 10150115.3)
     y debajo la etiqueta de variante (arquitectura, Android mínimo)
     con tamaño y verificación;
   - botón de cierre visible también en modo ancho (antes solo ESC).
   ============================================================ */
(function () {
  "use strict";
  var UI = window.OLDA_UI;

  /* Si la etiqueta repite la versión al principio, se la quitamos
     (p. ej. "3.10 (Android 4.4+)" con v="3.10" → "Android 4.4+"). */
  function fmtLabel(d) {
    var lab = d.l || "";
    var ver = d.v ? String(d.v) : "";
    if (ver && lab.indexOf(ver) === 0) {
      lab = lab.slice(ver.length);
      if (lab.charAt(0) === "v") { lab = lab.slice(1); }
      lab = lab.replace(/^[\s\u2013\u2014-]+/, "");
      if (lab.charAt(0) === "(" && lab.charAt(lab.length - 1) === ")") {
        lab = lab.slice(1, -1);
      }
    }
    return lab;
  }

  UI.openDetail = function (id) {
    var a = UI.findApp(id);
    if (!a) { return; }
    var S = UI.S;
    S.opened = a;
    UI.rmClass(document.body, "detail-open");
    UI.addClass(document.body, "detail-open");
    var h = [];
    var desc = S.lang === "es" ? (a.esd || a.es) : (a.end || a.en);
    /* cabecera: icono + nombre + categoría (visible siempre) + cierre */
    h.push("<div class='d-head'>" + UI.appIcon(a, true) +
      "<h2>" + UI.esc(a.n) + "</h2>" +
      "<button class='d-x rip' id='dxBtn' aria-label='" + UI.T("close") + "'>" +
      "<svg viewBox='0 0 24 24'><path d='M19 6.4 17.6 5 12 10.6 6.4 5 5 6.4 10.6 12 5 17.6 6.4 19 12 13.4 17.6 19 19 17.6 13.4 12z'/></svg></button>" +
      "<div class='d-cat'>" + UI.esc(UI.catName(a.c)) + " &middot; Android " + UI.esc(a.mn || "?") + (a.f ? " &middot; FOSS" : "") + "</div>" +
      "<div class='d-chips'>" + UI.statusChip(a) + UI.worksChip(a) +
      (a.rv ? "<span class='chip " + (a.rv === "p" ? "rvp" : "rvr") + "'>" + (a.rv === "p" ? UI.T("tagPat") : UI.T("tagRev")) + "</span>" : "") +
      (a.ro && a.ro.indexOf("tegra2") > -1 ? "<span class='chip t2'>Tegra 2 OK</span>" : "") +
      (a.ro && a.ro.indexOf("x86") > -1 ? "<span class='chip v'>x86</span>" : "") +
      "</div></div>");
    h.push("<div class='d-sec'><p>" + UI.esc(desc) + "</p>");
    if (a.ne === "needed") {
      h.push("<div class='d-note'>" + UI.T("neonTitle") + "</div>");
    }
    if (a.q && a.q.t) {
      h.push("<div class='d-quote'>&ldquo;" + UI.esc(a.q.t) + "&rdquo;<span class='who'>" + UI.esc(a.q.w || "r/AndroidAfterLife") +
        " &middot; <a href='" + UI.esc(a.q.u || "#") + "' target='_blank'>hilo</a></span></div>");
    }
    h.push("</div>");
    if (a.dl && a.dl.length) {
      h.push("<div class='d-sec'><h3>" + UI.T("dlHead") + "</h3>");
      for (var i = 0; i < a.dl.length; i++) {
        var d = a.dl[i];
        var lab = fmtLabel(d);
        h.push("<div class='dl-row'>");
        h.push("<a class='btn-dl rip' href='" + UI.esc(d.u) + "'><svg class='b-dl-ico' viewBox='0 0 24 24'><path d='M12 16l-6-6h4V3h4v7h4zM5 19h14v2H5z'/></svg>" +
          UI.esc(UI.T("download")) + (d.v ? " <span class='b-v'>&middot; " + UI.esc(d.v) + "</span>" : "") + "</a>");
        h.push("<div class='dl-info'>" + (lab ? "<span class='v-lab'>" + UI.esc(lab) + "</span>" : "") +
          (lab && d.s ? " &middot; " : "") + (d.s ? UI.fmtSize(d.s) : "") +
          (d.ok ? " &middot; <span class='vok'>&#10003; " + UI.T("verified") + " " + UI.esc(d.ok) + "</span>" : "") + "</div>");
        h.push("</div>");
      }
      h.push("</div>");
    } else {
      h.push("<div class='d-sec'><h3>" + UI.T("dlHead") + "</h3><p>" + UI.T("noDirect") + "</p></div>");
    }
    if (a.mir && a.mir.length) {
      h.push("<div class='d-sec'><h3>" + UI.T("mirHead") + "</h3>");
      for (var m = 0; m < a.mir.length; m++) {
        h.push("<div class='dl-row'><a class='dl-page' href='" + UI.esc(a.mir[m].u) + "' target='_blank'>" + UI.esc(a.mir[m].l || a.mir[m].u) + "</a></div>");
      }
      h.push("</div>");
    }
    if (a.src && a.src.length) {
      h.push("<div class='d-sec'><h3>" + UI.T("srcHead") + "</h3>");
      for (var s = 0; s < a.src.length; s++) {
        var sr = a.src[s];
        h.push("<div class='src-row'><a href='" + UI.esc(sr.u) + "' target='_blank'>" +
          (sr.l ? UI.esc(sr.l) : UI.esc((sr.u || "").replace(/^https?:\/\/(www\.)?/, "").split("/")[0])) + "</a></div>");
      }
      h.push("</div>");
    }
    UI.$("detail").innerHTML = h.join("");
    var dx = UI.$("dxBtn");
    if (dx) { dx.onclick = function () { UI.closeDetail(); }; }
    UI.markSel(a.id);
    if (UI.S.wide) { UI.$("detail").scrollTop = 0; }
    else { window.scrollTo(0, 0); }
    UI.writeHash();
  };

  UI.closeDetail = function () {
    UI.rmClass(document.body, "detail-open");
    UI.S.opened = null;
    UI.markSel(null);
    UI.writeHash();
  };
})();
