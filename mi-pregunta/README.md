# A kilómetros de ti, pero cerca de tu corazón ❤️

Experiencia web romántica, estática e interactiva creada con **React + TypeScript + Vite + Tailwind CSS + GSAP + Lucide Icons**, pensada para funcionar en **móvil** (Android / iPhone) y **PC**, sin PHP ni servidores backend.

Funciona tanto **abriendo `index.html` directamente desde tu computadora** (`file://`) como **publicada en Netlify, Vercel o GitHub Pages**.

## Estructura del proyecto

```text
mi-pregunta/
├── index.html              # Listo para abrir directo en el navegador o subir a Netlify Drop
├── app.vite.html           # Plantilla fuente usada por Vite en desarrollo y build
├── netlify.toml            # Configuración automática de build y rutas SPA para Netlify
├── _redirects              # Regla de respaldo SPA para Netlify
├── package.json
├── vite.config.ts          # Compila un bundle IIFE compatible con file:// y web estática
├── tsconfig.json
├── README.md
├── dist/                   # Carpeta compilada lista para publicar en cualquier hosting
└── public/
    ├── _redirects
    ├── music/
    │   └── Love Story (Orchestra version) - Indila (slowed, reverb, 10 min loop, choir part only) - 10 Minute Loops.mp3
    └── images/
        ├── recuerdos/      # 1.jpg .. 5.jpg (capturas reales de Roblox y Free Fire)
        ├── nosotros/       # Carpeta opcional para agregar fotos personales futuras
        └── decorations/
```

## Abrir directamente en tu PC (sin instalar Node.js)

Haz doble clic en `mi-pregunta/index.html` (o en `mi-pregunta/dist/index.html`). El proyecto ya está compilado en un bundle portátil (`dist/assets/app.js` y `dist/assets/app.css`) sin `type="module"` para evitar bloqueos CORS de `file://`.

## Publicar gratis en Netlify (3 formas)

### Opción 1: Netlify Drop (arrastrar y soltar, la más rápida)
1. Entra a [app.netlify.com/drop](https://app.netlify.com/drop).
2. Arrastra la carpeta `mi-pregunta/dist` (o la carpeta completa `mi-pregunta`).
3. En segundos tendrás tu enlace `https://...netlify.app` listo para compartir.

### Opción 2: Git + Netlify (deploy automático)
1. Sube `mi-pregunta` a un repositorio de GitHub.
2. En Netlify, elige **Add new site → Import an existing project**.
3. `netlify.toml` ya configura automáticamente:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
   - **SPA redirect:** `/* -> /index.html (200)`
   *(Si tu repositorio incluye la carpeta padre `PAGINA`, configura `Base directory` en `mi-pregunta` desde Netlify).*

### Opción 3: Netlify CLI
```bash
cd mi-pregunta
npx netlify deploy --prod --dir=dist
```
*(`.netlify/` ya está incluido en `.gitignore` para no subir archivos de estado local).*

## Desarrollo y recompilación local (opcional si editas `src/`)

Si modificas archivos en `src/` o `src/data/memories.json`, necesitas **Node.js 18+** (recomendado 22 LTS):

```bash
cd mi-pregunta
npm install
npm run dev      # Inicia Vite y abre app.vite.html
npm run build    # Regenera dist/ e index.html portátil
```

## Personalización rápida

- **Textos, recuerdos y galería:** edita `src/data/memories.json` y vuelve a ejecutar `npm run build`.
- **Fotografías adicionales:** añade tus fotos en `public/images/nosotros/` o `public/images/recuerdos/` y regístralas en `src/data/memories.json`.
- **WhatsApp:** configurado en `src/utils/whatsapp.ts` apuntando a `https://wa.me/584142124201` con mensaje codificado mediante `encodeURIComponent`.
