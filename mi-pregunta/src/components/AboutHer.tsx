import React, { useEffect, useRef } from 'react';
import { Heart, ShieldCheck, Quote } from 'lucide-react';
import memoriesData from '../data/memories.json';
import { animateSectionReveal } from '../utils/animations';

/**
 * SECCIÓN 4: Algo que quiero que sepas.
 * Espacio íntimo, sincero y respetuoso sobre su historia de vida,
 * su hijo, sus tiempos y el cariño genuino sin presiones.
 */
export const AboutHer: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const cleanup = animateSectionReveal(sectionRef.current);
    return cleanup;
  }, []);

  return (
    <section
      id="about-her"
      ref={sectionRef}
      className="section-shell relative z-10"
      aria-labelledby="about-her-title"
    >
      <div
        data-reveal
        className="glass-card-warm relative overflow-hidden rounded-[2rem] p-6 sm:p-10 md:p-12"
      >
        {/* Resplandor sutil */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#d92b5a]/18 blur-[90px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#e6c27a]/12 blur-[90px]"
        />

        <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.35fr_0.9fr] lg:gap-12">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#e6c27a]/30 bg-[#e6c27a]/10 px-4 py-1 text-xs font-medium tracking-wider text-[#e6c27a] uppercase">
              <ShieldCheck className="h-3.5 w-3.5" />
              Desde la sinceridad
            </span>

            <h2
              id="about-her-title"
              className="font-serif-romantic text-gradient-romantic mt-4 text-3xl font-semibold sm:text-5xl"
            >
              {memoriesData.aboutHer.title}
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#fff8f5]/88 sm:text-base sm:leading-relaxed">
              {memoriesData.aboutHer.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Tarjeta íntima lateral con cita destacada y espacio opcional de foto */}
          <div className="flex flex-col gap-5">
            <div className="rounded-3xl border border-[#f7b8d0]/25 bg-gradient-to-br from-[#2b1736]/80 to-[#14152b]/85 p-6 shadow-xl sm:p-8">
              <Quote className="h-7 w-7 text-[#e6c27a]/80" />
              <p className="font-serif-romantic mt-4 text-2xl leading-snug font-medium italic text-[#fff8f5] sm:text-[26px]">
                “{memoriesData.aboutHer.featuredQuote}”
              </p>
              <div className="gold-hairline my-5" />
              <div className="flex items-center gap-2.5 text-xs font-medium text-[#f7b8d0]">
                <Heart className="h-4 w-4 fill-[#d92b5a] text-[#d92b5a]" />
                <span>Cariño, respeto, comprensión y verdad</span>
              </div>
            </div>

            <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.03] px-5 py-4 text-center">
              <p className="text-xs font-medium text-[#fff8f5]/70">
                Espacio opcional para una fotografía especial tuya o nuestra
              </p>
              <p className="mt-1 text-[11px] text-[#e6c27a]/75">
                Puedes añadirla en <code>public/images/nosotros/</code> cuando quieras
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
