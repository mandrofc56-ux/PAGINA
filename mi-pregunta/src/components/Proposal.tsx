import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { Heart, MessageCircleHeart, RotateCcw, Sparkles } from 'lucide-react';
import memoriesData from '../data/memories.json';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { animateSectionReveal, prefersReducedMotion } from '../utils/animations';

export type ProposalAnswer = 'pending' | 'accepted' | 'thinking';

interface ProposalProps {
  answer: ProposalAnswer;
  onAnswerChange: (nextAnswer: ProposalAnswer) => void;
}

interface BurstParticle {
  id: number;
  x: number;
  y: number;
  scale: number;
  color: string;
}

/**
 * SECCIÓN FINAL: LA GRAN PREGUNTA.
 * Escenario cinematográfico con pétalos flotantes, partículas luminosas,
 * decisión libre y respetuosa, celebración animada y enlace preparado a WhatsApp.
 */
export const Proposal: React.FC<ProposalProps> = ({ answer, onAnswerChange }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const celebrationRef = useRef<HTMLDivElement>(null);
  const [showBurst, setShowBurst] = useState(false);

  const whatsappUrl = useMemo(() => buildWhatsAppUrl(), []);

  const petals = useMemo(
    () =>
      Array.from({ length: 16 }, (_, idx) => ({
        id: idx,
        left: `${((idx * 29 + 5) % 92) + 4}%`,
        duration: `${10 + (idx % 5) * 2.2}s`,
        delay: `${(idx % 6) * 1.4}s`,
        size: 12 + (idx % 3) * 4,
      })),
    []
  );

  const burstParticles = useMemo<BurstParticle[]>(() => {
    const colors = ['#f7b8d0', '#d92b5a', '#e6c27a', '#b79ced', '#fff8f5'];
    return Array.from({ length: 28 }, (_, idx) => {
      const angle = (idx / 28) * Math.PI * 2;
      const radius = 90 + (idx % 4) * 42;
      return {
        id: idx,
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius,
        scale: 0.75 + (idx % 3) * 0.35,
        color: colors[idx % colors.length],
      };
    });
  }, []);

  useEffect(() => {
    const cleanup = animateSectionReveal(sectionRef.current);
    return cleanup;
  }, []);

  useEffect(() => {
    if (answer !== 'accepted') return;
    if (prefersReducedMotion()) return;

    setShowBurst(true);
    const timer = window.setTimeout(() => setShowBurst(false), 2600);

    if (celebrationRef.current) {
      gsap.fromTo(
        celebrationRef.current,
        { scale: 0.92, opacity: 0, y: 20 },
        { scale: 1, opacity: 1, y: 0, duration: 0.85, ease: 'back.out(1.4)' }
      );
    }

    return () => window.clearTimeout(timer);
  }, [answer]);

  const handleAccept = () => {
    onAnswerChange('accepted');
  };

  const handleThink = () => {
    onAnswerChange('thinking');
  };

  return (
    <section
      id="proposal"
      ref={sectionRef}
      aria-labelledby="proposal-question"
      className="relative z-10 overflow-hidden py-20 sm:py-28"
    >
      {/* Fondo cinematográfico rosa, cereza y violeta */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-[#2c1238]/75 to-[#1c0d29]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-[#d92b5a]/28 via-[#f7b8d0]/20 to-[#9b7ede]/28 blur-[110px] sm:h-[36rem] sm:w-[36rem]"
      />

      {/* Pétalos flotantes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {petals.map((petal) => (
          <span
            key={petal.id}
            className="animate-petal absolute -top-8 rounded-tl-full rounded-br-full bg-gradient-to-br from-[#f7b8d0]/60 to-[#d92b5a]/55 blur-[0.5px]"
            style={
              {
                left: petal.left,
                width: `${petal.size}px`,
                height: `${petal.size * 1.35}px`,
                '--petal-duration': petal.duration,
                '--petal-delay': petal.delay,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <div className="section-shell safe-bottom-pad relative z-10 !py-0">
        <div
          data-reveal
          className="glass-card-warm relative mx-auto max-w-3xl overflow-hidden rounded-[2.25rem] border-[#f7b8d0]/35 px-5 py-10 text-center shadow-[0_30px_90px_rgba(217,43,90,0.28)] sm:px-10 sm:py-14"
        >
          {/* Explosión de corazones y partículas al aceptar */}
          {showBurst && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center overflow-hidden"
            >
              {burstParticles.map((p) => (
                <Heart
                  key={p.id}
                  className="absolute h-5 w-5 fill-current transition-all duration-1000 ease-out"
                  style={{
                    color: p.color,
                    transform: `translate(${p.x}px, ${p.y}px) scale(${p.scale})`,
                    opacity: 0.9,
                  }}
                />
              ))}
            </div>
          )}

          {answer === 'pending' && (
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#e6c27a]/40 bg-[#e6c27a]/10 px-4 py-1.5 text-xs font-medium tracking-wider text-[#e6c27a] uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                De Venezuela 🇻🇪 para México 🇲🇽
              </span>

              <p className="mt-6 text-base font-medium text-[#f7b8d0] sm:text-xl">
                {memoriesData.proposal.preTitle}
              </p>

              <h2
                id="proposal-question"
                className="font-serif-romantic text-gradient-romantic mt-3 text-4xl leading-tight font-bold tracking-tight sm:text-6xl"
              >
                {memoriesData.proposal.question}
              </h2>

              <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#fff8f5]/85 sm:text-base">
                {memoriesData.proposal.subtitle}
              </p>

              {/* Dos botones grandes, dinámicos y 100% libres/accesibles */}
              <div className="mt-9 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={handleAccept}
                  className="animate-pulse-glow inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#d92b5a] via-[#e63968] to-[#b83280] px-8 py-4 text-base font-bold tracking-wide text-white shadow-2xl transition-all duration-300 hover:scale-[1.04] active:scale-[0.98] sm:px-10 sm:text-lg"
                >
                  <span>{memoriesData.proposal.acceptButton}</span>
                </button>

                <button
                  type="button"
                  onClick={handleThink}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#f7b8d0]/40 bg-white/8 px-8 py-4 text-base font-semibold text-[#ffd6e7] backdrop-blur-md transition-all duration-300 hover:border-[#f7b8d0]/75 hover:bg-white/15 active:scale-[0.98] sm:px-9 sm:text-lg"
                >
                  <span>{memoriesData.proposal.thinkButton}</span>
                </button>
              </div>
            </div>
          )}

          {answer === 'accepted' && (
            <div ref={celebrationRef} className="relative z-10 py-2">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#d92b5a] to-[#e6c27a] text-white shadow-2xl shadow-[#d92b5a]/50">
                <Heart className="h-8 w-8 fill-current" />
              </div>

              <h2
                id="proposal-question"
                className="font-serif-romantic text-gradient-romantic text-3xl leading-tight font-bold sm:text-5xl"
              >
                {memoriesData.proposal.acceptedTitle}
              </h2>

              <div className="mx-auto mt-6 max-w-xl space-y-4 text-base leading-relaxed text-[#fff8f5]/92 sm:text-lg">
                {memoriesData.proposal.acceptedParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* Botón de WhatsApp visible exclusivamente después de aceptar */}
              <div className="mt-9 flex flex-col items-center gap-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="animate-pulse-glow inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#25D366] via-[#20bd5a] to-[#128C7E] px-8 py-4 text-base font-bold text-white shadow-2xl transition-all duration-300 hover:scale-[1.04] active:scale-[0.98] sm:px-10 sm:text-lg"
                >
                  <MessageCircleHeart className="h-5 w-5" />
                  <span>{memoriesData.proposal.whatsappButton}</span>
                </a>
                <p className="max-w-md text-xs text-[#fff8f5]/65">
                  Se abrirá WhatsApp con el mensaje preparado para que tú puedas revisarlo y enviarlo cuando quieras.
                </p>

                <button
                  type="button"
                  onClick={() => onAnswerChange('pending')}
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#f7b8d0]/75 underline-offset-4 transition hover:text-[#f7b8d0] hover:underline"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Volver a ver la pregunta
                </button>
              </div>
            </div>
          )}

          {answer === 'thinking' && (
            <div className="relative z-10 py-4">
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#f7b8d0]/35 bg-[#f7b8d0]/15 text-[#f7b8d0]">
                <Heart className="h-6 w-6 fill-current" />
              </div>

              <h2
                id="proposal-question"
                className="font-serif-romantic text-3xl font-semibold text-[#fff8f5] sm:text-4xl"
              >
                Con todo el tiempo que necesites
              </h2>

              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#fff8f5]/90 sm:text-lg">
                {memoriesData.proposal.thinkingMessage}
              </p>

              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={() => onAnswerChange('pending')}
                  className="inline-flex items-center gap-2 rounded-full border border-[#f7b8d0]/40 bg-white/10 px-7 py-3.5 text-sm font-semibold text-[#fff8f5] transition hover:bg-white/20 sm:text-base"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>{memoriesData.proposal.returnButton}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
