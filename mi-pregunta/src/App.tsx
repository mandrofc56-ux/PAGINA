import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUp, Heart } from 'lucide-react';
import memoriesData from './data/memories.json';
import { FloatingHearts } from './components/FloatingHearts';
import { MusicPlayer } from './components/MusicPlayer';
import { Welcome } from './components/Welcome';
import { Distance } from './components/Distance';
import { Memories } from './components/Memories';
import { AboutHer } from './components/AboutHer';
import { Dreams } from './components/Dreams';
import { Gallery, type LightboxItem } from './components/Gallery';
import { LoveLetter } from './components/LoveLetter';
import { Proposal, type ProposalAnswer } from './components/Proposal';
import { prefersReducedMotion, resolvePublicAsset } from './utils/animations';

const NAV_ITEMS = [
  { id: 'distance', label: 'Distancia' },
  { id: 'memories', label: 'Recuerdos' },
  { id: 'about-her', label: 'Para ti' },
  { id: 'dreams', label: 'Sueños' },
  { id: 'gallery', label: 'Galería' },
  { id: 'letter', label: 'Carta' },
  { id: 'proposal', label: 'Pregunta' },
] as const;

const SESSION_KEYS = {
  started: 'mi_pregunta_started',
  section: 'mi_pregunta_section',
  answer: 'mi_pregunta_answer',
};

function readSessionBoolean(key: string, fallback: boolean): boolean {
  try {
    const val = sessionStorage.getItem(key);
    return val === null ? fallback : val === 'true';
  } catch {
    return fallback;
  }
}

function readSessionAnswer(): ProposalAnswer {
  try {
    const val = sessionStorage.getItem(SESSION_KEYS.answer);
    if (val === 'accepted' || val === 'thinking' || val === 'pending') {
      return val;
    }
    return 'pending';
  } catch {
    return 'pending';
  }
}

