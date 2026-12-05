/* ============================================================
   OldApps v4 — 04-icons.js
   Iconos de apps (img con respaldo de letra sobre tile Material),
   chips de estado y formato de tamaños.
   ============================================================ */
(function () {
  "use strict";
  var UI = window.OLDA_UI;

  var TILE = ["#00897B", "#00838F", "#5E35B1", "#6D4C41", "#2E7D32", "#AD1457", "#00695C", "#4527A0", "#283593", "#E65100", "#37474F", "#4A148C"];
  UI.tileColor = function (a) {
    var h = 0, s = String(a.p || a.n);
    for (var i = 0; i < s.length; i++) { h = (h * 31 + s.charCodeAt(i)) % 100000; }
    return TILE[h % TILE.length];
  };

  UI.fmtSize = function (b) {
    if (!b) { return ""; }
    if (b > 1048576) { return (b / 1048576).toFixed(1) + " MB"; }
    return Math.round(b / 1024) + " KB";
  };

  UI.worksChip = function (a) {
    if (a.w === "y") { return "<span class='chip w-y'>" + UI.T("worksY") + "</span>"; }
    if (a.w === "n") { return "<span class='chip w-n'>" + UI.T("worksN") + "</span>"; }
    return "<span class='chip w-u'>" + UI.T("worksU") + "</span>";
  };

  UI.statusChip = function (a) {
    if (a.st === "dead") { return "<span class='chip st-dead'>" + UI.T("stDead") + "</span>"; }
    if (a.st === "active") { return "<span class='chip st-ok'>" + UI.T("stActive") + "</span>"; }
    return "<span class='chip st-leg'>" + UI.T("stLegacy") + "</span>";
  };

  UI.appIcon = function (a, big) {
    var w = big ? 64 : 44;
    var letter = (a.n || "?").charAt(0).toUpperCase();
    var tile = "width:" + w + "px;height:" + w + "px;line-height:" + w +
      "px;background:" + UI.tileColor(a) + ";color:#fff;font-size:" + Math.round(w * 0.5) +
      "px;text-align:center;font-weight:700;";
    if (UI.S.icons && a.ic) {
      /* FIX v5: la imagen va ENCIMA de un tile con la inicial; si el PNG
         falla (404) el onerror lo quita y queda el tile: nunca desaparece
         el icono, como pasaba antes en el panel de detalle. */
      return "<div class='icow' style='" + tile + "'>" + UI.esc(letter) +
        "<img class='appico' width='" + w + "' height='" + w + "' src='" + UI.esc(a.ic) +
        "' alt='' onerror=\"if(this.parentNode){this.parentNode.removeChild(this);}\"></div>";
    }
    return "<div class='tile' style='" + tile + "'>" + UI.esc(letter) + "</div>";
  };
})();
