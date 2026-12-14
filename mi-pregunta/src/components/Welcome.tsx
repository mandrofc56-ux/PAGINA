import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Heart, Sparkles, ArrowDown } from 'lucide-react';
import memoriesData from '../data/memories.json';
import { prefersReducedMotion } from '../utils/animations';

interface WelcomeProps {
  hasStarted: boolean;
  onStartStory: () => void;
}

/**
 * SECCIÓN 1: Bienvenida cinematográfica a pantalla completa.
 * Dos corazones luminosos se acercan suavemente sobre un cielo nocturno,
 * conectando Venezuela y México antes de abrir el resto de la historia.
 */
export const Welcome: React.FC<WelcomeProps> = ({ hasStarted, onStartStory }) => {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-welcome-fade]',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.18,
          ease: 'power3.out',
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="welcome"
      ref={containerRef}
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-4 pt-16 pb-24 text-center sm:px-6 sm:py-16"
    >
      {/* Halos cinematográficos de fondo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d92b5a]/20 blur-[100px] sm:h-[28rem] sm:w-[28rem]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/3 bottom-1/4 h-60 w-60 rounded-full bg-[#a78bfa]/15 blur-[95px] sm:h-96 sm:w-96"
      />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center">
        {/* Etiqueta superior */}
        <div
          data-welcome-fade
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#e6c27a]/30 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wide text-[#f7b8d0] backdrop-blur-md sm:text-sm"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#e6c27a]" />
          <span>{memoriesData.projectTitle}</span>
        </div>

        {/* Animación de dos corazones luminosos y conexión Venezuela - México */}
        <div
          data-welcome-fade
          className="glass-card mb-8 w-full max-w-md rounded-3xl px-5 py-6 sm:px-8 sm:py-7"
        >
          <div className="flex items-center justify-between gap-2">
            {/* Venezuela */}
            <div className="flex flex-col items-center">
              <span className="text-2xl sm:text-3xl" role="img" aria-label="Bandera de Venezuela">
                🇻🇪
              </span>
              <span className="mt-1 text-xs font-semibold tracking-wider text-[#fff8f5]/85 uppercase">
                Venezuela
              </span>
            </div>

            {/* Dos corazones acercándose + arco luminoso */}
            <div className="relative flex flex-1 items-center justify-center px-2 py-3">
              <svg
                aria-hidden="true"
                viewBox="0 0 220 56"
                className="h-12 w-full overflow-visible"
              >
                <defs>
                  <linearGradient id="welcomeArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#e6c27a" stopOpacity="0.25" />
                    <stop offset="50%" stopColor="#f7b8d0" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.35" />
                  </linearGradient>
                </defs>
                <path
                  d="M 12 36 Q 110 4 208 36"
                  fill="none"
                  stroke="url(#welcomeArcGrad)"
                  strokeWidth="2"
                  className="animate-dash-flow"
                />
              </svg>

              <div className="absolute inset-0 flex items-center justify-center">
                <span className="animate-converge-left inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#d92b5a]/25 text-[#f7b8d0] shadow-[0_0_24px_rgba(247,184,208,0.55)]">
                  <Heart className="h-4 w-4 fill-current" />
                </span>
                <span className="animate-converge-right inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#a78bfa]/25 text-[#ffd6e7] shadow-[0_0_24px_rgba(167,139,250,0.55)]">
                  <Heart className="h-4 w-4 fill-current" />
                </span>
              </div>
            </div>

            {/* México */}
            <div className="flex flex-col items-center">
              <span className="text-2xl sm:text-3xl" role="img" aria-label="Bandera de México">
                🇲🇽
              </span>
              <span className="mt-1 text-xs font-semibold tracking-wider text-[#fff8f5]/85 uppercase">
                México
              </span>
            </div>
          </div>
          <p className="mt-2 text-xs text-[#f7b8d0]/80">
            Dos corazones acercándose a pesar del mapa
          </p>
        </div>

        {/* Frase principal */}
        <h1
          data-welcome-fade
          className="font-serif-romantic text-3xl leading-tight font-semibold tracking-tight text-[#fff8f5] sm:text-5xl md:text-6xl"
        >
          “{memoriesData.welcome.quote}”
        </h1>

        {/* Subtítulo */}
        <p
          data-welcome-fade
          className="mt-5 text-base font-medium text-[#f7b8d0] sm:text-xl"
        >
          {memoriesData.welcome.subquote}
        </p>

        {/* Botón principal */}
        <div data-welcome-fade className="mt-9 flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={onStartStory}
            className="animate-pulse-glow group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#d92b5a] via-[#e24572] to-[#9b7ede] px-8 py-4 text-base font-semibold text-white transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] sm:px-10 sm:text-lg"
          >
            <span>{hasStarted ? 'Continuar nuestra historia' : memoriesData.welcome.cta}</span>
            <ArrowDown className="h-5 w-5 transition-transform duration-300 group-hover:translate-y-1" />
          </button>
          <span className="text-xs text-[#fff8f5]/55">
            Al abrirla sonará una melodía pensada para este momento
          </span>
        </div>
      </div>
    </section>
  );
};
