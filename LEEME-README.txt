═══════════════════════════════════════════════════════════════════
  OldApps · Apps para Android 1.0–4.4 · r/AndroidAfterLife
  Versión 5.1 «Contadores vivos + Minecraft y YouTube» · 2026-12-06
═══════════════════════════════════════════════════════════════════

QUÉ ES
------
Índice estático de 355 aplicaciones para Android viejo (1.0 hasta 4.4.4
KitKat) con 422 enlaces de descarga DIRECTA verificados uno a uno.
Bilingüe (español / inglés). Sin backend, sin cookies, sin rastreadores.
Interfaz Material Design negra inspirada en Android 5.0 Lollipop.

ESTRUCTURA (v4: modular, un archivo por componente)
--------------------------------------------------
index.html          → única página (antes había versión sin JS: eliminada)

css/                → la interfaz, dividida en piezas:
  00-vars.css       · tokens del tema (paleta, elevaciones, geometría)
  01-base.css       · reset, tipografía Roboto, scrollbars
  02-appbar.css     · barra superior + fila de búsqueda
  03-drawer.css     · drawer de navegación con categorías
  04-chips.css      · chips de filtro + contador + dropdowns
  05-cards.css      · rejilla de tarjetas (CSS Grid con fallback)
  06-detail.css     · panel de detalle (ancho) / overlay (estrecho)
  07-widgets.css    · FAB, diálogos, snackbar, ripple
  08-anim.css       · keyframes (respeta prefers-reduced-motion)
  09-responsive.css · breakpoints y tamaños extremos

js/                 → la lógica, dividida en módulos ES5 (Android 2.3 safe):
  00-util.js        · helpers ($, clases, escape, storage)
  01-i18n.js        · textos ES/EN
  02-search.js      · búsqueda: normaliza acentos, sinónimos, intents, Levenshtein
  03-model.js       · estado, filtros y pipeline compute()
  04-icons.js       · iconos con respaldo de monograma, chips de estado
  05-chips.js       · chips de filtro y menú de 3 puntos
  06-drawer.js      · drawer con grupos y contadores
  07-list.js        · rejilla de tarjetas + paginación + escalonado
  08-detail.js      · ficha de detalle
  09-overlays.js    · diálogos (ajustes, guías), snackbar, FAB, ripple
  10-router.js      · estado en el hash de la URL (compartible)
  11-main.js        · arranque y eventos

data/               → los datos, un archivo por grupo temático:
  00-meta.js        · meta, categorías, grupos y 12 guías
  apps-a-core.js    · herramientas, archivos, sistema, red, seguridad, look
  apps-b-comm.js    · navegadores, video, social, chat, reddit, música, cámara
  apps-c-games.js   · juegos clásicos y emuladores
  apps-d-games2.js  · puzzle, RPG, acción
  apps-e-revival.js · revivales y parches de la comunidad
  apps-f-life.js    · lectura, oficina, mapas, clima, relojes, vida diaria

icons/              → 355 iconos reales comprimidos, ALOJADOS CON EL SITIO
favicon.ico         → el robot teal

CÓMO SE USA
-----------
Abre index.html en cualquier navegador (o súbelo a cualquier hosting
estático: GitHub Pages, Netlify, un servidor casero...). No requiere
nada más. Requiere JavaScript (no existe versión sin JS; si está
desactivado, la página lo avisa).

NOVEDADES v5.1 · CONTADORES QUE RESPONDEN AL FILTRO + CONTENIDO
-------------------------------------------------------------
· CONTADORES VIVOS: al elegir cualquier filtro (Android, CPU, estado
  o búsqueda), TODOS los números se actualizan: la barra muestra
  «N de TOTAL apps» (ej. 123 de 294) con el número resaltado en
  color de acento, el encabezado del drawer muestra «N de TOTAL
  apps · X enlaces verificados ✓» y — lo más útil — cada categoría
  del drawer muestra cuántas apps quedarías viendo al pulsarla
  con esos filtros puestos (números en color de acento). Sin
  filtros activos todo vuelve al total.

· MINECRAFT PE 0.13 y 0.14: las versiones que faltaban en la línea
  temporal, con 8 enlaces directos verificados de archive.org
  (splits armv7-gb + x86 de 0.13.0, 0.13.2, 0.14.0 y 0.14.3).
  La 0.14.3 es la ÚLTIMA con soporte oficial de Android 2.3
  Gingerbread: desde 0.15 Mojang exigió 4.0+.

