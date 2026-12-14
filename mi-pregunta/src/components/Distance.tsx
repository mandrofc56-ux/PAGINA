import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Heart, Compass } from 'lucide-react';
import memoriesData from '../data/memories.json';
import { animateSectionReveal, prefersReducedMotion } from '../utils/animations';

/**
 * SECCIÓN 2: Dos países, una conexión.
 * Representa visualmente Venezuela y México unidos por un arco luminoso
 * junto con un contador decorativo simbólico de distancia.
 */
export const Distance: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [symbolicKm, setSymbolicKm] = useState(2500);

  useEffect(() => {
    const cleanup = animateSectionReveal(sectionRef.current);
    return cleanup;
  }, []);

  // Contador decorativo suave desde 0 hasta un valor simbólico aproximado
  useEffect(() => {
    if (prefersReducedMotion()) {
      setSymbolicKm(2500);
      return;
    }

    let frameId = 0;
    let hasAnimated = false;
    const target = 2500;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated) {
          hasAnimated = true;
          const start = performance.now();
          const duration = 1400;

          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setSymbolicKm(Math.round(eased * target));
            if (progress < 1) {
              frameId = requestAnimationFrame(tick);
            }
          };
          frameId = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <section
      id="distance"
      ref={sectionRef}
      className="section-shell relative z-10"
      aria-labelledby="distance-title"
    >
      <div className="mb-10 text-center" data-reveal>
        <span className="inline-flex items-center gap-2 rounded-full border border-[#f7b8d0]/25 bg-[#f7b8d0]/10 px-4 py-1 text-xs font-medium tracking-wider text-[#f7b8d0] uppercase">
          <Compass className="h-3.5 w-3.5 text-[#e6c27a]" />
          Nuestra distancia
        </span>
        <h2
          id="distance-title"
          className="font-serif-romantic text-gradient-romantic mt-4 text-3xl font-semibold sm:text-5xl"
        >
          {memoriesData.distance.title}
        </h2>
      </div>

      {/* Tarjetas de países + línea luminosa */}
      <div
        data-reveal
        className="glass-card relative overflow-hidden rounded-3xl p-5 sm:p-8 md:p-10"
      >
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[1fr_auto_1fr]">
          {/* Tarjeta Venezuela */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-center transition duration-300 hover:border-[#e6c27a]/40 hover:bg-white/[0.07]">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#e6c27a]/25 to-[#d92b5a]/20 text-3xl shadow-inner">
              <span role="img" aria-label="Venezuela">
                {memoriesData.countries.origin.flag}
              </span>
            </div>
            <div className="flex items-center justify-center gap-1.5 text-[#e6c27a]">
              <MapPin className="h-4 w-4" />
              <span className="text-xs font-semibold tracking-widest uppercase">Origen</span>
            </div>
            <h3 className="font-serif-romantic mt-1 text-2xl font-semibold text-[#fff8f5]">
              {memoriesData.countries.origin.name}
            </h3>
            <p className="mt-1.5 text-sm text-[#fff8f5]/70">
              {memoriesData.countries.origin.subtitle}
            </p>
          </div>

          {/* Línea luminosa de conexión */}
          <div className="flex flex-col items-center justify-center py-2">
            {/* Horizontal en escritorio, vertical suave en móvil */}
            <div className="relative flex items-center justify-center md:w-44 lg:w-56">
              <svg
                aria-hidden="true"
                viewBox="0 0 220 70"
                className="hidden h-16 w-full md:block"
              >
                <defs>
                  <linearGradient id="distanceBeam" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#e6c27a" />
                    <stop offset="50%" stopColor="#f7b8d0" />
                    <stop offset="100%" stopColor="#a78bfa" />
                  </linearGradient>
                </defs>
                <path
                  d="M 10 46 Q 110 2 210 46"
                  fill="none"
                  stroke="url(#distanceBeam)"
                  strokeWidth="2.5"
                  className="animate-dash-flow"
                />
                <circle cx="10" cy="46" r="4" fill="#e6c27a" />
                <circle cx="210" cy="46" r="4" fill="#a78bfa" />
              </svg>

              {/* Línea móvil */}
              <div className="h-14 w-0.5 bg-gradient-to-b from-[#e6c27a] via-[#f7b8d0] to-[#a78bfa] md:hidden" />

              <div className="animate-pulse-glow absolute flex h-10 w-10 items-center justify-center rounded-full border border-[#f7b8d0]/40 bg-[#181830] text-[#f7b8d0]">
                <Heart className="h-4 w-4 fill-[#d92b5a] text-[#d92b5a]" />
              </div>
            </div>

            {/* Contador decorativo */}
            <div className="mt-3 rounded-2xl border border-[#e6c27a]/25 bg-[#e6c27a]/10 px-4 py-2 text-center">
              <p className="text-base font-bold tracking-tight text-[#fff8f5] tabular-nums sm:text-lg">
                ~{symbolicKm.toLocaleString('es-ES')}+ km
              </p>
              <p className="text-[11px] font-medium text-[#e6c27a]">
                Distancia simbólica • 0 en el corazón
              </p>
            </div>
          </div>

          {/* Tarjeta México */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-center transition duration-300 hover:border-[#f7b8d0]/40 hover:bg-white/[0.07]">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#f7b8d0]/25 to-[#a78bfa]/25 text-3xl shadow-inner">
              <span role="img" aria-label="México">
                {memoriesData.countries.destination.flag}
              </span>
            </div>
            <div className="flex items-center justify-center gap-1.5 text-[#f7b8d0]">
              <MapPin className="h-4 w-4" />
              <span className="text-xs font-semibold tracking-widest uppercase">Destino</span>
            </div>
            <h3 className="font-serif-romantic mt-1 text-2xl font-semibold text-[#fff8f5]">
              {memoriesData.countries.destination.name}
            </h3>
            <p className="mt-1.5 text-sm text-[#fff8f5]/70">
              {memoriesData.countries.destination.subtitle}
            </p>
          </div>
        </div>

        <div className="gold-hairline my-7" />

        {/* Texto principal */}
        <div className="mx-auto max-w-2xl space-y-4 text-center text-base leading-relaxed text-[#fff8f5]/88 sm:text-lg">
          {memoriesData.distance.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
          <p className="pt-1 text-xs text-[#fff8f5]/55">
            {memoriesData.countries.symbolicDistanceNote}
          </p>
        </div>
      </div>
    </section>
  );
};
