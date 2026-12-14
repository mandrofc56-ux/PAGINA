import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window {
    __ASSET_BASE__?: string;
  }
}

/**
 * Comprueba si el usuario/dispositivo prefiere movimiento reducido.
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Resuelve rutas dentro de public/ de forma compatible con:
 * - apertura directa de index.html en la raíz (window.__ASSET_BASE__ = './public/')
 * - apertura directa de dist/index.html (file://)
 * - publicación estática en Netlify, Vercel o GitHub Pages.
 */
export function resolvePublicAsset(relativePath: string): string {
  const runtimeBase =
    typeof window !== 'undefined' && window.__ASSET_BASE__
      ? window.__ASSET_BASE__
      : import.meta.env.BASE_URL || './';
  const normalizedBase = runtimeBase.endsWith('/') ? runtimeBase : `${runtimeBase}/`;
  const cleanPath = relativePath.replace(/^\/+/, '');
  const encodedSegments = cleanPath
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/');
  return `${normalizedBase}${encodedSegments}`;
}

/**
 * Animación reutilizable de aparición al hacer scroll con GSAP + ScrollTrigger,
 * respetando prefers-reduced-motion.
 */
export function animateSectionReveal(container: HTMLElement | null): () => void {
  if (!container || prefersReducedMotion()) {
    return () => {};
  }

  const ctx = gsap.context(() => {
    const items = container.querySelectorAll<HTMLElement>('[data-reveal]');
    if (items.length === 0) return;

    gsap.fromTo(
      items,
      {
        y: 34,
        opacity: 0,
        scale: 0.98,
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: container,
          start: 'top 80%',
          once: true,
        },
      }
    );
  }, container);

  return () => ctx.revert();
}
