/* ============================================================
   OldApps v4 — 00-util.js
   Utilidades mínimas (ES5 estricto). Registro global OLDA_UI.
   ============================================================ */
(function () {
  "use strict";
  var UI = window.OLDA_UI = window.OLDA_UI || {};

  UI.$ = function (id) { return document.getElementById(id); };
  UI.byClass = function (root, cls) {
    if (!root) { return []; }
    if (root.querySelectorAll) { return root.querySelectorAll("." + cls); }
    return [];
  };
  UI.hasClass = function (el, c) {
    return el && (" " + el.className + " ").indexOf(" " + c + " ") > -1;
  };
  UI.addClass = function (el, c) {
    if (el && !UI.hasClass(el, c)) { el.className = el.className ? el.className + " " + c : c; }
  };
  UI.rmClass = function (el, c) {
    if (!el) { return; }
    el.className = (" " + el.className + " ").replace(" " + c + " ", " ").replace(/^\s+|\s+$/g, "");
  };
  UI.esc = function (s) {
    if (!s) { return ""; }
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  };
  UI.store = function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) {} };
  UI.load = function (k, d) {
    try {
      var v = window.localStorage.getItem(k);
      return v === null || v === undefined ? d : v;
    } catch (e) { return d; }
  };
})();
