/* ============================================================
   OldApps v5 — meta, categorías, grupos y guías.
   Este archivo arranca el registro de apps; los data/apps-*.js
   añaden las entradas por grupos (ver índice abajo).
   ============================================================ */
window.OLDA_VERSION = "5.1";
window.OLDA_META = {"gen": "2026-12-06", "ui": "material-dark-v5", "version": "5.1"};
window.OLDA_CATS = [
 {
  "id": "all",
  "es": "Todo",
  "en": "All"
 },
 {
  "id": "revival",
  "es": "Revivales y parches",
  "en": "Revivals & patches"
 },
 {
  "id": "games-retro",
  "es": "Juegos clásicos",
  "en": "Classic games"
 },
 {
  "id": "games-emu",
  "es": "Emuladores",
  "en": "Emulators"
 },
 {
  "id": "games-puzzle",
  "es": "Puzzle y mesa",
  "en": "Puzzle & board"
 },
 {
  "id": "games-rpg",
  "es": "Aventura y RPG",
  "en": "Adventure & RPG"
 },
 {
  "id": "games-action",
  "es": "Acción y arcade",
  "en": "Action & arcade"
 },
 {
  "id": "browser",
  "es": "Navegadores",
  "en": "Browsers"
 },
 {
  "id": "youtube",
  "es": "YouTube y video",
  "en": "YouTube & video"
 },
 {
  "id": "social",
  "es": "Social",
  "en": "Social"
 },
 {
  "id": "chat",
  "es": "Mensajería y correo",
  "en": "Messaging & mail"
 },
 {
  "id": "reddit",
  "es": "Reddit",
  "en": "Reddit"
 },
 {
  "id": "media",
  "es": "Música y audio",
  "en": "Music & audio"
 },
 {
  "id": "camera",
  "es": "Cámara y fotos",
  "en": "Camera & photos"
 },
 {
  "id": "reading",
  "es": "Lectura y noticias",
  "en": "Reading & news"
 },
 {
  "id": "office",
  "es": "Oficina y notas",
  "en": "Office & notes"
 },
 {
  "id": "files",
  "es": "Archivos",
  "en": "Files"
 },
 {
  "id": "tools",
  "es": "Herramientas",
  "en": "Tools"
 },
 {
  "id": "system",
  "es": "Sistema y root",
  "en": "System & root"
 },
 {
  "id": "network",
  "es": "Red",
  "en": "Network"
 },
 {
  "id": "security",
  "es": "Seguridad y privacidad",
  "en": "Security & privacy"
 },
 {
  "id": "look",
  "es": "Personalización y teclados",
  "en": "Look & keyboards"
 },
 {
  "id": "maps",
  "es": "Mapas y GPS",
  "en": "Maps & GPS"
 },
 {
  "id": "weather",
  "es": "Clima",
  "en": "Weather"
 },
 {
  "id": "time",
  "es": "Relojes",
  "en": "Clocks"
 },
 {
  "id": "science",
  "es": "Educación",
  "en": "Education"
 },
 {
  "id": "phone",
  "es": "Teléfono",
  "en": "Phone"
 },
 {
  "id": "health",
  "es": "Salud",
  "en": "Health"
 },
 {
  "id": "finance",
  "es": "Dinero",
  "en": "Money"
 }
];
window.OLDA_GROUPS = [
 {
  "es": "Comunidad",
  "en": "Community",
  "cats": [
   "all",
   "revival"
  ]
 },
 {
  "es": "Juegos",
  "en": "Games",
  "cats": [
   "games-retro",
   "games-emu",
   "games-puzzle",
   "games-rpg",
   "games-action"
  ]
 },
 {
  "es": "Internet",
  "en": "Internet",
  "cats": [
   "browser",
   "youtube",
   "social",
   "chat",
   "reddit"
  ]
 },
 {
  "es": "Multimedia",
  "en": "Multimedia",
  "cats": [
   "media",
   "camera"
  ]
 },
 {
  "es": "Productividad",
  "en": "Productivity",
  "cats": [
   "reading",
   "office",
   "files",
   "tools"
  ]
 },
 {
  "es": "Sistema",
  "en": "System",
  "cats": [
   "system",
   "network",
   "security",
   "look"
  ]
 },
 {
  "es": "Vida diaria",
  "en": "Daily life",
  "cats": [
   "maps",
   "weather",
   "time",
   "science",
   "phone",
   "health",
   "finance"
  ]
 }
];
window.OLDA_GUIDES = [
 {
  "u": "https://f-droid.org/docs/Running_on_old_Android_versions/",
  "es": {
   "t": "F-Droid en Android viejo",
   "d": "Guía oficial: cómo instalar el certificado ISRG Root X1 y qué versiones del cliente funcionan en Android antiguo."
  },
  "en": {
   "t": "F-Droid on old Android",
   "d": "Official guide: how to install the ISRG Root X1 certificate and which client versions work on ancient Android."
  }
 },
 {
  "u": "https://tlsroot.litten.ca/",
  "es": {
   "t": "Certificados TLS root para legado",
   "d": "Packs de certificados raíz actualizados para iOS/Android viejo (tlsroot de litten.ca; el repo de InvoxiPlayGames fue el original). Con root, se flashea el zip del hilo de XDA."
  },
  "en": {
   "t": "TLS root certificates for legacy",
   "d": "Updated root-certificate packs for old iOS/Android (litten.ca tlsroot; InvoxiPlayGames' repo was the original). With root, flash the zip from the XDA thread."
  }
 },
 {
  "u": "https://xdaforums.com/t/modern-browser-for-android-kitkat-4-4-4.4634649/",
  "es": {
   "t": "XDA: navegador moderno en KitKat 4.4.4",
   "d": "Resumen del hilo (5 páginas, 2023-): explica por qué los navegadores dan errores de certificado y cómo reemplazar los certificados del sistema con root. La comunidad lo enlaza cada vez que alguien pregunta por qué su navegador da ERR_CERT_AUTHORITY_INVALID."
  },
  "en": {
   "t": "XDA: modern browser on KitKat 4.4.4",
   "d": "Thread summary (5 pages, 2023-): why browsers throw certificate errors and how to replace system certificates with root. The community links it whenever someone asks about ERR_CERT_AUTHORITY_INVALID."
  }
 },
 {
  "u": "https://old.reddit.com",
  "es": {
   "t": "old.reddit.com",
   "d": "Tip de la comunidad: Reddit moderno no carga en navegadores viejos, pero old.reddit.com funciona hasta en Android 2.2."
  },
  "en": {
   "t": "old.reddit.com",
   "d": "Community tip: modern Reddit won't load on old browsers, but old.reddit.com works down to Android 2.2."
  }
 },
 {
  "u": "https://github.com/libredirect/libredirect",
  "es": {
   "t": "LibRedirect",
   "d": "Lista mantenida de frontends alternativos (Reddit, YouTube, Twitter...) útiles para navegadores viejos."
  },
  "en": {
   "t": "LibRedirect",
   "d": "Maintained list of alternative frontends (Reddit, YouTube, Twitter...) useful for old browsers."
  }
 },
 {
  "u": "https://www.reddit.com/r/AndroidAfterLife/",
  "es": {
   "t": "r/AndroidAfterLife",
   "d": "La comunidad que inspiró este índice: hacks, parches y guías para teléfonos olvidados."
  },
  "en": {
   "t": "r/AndroidAfterLife",
   "d": "The community that inspired this index: hacks, patches and guides for forgotten phones."
  }
 },
 {
  "u": "https://www.reddit.com/r/androidafterlife/comments/1xyn4vi/guide_daily_driving_android_40_in_2026/",
  "es": {
   "t": "Guía: Android 4.0 a diario en 2026",
   "d": "La guía más citada del subreddit: qué navegador, tienda y apps usan los que daily-drivean un 4.0 hoy, con atajos (incluida 4pda) para encontrar cualquier APK antiguo."
  },
  "en": {
   "t": "Guide: daily driving Android 4.0 in 2026",
   "d": "The subreddit's most-cited guide: which browser, store and apps people daily-drive on 4.0 today, with community shortcuts (incl. 4pda) to find any old APK."
  }
 },
 {
  "u": "https://www.reddit.com/r/androidafterlife/comments/1ruh4ly/android_40x_ultimate_all_in_one_survival_guide/",
  "es": {
   "t": "Android 4.0.x: guía de supervivencia total",
   "d": "El 'all in one' de r/AndroidAfterLife para revivir un 4.0.x: YouTube funcionando, apps clave y trucos de instalación."
  },
  "en": {
   "t": "Android 4.0.x ultimate all-in-one survival guide",
   "d": "r/AndroidAfterLife's all-in-one to revive a 4.0.x: working YouTube clients, key apps and install tricks."
  }
 },
 {
  "u": "https://www.reddit.com/r/androidafterlife/comments/1s58i25/android_early_material_design_survival_guide/",
  "es": {
   "t": "Guía del Material temprano",
   "d": "Apps y versiones para recrear la era KitKat/Lollipop con el look original de 2014: launchers, iconos y widgets de época."
  },
  "en": {
   "t": "Early Material Design survival guide",
   "d": "Apps and versions to recreate the KitKat/Lollipop era with the original 2014 look: launchers, icons and period widgets."
  }
 },
 {
  "u": "https://github.com/EFForg/apkeep",
  "es": {
   "t": "apkeep: baja APKs desde la terminal",
   "d": "Herramienta de la EFF para descargar APKs desde Google Play, APKPure o F-Droid con la línea de comandos: el método recomendado para sacar versiones viejas de una app."
  },
  "en": {
   "t": "apkeep: download APKs from the terminal",
   "d": "EFF's tool to download APKs from Google Play, APKPure or F-Droid via the command line: the recommended way to pull old app versions."
  }
 },
 {
  "u": "https://www.reddit.com/r/vintagemobilephones/comments/1toqd9t/modern_internet_on_vintage_phones_major_updates/",
  "es": {
   "t": "Proxy moderno para móviles vintage",
   "d": "Proxy gratuito (puerto 3128) que devuelve internet moderno a móviles viejos —incluido el widget AccuWeather de Samsung y Motorola— sin modificar el APK."
  },
  "en": {
   "t": "Modern internet for vintage phones (proxy)",
   "d": "Free proxy (port 3128) that brings the modern internet back to old phones —including Samsung/Motorola AccuWeather widgets— without touching the APK."
  }
 },
 {
  "u": "https://www.reddit.com/r/oldapkspatched/",
  "es": {
   "t": "r/oldapkspatched",
   "d": "Subreddit hermano con APKs viejas (Android 2.3-5) parcheadas para funcionar otra vez: Discord, Play Store y más; los enlaces suelen estar en los hilos."
  },
  "en": {
   "t": "r/oldapkspatched",
   "d": "Sister subreddit with old APKs (Android 2.3-5) patched to work again: Discord, Play Store and more; links are usually inside the threads."
  }
 }
];
window.OLDA_APPS = [];
/* Índice de archivos de datos:
   apps-a-core.js   herramientas, archivos, sistema, red, seguridad, look
   apps-b-comm.js   navegadores, video, social, chat, reddit, música, cámara
   apps-c-games.js  juegos clásicos y emuladores
   apps-d-games2.js puzzle, RPG y acción
   apps-e-revival.js revivales y parches
   apps-f-life.js   lectura, oficina, mapas, clima, relojes, etc. */
