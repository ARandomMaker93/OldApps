# OldApps v5.1 — Publica tu página GRATIS en GitHub Pages (con GitHub Actions)

Guía paso a paso para subir **OldApps** a GitHub y que se publique automáticamente
como página web gratuita en cada cambio. No necesitas instalar nada ni saber
programar: solo una cuenta de GitHub (gratis en github.com/signup).

> Para la documentación de la app en sí (qué es, estructura, novedades, política
> de enlaces), abre `LEEME-README.txt`.

---

## Qué contiene este paquete

| Archivo / carpeta | Qué es |
| --- | --- |
| `index.html`, `css/`, `js/`, `data/`, `icons/`, `favicon.ico` | La web OldApps (100% estática, sin build) |
| `.github/workflows/deploy.yml` | El robot de GitHub Actions que publica el sitio automáticamente |
| `.nojekyll` | Le dice a GitHub Pages que no procese nada extra (publica los archivos tal cual) |
| `.gitignore` | Evita que subas basura del sistema operativo (`.DS_Store`, `Thumbs.db`...) |
| `README.md` | Esta guía |
| `LEEME-README.txt` | Documentación de la app |

**Importante:** los archivos que empiezan con punto (`.github`, `.nojekyll`,
`.gitignore`) son visibles en Windows. En Mac, dentro de Finder pulsa
`Cmd + Shift + .` (punto) para que aparezcan. **No los saltes: el workflow de
`.github` es el que hace la magia.**

---

## Paso 1 · Crear el repositorio (1 minuto)

1. Entra en **https://github.com/new** con tu sesión iniciada.
2. **Repository name**: un nombre corto y minúsculas, por ejemplo `oldapps`
   (será parte de tu URL: `https://tuusuario.github.io/oldapps/`).
3. **Visibility**: elige **Public**. (Pages es gratis solo en repositorios
   públicos; en privados requiere plan de pago.)
4. NO marques "Add a README" ni "Add .gitignore" (ya vienen incluidos aquí).
5. Pulsa el botón verde **Create repository**.

Déjalo vacío por ahora: en el Paso 3 subimos todo el contenido.

---

## Paso 2 · Activar Pages con Actions (30 segundos, UNA sola vez)

Esta es la opción que la gente olvida y por la que "no funciona". Hazla ahora,
**antes** de subir los archivos, para que el primer despliegue salga bien:

1. En tu nuevo repositorio, entra en la pestaña **Settings** (arriba, la última).
2. En el menú de la izquierda pulsa **Pages** (sección "Code and automation").
3. En el bloque **Build and deployment**, donde dice **Source**, cambia el
   valor a **GitHub Actions** (por defecto dice "Deploy from a branch").
4. Listo. No hay que tocar nada más en esta pantalla.

---

## Paso 3 · Subir los archivos

Elige UNA de estas tres opciones. Todas acaban igual: los 391 archivos del
paquete dentro del repositorio.

### Opción A · Solo navegador, sin instalar nada (5 tandas)

La web de GitHub admite **máximo 100 archivos por tanda** y los iconos son 355,
así que se sube en varios commits. Es mecánico, 5 minutos en total.

1. **Descomprime el ZIP** en tu escritorio (GitHub no descomprime ZIPs).
2. Entra en tu repositorio y pulsa el enlace **uploading an existing file**
   (o botón **Add file → Upload files**).
3. **Tanda 1 — todo excepto los iconos (36 archivos):**
   Arrastra a la zona de subida: `index.html`, `favicon.ico`, `README.md`,
   `LEEME-README.txt`, `.nojekyll`, `.gitignore` y las carpetas
   `.github`, `css`, `js`, `data` (arrastra las carpetas ENTERAS, GitHub
   conserva su ruta).
4. Debajo, en **Commit changes**, escribe como resumen `OldApps v5.1` y pulsa
   el botón verde **Commit changes**.