· REVIVALES DE YOUTUBE VERIFICADOS:
  – «YouTube parcheado (revival GData v2)»: el proyecto de
    Asleep_Hat_4285 (r/oldyoutubelayout). Servidor GData v2 +
    endpoint Innertube en Rust, ambos comprobados vivos (feeds
    Atom reales y streams de video 360p/480p respondiendo).
    Seis APKs parcheados verificados uno a uno: YouTube 1.3
    (2010, ¡Android 1.5+!), 4.1.23 y 4.4.11 (2013, 2.2+),
    5.18.5 (2014, 4.0.3+), OG YouTube 10.45.53 (mod con
    pantalla completa + modo oscuro) y 12.45.56 (2020, 4.1+).
    Descarga directa desde el Nextcloud del autor (en su carpeta
    pública hay ~30 builds más, de la 1.3 a la 12.45.56).
  – «YTFixer (revival GData v2)»: implementación 100% fiel de la
    API GData v2 en PHP por bbcsystem, anunciada en Reddit por
    Gohoski (135 puntos): sirve a clientes 2009-2015 de Android,
    Symbian, Windows Phone 7 y LG NetCast, con frontend web
    idéntico al YouTube 2014. Enlazada a su post (el software se
    aloja en el servidor propio del autor).
  – «yt2009 (servidor YouTube 2009)»: el clásico self-hosted de
    ftde0 (GitHub verificado), recrea la web de 2009 y expone la
    GData API: es el backend que usan herramientas como notPipe
    para todas las calidades y conversión de códec.

· sDRAW: app de dibujo moderna (<1 MB, sin anuncios) de drfailov,
  testeada por su autor hasta Android 2.2 con build especial para
  1.6 (post con 30 puntos en r/AndroidAfterLife); ficha con
  fuentes (GitHub, Telegram @fpsdraw).

· notPipe: actualizado el tamaño verificado de su APK (135 KB,
  build «Android 1.5+» confirmada con minSdk 3).

NOVEDADES v5.0 · INTERFAZ PC ARREGLADA + VERSIONES LEGIBLES
-------------------------------------------------------------
· BUG DE PC (el gordo): el panel lateral de categorías estaba FIJO
  en top:0 con z-index 80, así que EN TAPABA la barra superior
  (hamburguesa + marca) y los dos primeros chips de filtro, que
  quedaban invisibles e inclicables (los clics caían en el drawer).
  Ahora el drawer empieza DEBAJO de la barra y los filtros
  empiezan a su derecha: nada se tapa en ningún ancho ≥1024px.

· BUG DE LAS VERSIONES «3293899»: los botones de descarga mostraban
  códigos crípticos (10150115.3, 14031304.20.113.0, builds de
  F-Droid kilométricos). Ahora:
  – Cada botón muestra una versión LEGIBLE: «S-Voice → 4.0 (IA
    local)» y «S3/S4 (clásica)», «Samsung Apps → 20.113.0 (2014)»,
    «Puzzles → 2023-02-10», «Chrome → 81.0.4044.138»...
  – Debajo del botón aparece la ETIQUETA de variante que antes
    existía en los datos pero nunca se pintaba: arquitectura,
    Android mínimo, tamaño y fecha de verificación.
  – Las versiones que sí son reales (Minecraft PE 0.7.2, Chrome
    81, Kiwi, WhatsApp 2.9.3697, builds de F-Droid reales) se
    muestran tal cual: ahí el número ES la versión.

· NUEVAS DESCARGAS DIRECTAS: Chrome 81 (APK ARMv7 de archive.org,
  antes solo espejo de APKMirror) y Kiwi Browser (build vPhi 2020
  de archive.org, antes solo APKMirror).

· S-Voice: la ficha ahora documenta el servidor de IA local de
  nikolan123 (GitHub), testeado con los S-Voice 11.2.2.0.x del
  S3 Mini, S3 Neo, S4, S4 Mini y Note 3, además de los posts de
  la comunidad.

· BÚSQUEDA: ahora responde al PEGAR texto (pegar + autocompletar
  del teclado no disparaban keyup y la búsqueda no se actualizaba;
  añadido oninput/onchange). Y los tokens de 1 carácter («s voice»)
  ya no matchean medio catálogo.

· ICONOS: si un PNG falla (404), antes el icono DESAPARECÍA (solo
  quedaba el texto); ahora hay un tile con la inicial debajo y la
  imagen encima: el hueco nunca queda vacío.

· PANEL DE DETALLE: botón de cierre (✕) visible también en
  escritorio (antes solo ESC), y en portátiles el panel es algo
  más estrecho (340px) para no dejar la rejilla justa.

· DRAWER: los títulos largos de categoría ya no se parten bajo el
  icono (ítems en flex con recorte limpio en navegadores que lo
  soportan).

· MÓVIL: el campo de búsqueda usaba width:82% y podía meterse bajo
  la ✕; corregido con left+right.

