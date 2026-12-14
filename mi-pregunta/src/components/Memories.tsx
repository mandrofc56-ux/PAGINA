import React, { useEffect, useRef, useState } from 'react';
import { Gamepad2, Headphones, Flame, Sparkles, ImagePlus } from 'lucide-react';
import memoriesData from '../data/memories.json';
import { animateSectionReveal, resolvePublicAsset } from '../utils/animations';

interface MemoriesProps {
  onOpenImage?: (src: string, title: string, caption: string) => void;
}

/**
 * SECCIÓN 3: Nuestros recuerdos gaming (Roblox, Free Fire, Discord).
 * Muestra tarjetas animadas con las capturas reales del proyecto cuando existen
 * y una ilustración romántica dedicada para las llamadas por Discord.
 */
export const Memories: React.FC<MemoriesProps> = ({ onOpenImage }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeImageByCard, setActiveImageByCard] = useState<Record<string, number>>({
    roblox: 0,
    'free-fire': 0,
  });

  useEffect(() => {
    const cleanup = animateSectionReveal(sectionRef.current);
    return cleanup;
  }, []);

  const renderBadgeIcon = (id: string) => {
    if (id === 'roblox') return <Gamepad2 className="h-4 w-4 text-[#f7b8d0]" />;
    if (id === 'free-fire') return <Flame className="h-4 w-4 text-[#e6c27a]" />;
    return <Headphones className="h-4 w-4 text-[#b79ced]" />;
  };

  return (
    <section
      id="memories"
      ref={sectionRef}
      className="section-shell relative z-10"
      aria-labelledby="memories-title"
    >
      <div className="mb-12 text-center" data-reveal>
        <span className="inline-flex items-center gap-2 rounded-full border border-[#a78bfa]/30 bg-[#a78bfa]/10 px-4 py-1 text-xs font-medium tracking-wider text-[#d7c4ff] uppercase">
          <Sparkles className="h-3.5 w-3.5 text-[#f7b8d0]" />
          Nuestros recuerdos
        </span>
        <h2
          id="memories-title"
          className="font-serif-romantic text-gradient-romantic mt-4 text-3xl font-semibold sm:text-5xl"
        >
          {memoriesData.memoriesSection.title}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-[#fff8f5]/72 sm:text-base">
          {memoriesData.memoriesSection.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
        {memoriesData.memoriesSection.cards.map((card) => {
          const images = card.extraImages && card.extraImages.length > 0 ? card.extraImages : [];
          const activeIndex = activeImageByCard[card.id] ?? 0;
          const currentImage = images[activeIndex] ?? card.image;

          return (
            <article
              key={card.id}
              data-reveal
              className="glass-card group flex flex-col overflow-hidden rounded-3xl transition-all duration-500 hover:-translate-y-2 hover:border-[#f7b8d0]/40 hover:shadow-[0_24px_60px_rgba(217,43,90,0.22)]"
            >
              {/* Cabecera visual: fotografía real o ilustración romántica de Discord */}
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#121428]">
                {currentImage ? (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenImage?.(
                          resolvePublicAsset(currentImage),
                          card.title,
                          card.text
                        )
                      }
                      aria-label={`Ampliar imagen de ${card.title}`}
                      className="block h-full w-full cursor-zoom-in"
                    >
                      <img
                        src={resolvePublicAsset(currentImage)}
                        alt={card.alt}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
                      />
                    </button>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0d1a] via-transparent to-black/20 opacity-75"
                    />
                  </>
                ) : (
                  /* Ilustración personalizada para Discord (sin inventar fotos) */
                  <div className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1d173b] via-[#271b4d] to-[#3f1e47] p-6 text-center">
                    <div className="mb-3 flex items-center gap-3">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#f7b8d0]/30 bg-[#f7b8d0]/15 text-lg shadow-lg">
                        🇻🇪
                      </span>
                      <div className="flex h-8 items-end gap-1">
                        {[0, 1, 2, 3, 4].map((bar) => (
                          <span
                            key={bar}
                            className="animate-sound-bar h-6 w-1 rounded-full bg-gradient-to-t from-[#a78bfa] to-[#f7b8d0]"
                            style={
                              {
                                '--bar-speed': `${0.7 + bar * 0.12}s`,
                                '--bar-delay': `${bar * 0.08}s`,
                              } as React.CSSProperties
                            }
                          />
                        ))}
                      </div>
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#a78bfa]/35 bg-[#a78bfa]/15 text-lg shadow-lg">
                        🇲🇽
                      </span>
                    </div>
                    <p className="font-serif-romantic text-xl font-semibold text-[#fff8f5]">
                      En llamada contigo
                    </p>
                    <span className="mt-1.5 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-0.5 text-[11px] text-[#fff8f5]/70">
                      <ImagePlus className="h-3 w-3 text-[#e6c27a]" />
                      Ilustración • espacio para captura opcional
                    </span>
                  </div>
                )}

                {/* Insignia de juego/momento */}
                <div className="pointer-events-none absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0b0d1a]/75 px-3 py-1 text-xs font-semibold text-[#fff8f5] backdrop-blur-md">
                  {renderBadgeIcon(card.id)}
                  <span>{card.badge}</span>
                </div>

                {/* Selector de miniaturas cuando hay varias fotos reales del mismo juego */}
                {images.length > 1 && (
                  <div className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0b0d1a]/75 px-2.5 py-1 backdrop-blur-md">
                    {images.map((imgPath, idx) => (
                      <button
                        key={imgPath}
                        type="button"
                        onClick={() =>
                          setActiveImageByCard((prev) => ({
                            ...prev,
                            [card.id]: idx,
                          }))
                        }
                        aria-label={`Ver foto ${idx + 1} de ${card.badge}`}
                        className={`h-2 rounded-full transition-all ${
                          idx === activeIndex
                            ? 'w-5 bg-[#f7b8d0]'
                            : 'w-2 bg-white/40 hover:bg-white/75'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Contenido textual */}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-serif-romantic text-2xl font-semibold text-[#fff8f5]">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#fff8f5]/82 sm:text-[15px]">
                  {card.text}
                </p>
                {card.placeholderHint && (
                  <p className="mt-4 border-t border-white/10 pt-3 text-[11px] text-[#e6c27a]/75">
                    {card.placeholderHint}
                  </p>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