export const App: React.FC = () => {
  const audioRef = useRef<HTMLAudioElement>(null);

  const [hasStarted, setHasStarted] = useState<boolean>(() =>
    readSessionBoolean(SESSION_KEYS.started, false)
  );
  const [activeSection, setActiveSection] = useState<string>(() => {
    try {
      return sessionStorage.getItem(SESSION_KEYS.section) || 'welcome';
    } catch {
      return 'welcome';
    }
  });
  const [proposalAnswer, setProposalAnswer] = useState<ProposalAnswer>(() =>
    readSessionAnswer()
  );

  // Estado del reproductor musical persistente
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.65);
  const [audioError, setAudioError] = useState(false);

  // Progreso de lectura y botón volver arriba
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Lightbox compartido desde tarjetas de recuerdos
  const [externalLightbox, setExternalLightbox] = useState<LightboxItem | null>(null);

  const musicSrc = resolvePublicAsset(memoriesData.music.src);

  // Sincroniza volumen y mute con el elemento <audio>
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
    audio.muted = isMuted;
  }, [volume, isMuted]);

  // Persistencia de estado durante la sesión
  useEffect(() => {
    try {
      sessionStorage.setItem(SESSION_KEYS.started, String(hasStarted));
      sessionStorage.setItem(SESSION_KEYS.section, activeSection);
      sessionStorage.setItem(SESSION_KEYS.answer, proposalAnswer);
    } catch {
      // Ignorar si sessionStorage no está disponible
    }
  }, [hasStarted, activeSection, proposalAnswer]);

  // Seguimiento de progreso de scroll y botón volver arriba
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0;
      setScrollProgress(progress);
      setShowBackToTop(scrollTop > 420);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [hasStarted]);

  // Detección de la sección activa para el menú de navegación
  useEffect(() => {
    const sectionIds = ['welcome', ...NAV_ITEMS.map((item) => item.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.05 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [hasStarted]);

  const scrollToSection = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    });
    setActiveSection(id);
  }, []);

  const startMusicIfNeeded = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || isPlaying) return;
    try {
      audio.volume = volume;
      audio.muted = isMuted;
      await audio.play();
      setIsPlaying(true);
      setAudioError(false);
    } catch {
      // Si el navegador bloquea o falla la reproducción, el botón manual sigue disponible
      setIsPlaying(false);
    }
  }, [isPlaying, isMuted, volume]);

  const handleStartStory = useCallback(() => {
    setHasStarted(true);
    void startMusicIfNeeded();
    window.setTimeout(() => {
      scrollToSection('distance');
    }, 120);
  }, [scrollToSection, startMusicIfNeeded]);

  const handleTogglePlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }
    try {
      await audio.play();
      setIsPlaying(true);
      setAudioError(false);
    } catch {
      setAudioError(true);
    }
  }, [isPlaying]);

  const handleToggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  const handleVolumeChange = useCallback((nextVolume: number) => {
    setVolume(nextVolume);
    if (nextVolume > 0) {
      setIsMuted(false);
    }
  }, []);

  const handleOpenMemoryLightbox = useCallback(
    (src: string, title: string, caption: string) => {
      setExternalLightbox({ src, title, caption });
    },
    []
  );

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#0b0d1a] text-[#fff8f5]">
      {/* Elemento de audio persistente en toda la experiencia */}
      <audio
        ref={audioRef}
        src={musicSrc}
        loop
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => setAudioError(true)}
      />

      {/* Fondo estelar y corazones suaves */}
      <FloatingHearts intense={activeSection === 'proposal' || proposalAnswer === 'accepted'} />

      {/* Barra superior de progreso de la historia */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 z-50 h-1 w-full bg-white/5"
      >
        <div
          className="h-full bg-gradient-to-r from-[#e6c27a] via-[#f7b8d0] to-[#d92b5a] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Navegación superior flotante adaptable (móvil y escritorio) */}
      {hasStarted && (
        <header className="fixed top-3 left-1/2 z-40 w-[calc(100%-1.5rem)] max-w-3xl -translate-x-1/2 sm:top-4">
          <nav
            aria-label="Navegación entre secciones de nuestra historia"
            className="glass-card no-scrollbar flex items-center gap-1 overflow-x-auto rounded-full px-2 py-1.5 shadow-xl sm:justify-center sm:gap-1.5 sm:px-3"
          >
            <button
              type="button"
              onClick={() => scrollToSection('welcome')}
              aria-label="Ir al inicio"
              className={`flex shrink-0 items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                activeSection === 'welcome'
                  ? 'bg-gradient-to-r from-[#d92b5a] to-[#9b7ede] text-white'
                  : 'text-[#f7b8d0] hover:bg-white/10'
              }`}
            >
              <Heart className="h-3.5 w-3.5 fill-current" />
              <span className="hidden sm:inline">Inicio</span>
            </button>

            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-medium whitespace-nowrap transition ${
                  activeSection === item.id
                    ? 'bg-white/18 text-[#fff8f5] shadow-inner'
                    : 'text-[#fff8f5]/72 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </header>
      )}

      {/* Contenido principal */}
      <main className="relative z-10">
        <Welcome hasStarted={hasStarted} onStartStory={handleStartStory} />

        {hasStarted && (
          <div className="relative">
            <div className="gold-hairline mx-auto max-w-4xl opacity-60" />
            <Distance />
            <div className="gold-hairline mx-auto max-w-4xl opacity-45" />
            <Memories onOpenImage={handleOpenMemoryLightbox} />
            <div className="gold-hairline mx-auto max-w-4xl opacity-45" />
            <AboutHer />
            <div className="gold-hairline mx-auto max-w-4xl opacity-45" />
            <Dreams />
            <div className="gold-hairline mx-auto max-w-4xl opacity-45" />
            <Gallery
              externalItem={externalLightbox}
              onCloseExternal={() => setExternalLightbox(null)}
            />
            <div className="gold-hairline mx-auto max-w-4xl opacity-45" />
            <LoveLetter onGoToProposal={() => scrollToSection('proposal')} />
            <Proposal
              answer={proposalAnswer}
              onAnswerChange={setProposalAnswer}
            />
          </div>
        )}
      </main>

      {/* Reproductor musical persistente */}
      <MusicPlayer
        isPlaying={isPlaying}
        isMuted={isMuted}
        volume={volume}
        hasError={audioError}
        onTogglePlay={() => void handleTogglePlay()}
        onToggleMute={handleToggleMute}
        onVolumeChange={handleVolumeChange}
      />

      {/* Botón flotante para volver arriba */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => scrollToSection('welcome')}
          aria-label="Volver arriba"
          className="glass-card fixed right-4 bottom-4 z-40 flex h-11 w-11 items-center justify-center rounded-full text-[#f7b8d0] shadow-xl transition hover:scale-105 hover:border-[#f7b8d0]/50 hover:text-white active:scale-95 sm:right-6 sm:bottom-6"
          style={{ marginBottom: 'env(safe-area-inset-bottom, 0px)' }}
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}
    </div>
  );
};

export default App;
