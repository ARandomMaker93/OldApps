/* ============================================================
   OldApps v4 — 02-search.js
   "Mini IA" de búsqueda: normalización sin acentos, sinónimos
   ES/EN (con faltas comunes), intents de categoría, scoring y
   "¿quisiste decir?" con Levenshtein.
   ============================================================ */
(function () {
  "use strict";
  var UI = window.OLDA_UI;

  /* ---------- normalización ---------- */
  var ACC = { "á": "a", "à": "a", "ä": "a", "â": "a", "ã": "a", "é": "e", "è": "e", "ë": "e", "ê": "e", "í": "i", "ì": "i", "ï": "i", "î": "i", "ó": "o", "ò": "o", "ö": "o", "ô": "o", "õ": "o", "ú": "u", "ù": "u", "ü": "u", "û": "u", "ñ": "n", "ç": "c" };
  UI.norm = function (s) {
    if (!s) { return ""; }
    s = String(s).toLowerCase();
    var out = "";
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      out += ACC[ch] || ch;
    }
    return out.replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").replace(/^\s+|\s+$/g, "");
  };

  var STOP = { "de": 1, "la": 1, "el": 1, "los": 1, "las": 1, "un": 1, "una": 1, "para": 1, "por": 1, "con": 1, "del": 1, "al": 1, "en": 1, "es": 1, "que": 1, "the": 1, "for": 1, "with": 1, "of": 1, "a": 1, "an": 1, "and": 1, "or": 1, "to": 1, "app": 1, "apk": 1, "aplicacion": 1, "aplicaciones": 1, "aplicación": 1 };
  UI.tokens = function (s) {
    var n = UI.norm(s).split(" ");
    var out = [];
    for (var i = 0; i < n.length; i++) { if (n[i] && !STOP[n[i]]) { out.push(n[i]); } }
    return out;
  };

  /* ---------- sinónimos e intents ---------- */
  var SYN = {
    "instagram": "instagram", "ig": "instagram", "insta": "instagram",
    "fb": "facebook", "face": "facebook", "feis": "facebook",
    "wa": "whatsapp", "wasap": "whatsapp", "whatsap": "whatsapp", "guasap": "whatsapp",
    "yt": "youtube", "utube": "youtube", "yutube": "youtube",
    "reddit": "reddit", "reditor": "reddit",
    "twit": "twitter", "tuit": "twitter",
    "tiktok": "tiktok", "tok": "tiktok",
    "navegador": "browser", "nabegador": "browser", "browser": "browser", "brouser": "browser",
    "teclado": "keyboard", "keybord": "keyboard",
    "galeria": "gallery", "fotos": "gallery", "photos": "gallery", "photo": "gallery",
    "camara": "camera", "camaras": "camera", "cam": "camera",
    "mapa": "maps", "mapas": "maps", "gps": "maps", "navegacion": "maps",
    "correo": "mail", "mail": "mail", "email": "mail", "gmail": "mail",
    "mensajes": "messaging", "mensajeria": "messaging", "chat": "messaging", "messenger": "messaging",
    "musica": "music", "mp3": "music", "audio": "music", "canciones": "music", "shazam": "shazam", "shazan": "shazam",
    "video": "video", "peliculas": "video", "movies": "video", "reproductor": "player",
    "juego": "games", "juegos": "games", "game": "games", "gaming": "games",
    "emulador": "emulator", "emuladores": "emulator", "gba": "emulator", "nes": "emulator",
    "snes": "emulator", "psp": "emulator", "psx": "emulator", "n64": "n64", "megadrive": "emulator", "genesis": "emulator",
    "retro": "games", "clasicos": "games", "clasico": "games", "viejo": "old",
    "tor": "tor", "anonimo": "tor", "privacidad": "privacy", "privacy": "privacy", "vpn": "network",
    "archivos": "files", "archivo": "files", "explorador": "files", "gestor": "files", "file": "files",
    "oficina": "office", "documentos": "office", "docs": "office", "notas": "notes", "notes": "notes",
    "contrasena": "password", "password": "password", "passwords": "password", "clave": "password",
    "bateria": "battery", "battery": "battery",
    "lanzador": "launcher", "launcher": "launcher", "home": "launcher", "escritorio": "launcher",
    "fondo": "wallpaper", "fondos": "wallpaper", "wallpaper": "wallpaper", "tema": "look", "iconos": "look",
    "clima": "weather", "tiempo": "weather", "weather": "weather", "pronostico": "weather",
    "reloj": "clock", "alarma": "clock", "clock": "clock", "cronometro": "clock",
    "calculadora": "calculator", "calc": "calculator",
    "diccionario": "dictionary", "dictionary": "dictionary", "traductor": "translate",
    "rss": "rss", "feed": "rss", "noticias": "rss", "news": "rss",
    "backup": "backup", "copia": "backup", "respaldo": "backup",
    "pdf": "pdf", "libro": "reader", "libros": "reader", "leer": "reader", "lector": "reader", "ebook": "reader",
    "wifi": "wifi", "wiffi": "wifi", "red": "network", "network": "network", "internet": "network",
    "ssh": "ssh", "terminal": "terminal", "consola": "terminal", "linux": "terminal",
    "torrent": "torrent", "p2p": "torrent", "magnet": "torrent",
    "qr": "barcode", "codigo": "barcode", "barras": "barcode",
    "minecraft": "minecraft", "angry": "angrybirds", "birds": "angrybirds", "temple": "templrun",
    "subway": "subway", "surf": "subway", "flash": "flash", "sonic": "sonic", "mario": "mario",
    "zombies": "zombies", "shooter": "shooter", "carrera": "racing", "carreras": "racing", "racing": "racing",
    "matrix": "matrix", "mastodon": "mastodon", "xmpp": "xmpp", "jabber": "xmpp",
    "telegram": "telegram", "discord": "discord", "spotify": "spotify", "netflix": "netflix",
    "firefox": "firefox", "chrome": "chrome", "opera": "opera", "kiwi": "kiwi", "via": "via",
    "winamp": "winamp", "skype": "skype", "hangout": "hangouts", "hangouts": "hangouts",
    "swype": "swype", "liviano": "light", "ligero": "light", "ligera": "light", "rapido": "light", "fast": "light",
    "blackberry": "blackberry", "bb10": "blackberry"
  };
  UI.SYN = SYN;

  var CAT_KW = {
    "browser": "browser", "youtube": "youtube", "social": "social", "chat": "chat", "reddit": "reddit",
    "media": "media", "reading": "reading", "files": "files", "tools": "tools",
    "system": "system", "network": "network", "security": "security", "look": "look",
    "maps": "maps", "office": "office", "weather": "weather", "clock": "time", "camera": "camera",
    "dictionary": "reading", "translate": "reading", "rss": "reading", "password": "security",
    "music": "media", "video": "media", "mail": "chat", "messaging": "chat", "keyboard": "look",
    "gallery": "camera", "launcher": "look", "wallpaper": "look", "battery": "tools",
    "calculator": "tools", "notes": "office", "pdf": "reading", "reader": "reading",
    "emulator": "games-emu", "n64": "games-emu", "tor": "browser", "privacy": "security", "torrent": "network",
    "wifi": "network", "ssh": "tools", "terminal": "tools", "barcode": "tools", "flash": "browser",
    "revival": "revival", "revivales": "revival", "revived": "revival",
    "parche": "revival", "parches": "revival", "parcheada": "revival", "parcheadas": "revival",
    "patched": "revival", "market": "revival", "tienda": "revival", "store": "revival",
    "hangouts": "revival", "chaton": "revival", "kakaotalk": "revival", "spotify": "revival",
    "games": "games", "retro": "games-retro", "arcade": "games-action", "puzzle": "games-puzzle",
    "rpg": "games-rpg", "shooter": "games-action", "zombies": "games-action", "racing": "games-action",
    "shazam": "media", "sonic": "games-retro", "mario": "games-retro", "minecraft": "games-retro",
    "blackberry": "revival"
  };

  /* ---------- scoring ---------- */
  UI.searchScore = function (app, qNorm, qToks) {
    var score = 0, i, t;
    var nName = UI.norm(app.n);
    var nNameEs = UI.norm(app.n + " " + (app.r && app.r.length ? " " + app.r.join(" ") : ""));
    if (qNorm && nName.indexOf(qNorm) > -1) { score += 100; }
    if (qNorm && nName.indexOf(qNorm) === 0) { score += 60; }
    for (i = 0; i < qToks.length; i++) {
      t = qToks[i];
      /* FIX v5: tokens de 1 carácter ("s voice") matcheaban casi todo */
      if (t.length < 2) { continue; }
      var sw = SYN[t] || t;
      if (nNameEs.indexOf(t) > -1) { score += 40; }
      if (nNameEs.indexOf(sw) > -1) { score += 55; }
      if (app.p && UI.norm(app.p).indexOf(sw) > -1) { score += 30; }
      if (UI.norm(app.es).indexOf(sw) > -1 || UI.norm(app.en).indexOf(sw) > -1) { score += 14; }
      if (app.r && app.r.length && UI.norm(app.r.join(" ")).indexOf(sw) > -1) { score += 70; }
      var catkw = CAT_KW[sw];
      if (catkw) {
        if (app.c === catkw) { score += 26; }
        else if (catkw === "games" && app.c.indexOf("games-") === 0) { score += 26; }
        else if (app.c.indexOf(catkw) === 0 && catkw.indexOf("games-") === 0) { score += 18; }
      }
    }
    if (app.o && score > 0) { score += 0.4; }
    return score;
  };

  /* ---------- levenshtein + sugerencia ---------- */
  UI.levenshtein = function (a, b) {
    if (a === b) { return 0; }
    if (!a.length) { return b.length; }
    if (!b.length) { return a.length; }
    var m = a.length, n = b.length, i, j;
    var prev = [], cur = [];
    for (j = 0; j <= n; j++) { prev[j] = j; }
    for (i = 1; i <= m; i++) {
      cur[0] = i;
      for (j = 1; j <= n; j++) {
        var cost = a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
      }
      var tmp = prev; prev = cur; cur = tmp;
    }
    return prev[n];
  };

  UI.didYouMean = function (qToks) {
    if (!qToks.length || !window.OLDA_APPS) { return null; }
    var best = null, bestD = 3, i, j, names;
    for (i = 0; i < window.OLDA_APPS.length; i++) {
      var a = window.OLDA_APPS[i];
      names = UI.norm(a.n).split(" ");
      for (j = 0; j < names.length; j++) {
        var nm = names[j];
        if (nm.length < 4) { continue; }
        for (var k = 0; k < qToks.length; k++) {
          var d = UI.levenshtein(qToks[k], nm);
          if (d > 0 && d < bestD) { bestD = d; best = a.n; }
        }
      }
    }
    return best;
  };
})();