5. **Crear la carpeta de iconos (1 vez):** vuelve a la raíz del repo,
   **Add file → Create new file**, escribe exactamente `icons/.gitkeep`
   (al escribir la `/` GitHub crea la carpeta), baja y pulsa **Commit changes**.
6. **Tandas 2 a 5 — los iconos:** entra en la carpeta `icons/` del repositorio,
   pulsa **Add file → Upload files** y arrastra unos 90 PNG cada vez
   (90 + 90 + 90 + 85 = 355). Tras cada tanda, **Commit changes**
   (resumen sugerido: `Iconos (n/4)`).
   Los archivos caen dentro de `icons/` porque estás dentro de esa carpeta.
7. Cuando termines, la raíz del repositorio debe mostrar `index.html` y las
   carpetas `css`, `js`, `data`, `icons` — sin ninguna carpeta intermedia
   tipo `OldApps-v5.1/`.

> Cada commit dispara un despliegue automático; no importa, la última tanda
> deja el sitio completo. Total: 6 commits.

### Opción B · GitHub Desktop, todo en UN commit (recomendada si tienes prisa)

App gráfica gratuita de GitHub, sin escribir comandos (desktop.github.com).

1. Descomprime el ZIP y guarda la carpeta.
2. Instala y abre **GitHub Desktop**, inicia sesión.
3. **File → Clone Repository →** pestaña **GitHub.com** → elige el repo que
   creaste en el Paso 1 → **Clone**. Se guarda por defecto en
   `Documentos\GitHub\tu-repo`.
4. Copia DENTRO de esa carpeta el contenido COMPLETO del paquete (las 5 carpetas
   `.github`, `css`, `js`, `data`, `icons` más todos los archivos sueltos,
   incluidos `.nojekyll` y `.gitignore`), sin carpeta intermedia.
5. En GitHub Desktop verás 391 archivos en cambios. Escribe el resumen
   `OldApps v5.1` y pulsa **Commit to main**.
6. Pulsa **Push origin**. Con esto ya se está desplegando (paso 4).

### Opción C · Terminal con git

```bash
cd carpeta-descomprimida-del-paquete
git init
git add .
git commit -m "OldApps v5.1"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/NOMBRE-DEL-REPO.git
git push -u origin main
```

(Si usas SSH, pon la URL SSH de tu repo en el `remote add`.)

---

## Paso 4 · Ver cómo se despliega (1-2 minutos)

1. Entra en la pestaña **Actions** de tu repositorio.
2. Verás el flujo **"Desplegar a GitHub Pages"** ejecutándose con un círculo
   amarillo. Espera a que se ponga **verde** (icono de check).
3. Si sale **rojo**, ve a la sección "Problemas frecuentes" más abajo — el caso
   más común es no haber hecho el Paso 2, y se arregla en un minuto.

---

## Paso 5 · Tu página gratuita, lista

Tu sitio queda publicado en:

```
https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/
```

Por ejemplo `https://anastasia-dev.github.io/oldapps/`. Con HTTPS y CDN global
incluidos. Esa URL es compartible; cada vez que actualices el repositorio,
el sitio se redespliega solo en menos de 1 minuto.

> La app usa rutas relativas y navegación por hash (`#...`), así que funciona
> perfectamente dentro del subdirectorio del repo sin configurar nada.

---

## Actualizar el sitio (el flujo de siempre)

1. Edita el archivo que toque en GitHub (botón del lápiz) o súbelo modificado:
   - Cambios de datos/apps → `data/apps-*.js`
   - Textos de interfaz → `js/01-i18n.js`
   - Estilos → `css/*.css`
2. **Commit changes**.
3. GitHub Actions lo publica solo. Mira el check verde en la pestaña Actions
   y refresca la web (si no ves el cambio, fuerza recarga: `Ctrl+F5`).

También puedes redesplegar a mano sin cambios: pestaña **Actions →
"Desplegar a GitHub Pages" → Run workflow → Run workflow**.

---

## Problemas frecuentes