NOVEDADES v4.0 · MODULAR + BUGS + ANIMACIONES + MÁS CONTENIDO
-------------------------------------------------------------
· BUGS DE INTERFAZ CORREGIDOS:
  – El panel de detalle ya no tapa el icono ni el título: antes la
    cabecera quedaba DETRÁS de la barra superior (el panel empezaba en
    y=0 con menos z-index). Ahora el panel empieza DEBAJO de la barra
    y el icono se ve siempre (arreglado en ancho y en móvil).
  – Adiós a los «rectángulos negros» entre las tarjetas: la rejilla
    inline-block con % dejaba costuras negras según resolución/escala
    DPI. Ahora es CSS Grid con gap explícito (auto-fill + minmax):
    cero costuras a cualquier ancho (verificado de 320 a 2300 px
    cada 4 px). Los navegadores sin Grid apilan en 1 columna.
  – El botón de descarga ahora dice «Descargar · versión» (antes
    mostraba solo el número de versión, críptico).
  – La barra de filtros tenía altura dinámica y pisaba la primera fila
    de tarjetas: ahora tiene altura fija por breakpoint y el contador
    va en línea con los chips (≥720px) o en fila propia (móvil).
  – Guías: eliminado enlace muerto de certificados (sustituido por
    tlsroot) y duplicado de la guía de F-Droid; arreglado el enlace
    de LibRedirect.

· MODULAR: ya no hay UN solo CSS, UN solo HTML y UN solo JS. Cada
  componente (appbar, drawer, chips, tarjetas, detalle, widgets,
  animaciones, responsive) vive en su archivo, y los datos en 7
  archivos por grupo temático. Cambiar un componente = abrir UN
  archivo. Todo ES5 y sin build: funciona abriendo index.html.

· ANIMACIONES (desactivables por el sistema con prefers-reduced-motion):
  entrada escalonada de tarjetas, drawer deslizante, detalle que entra
  desde la derecha (ancho) o sube (móvil), dropdowns y diálogos con
  escala Material, FAB con rebote, elevación de la app bar al hacer
  scroll y ripple en botones/chips/tarjetas.

· ELIMINADA la versión sin JavaScript (simple.html): una sola app,
  un solo código que mantener.

· +7 APPS NUEVAS (nada se reemplaza):
  – Minecraft PE Alpha 0.1.3 (2011, era Xperia Play) y Minecraft PE
    0.10.0 (build oficial para Gingerbread + build x86), del archivo
    completo «mcpe-apk» de Internet Archive (todas las versiones,
    a0.1.0–1.1.5.1).
  – WhatsApp Legacy (WojkalTech): cliente para Android 2.3+ con
    servidor Node autoalojado; v1.1.2 directa de GitHub.
  – BBWA: cliente WhatsApp nativo en Java puro (sin AndroidX) para
    Android 4.3+ y BlackBerry 10; v1.0.1 directa de GitHub.
  – WhatsBerry: puente WhatsApp autoalojado (open source) para
    Android 4.1+ y BB10.
  – AndroHub: cliente de GitHub para Android 1.5 (alpha), directo
    de GitHub Releases.
  – Widget Samsung AccuWeather (revival): la historia completa del
    widget de los Galaxy 2011-2014 (servidor de CFM90, proxy de
    15pmm01 que lo revive, parche de la comunidad).

· +6 GUÍAS NUEVAS en el menú: daily driving Android 4.0 en 2026,
  guía de supervivencia 4.0.x «all in one», guía del Material
  temprano, apkeep (EFF) para bajar APKs desde la terminal, el proxy
  moderno para móviles vintage (revive el widget del clima sin tocar
  el APK) y r/oldapkspatched.

POLÍTICA DE ENLACES
-------------------
Solo enlaces DIRECTOS a archivos concretos: releases de GitHub,
repositorio de F-Droid, archive.org y servidores oficiales de cada
proyecto revival. Los espejos tipo APKMirror solo aparecen como
«espejos» cuando son la única vía (página de versión concreta, nunca
buscadores genéricos). El sitio no aloja ningún APK. Re-verificación
de enlaces 2026-12-05 (barrido HTTP de los 576 enlaces externos no
de archive.org + comprobación de los 349 iconos).

CRÉDITOS
--------
Datos recopilados de r/AndroidAfterLife, r/oldapkspatched,
r/vintagemobilephones, F-Droid, GitHub, XDA y el Internet Archive.
Iconos de acción dibujados a mano al estilo Material (Apache 2.0).
Interfaz inspirada en Android 5.0 Lollipop (2014). Roboto ha vivido
en tu teléfono desde 2011.

OldApps no está afiliado a Google, Reddit ni a ninguna de las apps
listadas. Hecho para la comunidad r/AndroidAfterLife.
