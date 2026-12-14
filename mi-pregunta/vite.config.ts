import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Plugin que adapta la salida de Vite para que funcione sin errores de CORS/módulos:
 * 1) Al abrir index.html directamente desde el explorador (file://)
 * 2) Al subir dist/ o la carpeta raíz a Netlify Drop / Netlify Git / Vercel / GitHub Pages.
 */
function portableHtmlPlugin(): Plugin {
  return {
    name: 'portable-html-plugin',
    apply: 'build',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      const builtHtmlPath = path.join(distDir, 'app.vite.html');
      const distIndexPath = path.join(distDir, 'index.html');
      const rootIndexPath = path.resolve(__dirname, 'index.html');

      if (!fs.existsSync(builtHtmlPath)) {
        return;
      }

      let html = fs.readFileSync(builtHtmlPath, 'utf8');

      // Quitar type="module" y crossorigin en scripts/estilos locales para compatibilidad con file:// y Netlify
      html = html
        .replace(/\s+type="module"/g, '')
        .replace(/\s+crossorigin(?=\s+(?:href|src)="\.\/)/g, '')
        .replace(/<script\s+src="([^"]+)"><\/script>/g, '<script defer src="$1"></script>');

      fs.writeFileSync(distIndexPath, html, 'utf8');
      fs.unlinkSync(builtHtmlPath);

      // Generar index.html en la raíz apuntando al bundle compilado en ./dist/assets/
      // y resolviendo imágenes/música desde ./public/ cuando se abre directo o vía Netlify Drop
      const rootHtml = html
        .replace(/href="\.\/assets\//g, 'href="./dist/assets/')
        .replace(
          /<script defer src="\.\/assets\/([^"]+)"><\/script>/g,
          '<script>window.__ASSET_BASE__ = "./public/";</script>\n    <script defer src="./dist/assets/$1"></script>'
        );

      fs.writeFileSync(rootIndexPath, rootHtml, 'utf8');
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), portableHtmlPlugin()],
  base: './',
  server: {
    open: '/app.vite.html',
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    cssCodeSplit: false,
    assetsInlineLimit: 4096,
    rollupOptions: {
      input: path.resolve(__dirname, 'app.vite.html'),
      output: {
        format: 'iife',
        inlineDynamicImports: true,
        entryFileNames: 'assets/app.js',
        assetFileNames: (assetInfo) => {
          if (assetInfo.name && assetInfo.name.endsWith('.css')) {
            return 'assets/app.css';
          }
          return 'assets/[name][extname]';
        },
      },
    },
  },
});