**El workflow salió rojo con "Get Pages site failed" o "Resource not accessible"**
Falta el Paso 2: Settings → Pages → Source → **GitHub Actions**. Hecho eso,
pestaña **Actions → entra en el run fallido → Re-run all jobs**. Se pondrá verde.

**Actions ni siquiera se ejecuta al hacer push**
- Comprueba que el archivo quedó exactamente en
  `.github/workflows/deploy.yml` (si subiste por navegador sin ver la carpeta
  `.github`, créalo a mano: **Add file → Create new file**, escribe
  `.github/workflows/deploy.yml`, pega el YAML del apéndice del final de esta
  guía y haz commit).
- Comprueba que tu rama principal se llama `main` (es el estándar). Si se
  llama distinto, edita `branches: ["main"]` en el workflow.

**404 al abrir la URL**
- Mira Actions: si el último run no está verde, aún no se desplegó.
- Revisa la URL: usa TU usuario y el nombre EXACTO del repo (respeta
  mayúsculas/minúsculas).

**La web abre en blanco o dice que necesita JavaScript**
- `index.html` debe estar en la RAÍZ del repositorio. Si subiste una carpeta
  que contenía todo (tipo `OldApps-v5.1/index.html`), mueve los archivos a la
  raíz.
- Verifica que `js/` y `data/` se subieron completos (mira dentro en GitHub).

**Los iconos salen como letras de colores (tile con inicial)**
Los PNG no están en `icons/` o quedaron en la raíz. Comprueba en GitHub que
`icons/` tiene 355 PNG y que en la raíz no hay PNG sueltos. La app está
preparada para esto y muestra la inicial como respaldo, así que no se rompe
nada, pero con los PNG queda bonito.

**¿Cuánto cuesta? ¿Hay límites?**
Todo gratis: repositorio público + Pages + Actions en repos públicos sin
coste. Tu sitio pesa ~1.2 MB, muy lejos de cualquier límite (Pages permite
~1 GB y ~100 GB de tráfico al mes).

---

## Extras opcionales

**Dominio propio:** si algún día compras `midominio.com`, en Settings → Pages
→ **Custom domain** escribe el dominio, crea en tu registrador un registro
CNAME apuntando a `TU-USUARIO.github.io` y marca **Enforce HTTPS**.

**Licencia:** si quieres definir cómo pueden reutilizar tu catálogo,
**Add file → Create new file →** escribe `LICENSE` y elige una plantilla
(MIT es la típica para compartir libremente).

---

## Apéndice · Contenido completo de `.github/workflows/deploy.yml`

Si tuvieras que recrear el archivo a mano en GitHub, pega exactamente esto
(coincide con el incluido en el paquete):

```yaml
name: Desplegar a GitHub Pages

on:
  push:
    branches: ["main"]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: true

jobs:
  deploy:
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - name: Bajar el codigo del repositorio
        uses: actions/checkout@v7

      - name: Configurar GitHub Pages
        uses: actions/configure-pages@v6

      - name: Empaquetar el sitio como artefacto
        uses: actions/upload-pages-artifact@v5
        with:
          path: "."

      - name: Publicar en GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v5
```

---

## English quick start

1. Create a **public** repo at https://github.com/new (e.g. `oldapps`).
2. Repo **Settings → Pages → Source → GitHub Actions**.
3. Upload the package contents (web upload is limited to 100 files per
   batch — upload everything except `icons/` first, then the 355 icons in
   ~4 batches into the `icons/` folder; or use GitHub Desktop / git for a
   single commit). `index.html` must sit at the repo root.
4. Wait for the **"Desplegar a GitHub Pages"** workflow to turn green
   (Actions tab).
5. Site is live at `https://YOUR-USER.github.io/REPO-NAME/` — every push
   redeploys automatically. Zero build, zero cost.

---

*Paquete preparado el 2026-12-06 · OldApps v5.1 «Contadores vivos + Minecraft y YouTube» · La app no requiere ningún paso de compilación: GitHub Pages la sirve tal cual.*
