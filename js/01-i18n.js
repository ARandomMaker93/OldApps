/* ============================================================
   OldApps v4 — 01-i18n.js
   Traducciones ES/EN. T(clave) usa el idioma activo.
   ============================================================ */
(function () {
  "use strict";
  var UI = window.OLDA_UI;

  var T_ES = {
    searchHint: "Buscar apps, juegos, revivales…",
    results: "apps en el catálogo",
    resultsOf: "de {t} apps",
    resultsFor: "resultados para",
    empty1: "Sin resultados.",
    empty2: "Prueba con menos palabras o revisa los filtros.",
    dymPre: "¿Quisiste decir",
    dymGo: "buscar",
    moreBtn: "Cargar más",
    worksY: "Funciona", worksN: "No funciona", worksU: "Parcial",
    stActive: "Activo", stLegacy: "Clásico", stDead: "Muerto",
    tagPat: "PARCHE", tagRev: "REVIVAL",
    verified: "verificado",
    dlHead: "Descarga directa",
    download: "Descargar",
    close: "Cerrar",
    noDirect: "Sin enlace directo: mira las fuentes de la comunidad.",
    mirHead: "Espejos y otras versiones",
    srcHead: "Fuentes y comunidad",
    andrAll: "Android: todo", "1.0-2.2": "Android 1.0–2.2", "2.3": "Android 2.3", "3.x": "Android 3.x",
    "4.0": "Android 4.0", "4.1-4.3": "Android 4.1–4.3", "4.4": "Android 4.4",
    cpuAll: "CPU: todas", cpuV7: "ARMv7", cpuV67: "ARMv6-v5", cpuT2: "Tegra 2", cpuX86: "Intel x86",
    stAll: "Estado: todo", stWorks: "Funciona hoy", stBroken: "No funciona", stMaint: "Mantenido",
    stLeg: "Clásico", stDead: "Muerto",
    sortRel: "Relevancia", sortName: "Nombre", sortSize: "Tamaño", sortNew: "Novedades",
    mSettings: "Ajustes", mRandom: "App al azar",
    mPolicy: "Política y avisos", mGuides: "Guías", mAbout: "Acerca de",
    setLang: "Idioma / Language", setIcons: "Iconos reales", setIconsSub: "Descarga los iconos (usa datos)",
    setBig: "Texto grande", setBigSub: "Letra más legible",
    setGrid: "Vista compacta", setGridSub: "Lista densa sin descripciones",
    setReset: "Restablecer", setResetA: "Borrar preferencias",
    resetDone: "Preferencias restablecidas",
    stats: "{n} apps · {v} enlaces verificados · {d}",
    neonTitle: "¿Qué es NEON?",
    neonHtml: "<p><b>NEON</b> es el juego de instrucciones SIMD de los ARMv7 modernos (2011+). Los chips <b>Tegra 2</b> (Motorola Xoom, Galaxy Tab 10.1, Optimus 2X) son ARMv7 <i>sin</i> NEON, igual que varios ARMv6.</p><p>Muchas apps y juegos exigen NEON y fallan al arrancar en esos dispositivos. En este catálogo:</p><ul><li><b>ARMv7</b> — requiere ARMv7 (la mayoría de teléfonos 2011+)</li><li><b>ARMv6-v5</b> — funciona incluso en chips antiguos (2010)</li><li><b>Tegra 2</b> — verificado sin NEON</li><li><b>Intel x86</b> — para Atom o con traducción</li></ul>",
    policyHtml: "<p><b>OldApps no aloja ningún APK</b>: todos los enlaces apuntan a repositorios públicos (F-Droid, GitHub, archive.org, servidores de los proyectos). Las apps de terceros se listan tal cual las distribuyen sus autores.</p><p><b>Estado funcional:</b> cada ficha indica si la app <i>funciona</i>, funciona <i>parcialmente</i> o <i>no funciona</i> hoy. Los revivales comunitarios dependen de servidores caseros que pueden caer.</p><p><b>Enlaces:</b> se verificaron uno a uno en la fecha indicada. Si uno cae, revisa la sección Fuentes de cada ficha.</p><p><b>Privacidad:</b> sitio estático, sin cookies, sin rastreadores, sin analítica; todo el cálculo ocurre en tu navegador.</p><p><b>Derechos:</b> las marcas y apps pertenecen a sus autores. Este índice es sin ánimo de lucro, para la comunidad r/AndroidAfterLife.</p>",
    aboutHtml: "<p>OldApps es un índice de apps compatibles con Android 1.0 a 4.4 (KitKat), construido para la comunidad <a href='https://www.reddit.com/r/AndroidAfterLife/' target='_blank'>r/AndroidAfterLife</a>.</p><p>Datos recopilados de Reddit, F-Droid, GitHub, XDA y el Internet Archive. Interfaz Material Design negra inspirada en Android 5.0 Lollipop (2014). Sin backend, sin cookies, sin rastreadores.</p><p>v5.1: los contadores ahora responden a los filtros (el número de apps y el panel lateral muestran cuántas quedan con cada filtro activo, ej. 123 de 294), nuevo Minecraft PE 0.13 y 0.14 con builds armv7-gb y x86 verificadas, y revivales de YouTube verificados: el servidor GData v2/Innertube en Rust con las apps parcheadas (de la 1.3 de 2010 a la 12.45.56 de 2020), YTFixer y yt2009.</p>",
    noGuides: "Aún no hay guías.",
    openLink: "abrir",
    dwPolicy: "Política y avisos",
    dwCount: "apps",
    dwOf: "de",
    dwLinks: "enlaces verificados",
    intentBanner: "Mostrando {n} alternativas para <b>{t}</b> en Android viejo"
  };

  var T_EN = {
    searchHint: "Search apps, games, revivals…",
    results: "apps in the catalog",
    resultsOf: "of {t} apps",
    resultsFor: "results for",
    empty1: "No results.",
    empty2: "Try fewer words or check the filters.",
    dymPre: "Did you mean",
    dymGo: "search",
    moreBtn: "Load more",
    worksY: "Works", worksN: "Broken", worksU: "Partial",
    stActive: "Active", stLegacy: "Classic", stDead: "Dead",
    tagPat: "PATCH", tagRev: "REVIVAL",
    verified: "verified",
    dlHead: "Direct download",
    download: "Download",
    close: "Close",
    noDirect: "No direct link: check the community sources.",
    mirHead: "Mirrors & other builds",
    srcHead: "Sources & community",
    andrAll: "Android: any", "1.0-2.2": "Android 1.0-2.2", "2.3": "Android 2.3", "3.x": "Android 3.x",
    "4.0": "Android 4.0", "4.1-4.3": "Android 4.1-4.3", "4.4": "Android 4.4",
    cpuAll: "CPU: any", cpuV7: "ARMv7", cpuV67: "ARMv6-v5", cpuT2: "Tegra 2", cpuX86: "Intel x86",
    stAll: "Status: any", stWorks: "Works today", stBroken: "Broken", stMaint: "Maintained",
    stLeg: "Classic", stDead: "Dead",
    sortRel: "Relevance", sortName: "Name", sortSize: "Size", sortNew: "Newest",
    mSettings: "Settings", mRandom: "Random app",
    mPolicy: "Policy & notices", mGuides: "Guides", mAbout: "About",
    setLang: "Language / Idioma", setIcons: "Real icons", setIconsSub: "Load app icons (uses data)",
    setBig: "Large text", setBigSub: "Bigger, more readable text",
    setGrid: "Compact view", setGridSub: "Dense list without descriptions",
    setReset: "Reset", setResetA: "Clear preferences",
    resetDone: "Preferences cleared",
    stats: "{n} apps · {v} verified links · {d}",
    neonTitle: "What is NEON?",
    neonHtml: "<p><b>NEON</b> is the SIMD instruction set of modern ARMv7 chips (2011+). <b>Tegra 2</b> SoCs (Motorola Xoom, Galaxy Tab 10.1, Optimus 2X) are ARMv7 <i>without</i> NEON, like several ARMv6 chips.</p><p>Many apps and games require NEON and crash on boot on those devices. In this catalog:</p><ul><li><b>ARMv7</b> — requires ARMv7 (most 2011+ phones)</li><li><b>ARMv6-v5</b> — runs even on old chips (2010)</li><li><b>Tegra 2</b> — verified NEON-free</li><li><b>Intel x86</b> — for Atom or via translation</li></ul>",
    policyHtml: "<p><b>OldApps hosts no APKs</b>: every link points to public repositories (F-Droid, GitHub, archive.org, project servers). Third-party apps are listed as distributed by their authors.</p><p><b>Working status:</b> each card says whether the app <i>works</i>, works <i>partially</i> or is <i>broken</i> today. Community revivals depend on homebrew servers that may go down.</p><p><b>Links:</b> verified one by one on the shown date. If one dies, check each card's Sources section.</p><p><b>Privacy:</b> static site, no cookies, no trackers, no analytics; everything is computed in your browser.</p><p><b>Rights:</b> brands and apps belong to their authors. This non-profit index is built for the r/AndroidAfterLife community.</p>",
    aboutHtml: "<p>OldApps is an index of apps compatible with Android 1.0 through 4.4 (KitKat), built for the <a href='https://www.reddit.com/r/AndroidAfterLife/' target='_blank'>r/AndroidAfterLife</a> community.</p><p>Data gathered from Reddit, F-Droid, GitHub, XDA and the Internet Archive. Black Material Design UI inspired by Android 5.0 Lollipop (2014). No backend, no cookies, no trackers.</p><p>v5.1: counters now react to filters (the app count and the side drawer show how many apps remain with each active filter, e.g. 123 of 294), new Minecraft PE 0.13 and 0.14 with verified armv7-gb and x86 builds, and verified YouTube revivals: the Rust GData v2/Innertube server with patched apps (from 2010's 1.3 to 2020's 12.45.56), YTFixer and yt2009.</p>",
    noGuides: "No guides yet.",
    openLink: "open",
    dwPolicy: "Policy & notices",
    dwCount: "apps",
    dwOf: "of",
    dwLinks: "verified links",
    intentBanner: "Showing {n} alternatives to <b>{t}</b> on old Android"
  };

  var OLDA_T = { es: T_ES, en: T_EN };
  UI.T = function (key) {
    var t = OLDA_T[UI.S.lang];
    return (t && t[key]) || T_ES[key] || key;
  };
})();
