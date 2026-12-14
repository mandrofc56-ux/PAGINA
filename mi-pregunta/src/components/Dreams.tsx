import React, { useEffect, useRef } from 'react';
import {
  HeartHandshake,
  Gamepad2,
  Video,
  SunMoon,
  Sparkles,
  Camera,
  Eye,
  Heart,
} from 'lucide-react';
import memoriesData from '../data/memories.json';
import { animateSectionReveal } from '../utils/animations';

/**
 * SECCIÓN 5: Lo que me gustaría vivir contigo.
 * Galería de tarjetas ilustradas con deseos sencillos y sinceros.
 */
export const Dreams: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const cleanup = animateSectionReveal(sectionRef.current);
    return cleanup;
  }, []);

  const renderIcon = (iconName: string) => {
    const baseClass = 'h-6 w-6 text-[#f7b8d0] transition-transform duration-300 group-hover:scale-110';
    switch (iconName) {
      case 'heart-handshake':
        return <HeartHandshake className={baseClass} />;
      case 'gamepad':
        return <Gamepad2 className={baseClass} />;
      case 'video':
        return <Video className={baseClass} />;
      case 'sun-moon':
        return <SunMoon className={baseClass} />;
      case 'sparkles':
        return <Sparkles className={baseClass} />;
      case 'camera':
        return <Camera className={baseClass} />;
      case 'eye':
        return <Eye className={baseClass} />;
      default:
        return <Heart className={baseClass} />;
    }
  };

  return (
    <section
      id="dreams"
      ref={sectionRef}
      className="section-shell relative z-10"
      aria-labelledby="dreams-title"
    >
      <div className="mb-12 text-center" data-reveal>
        <span className="inline-flex items-center gap-2 rounded-full border border-[#f7b8d0]/25 bg-[#f7b8d0]/10 px-4 py-1 text-xs font-medium tracking-wider text-[#f7b8d0] uppercase">
          <Sparkles className="h-3.5 w-3.5 text-[#e6c27a]" />
          Nuestro futuro posible
        </span>
        <h2
          id="dreams-title"
          className="font-serif-romantic text-gradient-romantic mt-4 text-3xl font-semibold sm:text-5xl"
        >
          {memoriesData.dreams.title}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {memoriesData.dreams.items.map((item, idx) => (
          <article
            key={item.id}
            data-reveal
            className={`glass-card group relative overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#e6c27a]/40 ${
              idx === memoriesData.dreams.items.length - 1
                ? 'sm:col-span-2 lg:col-span-1 lg:col-start-2'
                : ''
            }`}
          >
            {/* Detalle decorativo de fondo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-8 -right-8 h-24 w-24 rounded-full bg-gradient-to-br from-[#d92b5a]/20 to-[#a78bfa]/15 blur-xl transition-opacity duration-300 group-hover:opacity-100"
            />

            <div className="relative z-10 flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#f7b8d0]/25 bg-gradient-to-br from-[#d92b5a]/20 to-[#a78bfa]/20">
                {renderIcon(item.icon)}
              </div>
              <div>
                <h3 className="font-serif-romantic text-xl font-semibold text-[#fff8f5]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#fff8f5]/80">
                  {item.description}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <p
        data-reveal
        className="font-serif-romantic mx-auto mt-10 max-w-2xl text-center text-2xl font-medium italic text-[#f7b8d0] sm:text-3xl"
      >
        “{memoriesData.dreams.closing}”
      </p>
    </section>
  );
};
