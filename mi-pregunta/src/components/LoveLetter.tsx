import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Mail, MailOpen, Heart, ArrowDown, Sparkles } from 'lucide-react';
import memoriesData from '../data/memories.json';
import { animateSectionReveal, prefersReducedMotion } from '../utils/animations';

interface LoveLetterProps {
  onGoToProposal: () => void;
}

/**
 * SECCIÓN 6: Carta digital interactiva con animación de sobre y efecto
 * de escritura progresiva (máquina de escribir).
 */
export const LoveLetter: React.FC<LoveLetterProps> = ({ onGoToProposal }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isOpened, setIsOpened] = useState(false);
  const [typedLength, setTypedLength] = useState(0);

  const fullText = useMemo(
    () => memoriesData.letter.paragraphs.join('\n\n'),
    []
  );

  const isTypingDone = typedLength >= fullText.length;

  useEffect(() => {
    const cleanup = animateSectionReveal(sectionRef.current);
    return cleanup;
  }, []);

  useEffect(() => {
    if (!isOpened) return;

    if (prefersReducedMotion()) {
      setTypedLength(fullText.length);
      return;
    }

    if (typedLength >= fullText.length) return;

    const timer = window.setTimeout(() => {
      setTypedLength((prev) => Math.min(prev + 2, fullText.length));
    }, 24);

    return () => window.clearTimeout(timer);
  }, [isOpened, typedLength, fullText]);

  const handleOpenEnvelope = () => {
    setIsOpened(true);
    if (prefersReducedMotion()) {
      setTypedLength(fullText.length);
    }
  };

  const visibleParagraphs = fullText.slice(0, typedLength).split('\n\n');

  return (
    <section
      id="letter"
      ref={sectionRef}
      className="section-shell relative z-10"
      aria-labelledby="letter-title"
    >
      <div className="mb-10 text-center" data-reveal>
        <span className="inline-flex items-center gap-2 rounded-full border border-[#f7b8d0]/25 bg-[#f7b8d0]/10 px-4 py-1 text-xs font-medium tracking-wider text-[#f7b8d0] uppercase">
          <Mail className="h-3.5 w-3.5 text-[#e6c27a]" />
          Carta digital
        </span>
        <h2
          id="letter-title"
          className="font-serif-romantic text-gradient-romantic mt-4 text-3xl font-semibold sm:text-5xl"
        >
          {memoriesData.letter.title}
        </h2>
      </div>

      <div data-reveal className="mx-auto max-w-2xl">
        {!isOpened ? (
          /* Sobre interactivo cerrado */
          <div className="flex justify-center">
            <button
              type="button"
              onClick={handleOpenEnvelope}
              className="glass-card-warm group relative w-full max-w-md cursor-pointer overflow-hidden rounded-3xl p-8 text-center transition-all duration-500 hover:-translate-y-2 hover:border-[#f7b8d0]/50 hover:shadow-[0_28px_70px_rgba(217,43,90,0.28)] sm:p-10"
            >
              {/* Solapa decorativa del sobre */}
              <div
                aria-hidden="true"
                className="mx-auto mb-6 flex h-24 w-28 items-center justify-center rounded-2xl border border-[#e6c27a]/35 bg-gradient-to-br from-[#d92b5a]/25 via-[#2a173b] to-[#a78bfa]/25 shadow-xl transition-transform duration-500 group-hover:scale-105"
              >
                <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-[#e6c27a]/50 bg-gradient-to-br from-[#d92b5a] to-[#b51d48] shadow-lg shadow-[#d92b5a]/40">
                  <Heart className="h-6 w-6 fill-white text-white transition-transform duration-300 group-hover:scale-110" />
                </div>
              </div>

              <p className="font-serif-romantic text-2xl font-semibold text-[#fff8f5] sm:text-3xl">
                Para ti, con todo mi cariño
              </p>
              <p className="mt-2 text-sm text-[#f7b8d0]">
                {memoriesData.letter.envelopeHint}
              </p>

              <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#e6c27a]/40 bg-white/5 px-5 py-2 text-xs font-semibold tracking-wide text-[#e6c27a] transition group-hover:bg-[#e6c27a]/15">
                <MailOpen className="h-4 w-4" />
                Abrir sobre
              </span>
            </button>
          </div>
        ) : (
          /* Carta abierta con efecto máquina de escribir */
          <div className="glass-card-warm relative overflow-hidden rounded-[2rem] border-[#f7b8d0]/30 p-6 shadow-2xl sm:p-10">
            <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2 text-xs font-medium text-[#e6c27a]">
                <Sparkles className="h-4 w-4" />
                <span>De Venezuela para México</span>
              </div>
              {!isTypingDone && (
                <button
                  type="button"
                  onClick={() => setTypedLength(fullText.length)}
                  className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-[#fff8f5]/80 transition hover:bg-white/15"
                >
                  Mostrar carta completa
                </button>
              )}
            </div>

            <div className="min-h-[260px] space-y-4 text-base leading-relaxed text-[#fff8f5]/92 sm:text-lg sm:leading-relaxed">
              {visibleParagraphs.map((paragraph, index) => (
                <p key={index}>
                  {paragraph}
                  {index === visibleParagraphs.length - 1 && !isTypingDone && (
                    <span
                      aria-hidden="true"
                      className="ml-1 inline-block h-5 w-0.5 animate-pulse bg-[#f7b8d0] align-middle"
                    />
                  )}
                </p>
              ))}
            </div>

            {isTypingDone && (
              <div className="mt-8 flex flex-col items-center border-t border-white/10 pt-7 text-center">
                <button
                  type="button"
                  onClick={onGoToProposal}
                  className="animate-pulse-glow group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#d92b5a] to-[#9b7ede] px-8 py-4 text-base font-semibold text-white shadow-xl transition hover:scale-[1.03] active:scale-[0.98]"
                >
                  <span>{memoriesData.letter.cta}</span>
                  <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-1" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
