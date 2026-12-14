import React, { useState } from 'react';
import { Music, Pause, Play, Volume2, VolumeX, ChevronUp, ChevronDown } from 'lucide-react';
import memoriesData from '../data/memories.json';

interface MusicPlayerProps {
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  hasError: boolean;
  onTogglePlay: () => void;
  onToggleMute: () => void;
  onVolumeChange: (nextVolume: number) => void;
}

/**
 * Reproductor flotante persistente con Play/Pause, control de volumen,
 * silenciado, indicador de estado y ondas musicales animadas.
 * Adaptado a escritorio y móvil con vista compacta desplegable.
 */
export const MusicPlayer: React.FC<MusicPlayerProps> = ({
  isPlaying,
  isMuted,
  volume,
  hasError,
  onTogglePlay,
  onToggleMute,
  onVolumeChange,
}) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <aside
      aria-label="Reproductor de música de fondo"
      className="fixed bottom-4 left-4 z-40 max-w-[calc(100vw-5.5rem)] sm:bottom-6 sm:left-6 sm:max-w-xs"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <div className="glass-card rounded-2xl px-3 py-2.5 shadow-2xl transition-all duration-300 sm:px-4 sm:py-3">
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Botón Play / Pause */}
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pausar música de fondo' : 'Reproducir música de fondo'}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#d92b5a] to-[#a78bfa] text-white shadow-lg shadow-[#d92b5a]/30 transition hover:scale-105 active:scale-95"
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
          </button>

          {/* Título + indicador y ondas */}
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <Music className="h-3.5 w-3.5 shrink-0 text-[#f7b8d0]" />
              <p className="truncate text-xs font-semibold text-[#fff8f5]">
                {memoriesData.music.title}
              </p>
            </div>
            <div className="mt-0.5 flex items-center gap-2">
              {/* Ondas musicales animadas */}
              <div
                aria-hidden="true"
                className="flex h-3 items-end gap-0.5"
              >
                {[0, 1, 2, 3].map((bar) => (
                  <span
                    key={bar}
                    className={`w-0.5 rounded-full bg-gradient-to-t from-[#d92b5a] to-[#e6c27a] transition-all ${
                      isPlaying && !isMuted ? 'animate-sound-bar h-3' : 'h-1 opacity-45'
                    }`}
                    style={
                      {
                        '--bar-speed': `${0.65 + bar * 0.14}s`,
                        '--bar-delay': `${bar * 0.1}s`,
                      } as React.CSSProperties
                    }
                  />
                ))}
              </div>
              <span className="truncate text-[11px] text-[#f7b8d0]/85">
                {hasError
                  ? 'Audio no disponible'
                  : isPlaying
                    ? isMuted
                      ? 'Silenciado'
                      : 'Sonando ahora'
                    : 'Música en pausa'}
              </span>
            </div>
          </div>

          {/* Botón rápido de silencio */}
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? 'Activar sonido' : 'Silenciar música'}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#fff8f5]/85 transition hover:bg-white/15"
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="h-4 w-4 text-[#f7b8d0]" />
            ) : (
              <Volume2 className="h-4 w-4 text-[#e6c27a]" />
            )}
          </button>

          {/* Toggle deslizador de volumen en móvil/escritorio */}
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            aria-label={expanded ? 'Ocultar control de volumen' : 'Mostrar control de volumen'}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#fff8f5]/80 transition hover:bg-white/15"
          >
            {expanded ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
          </button>
        </div>

        {/* Control deslizante de volumen */}
        {expanded && (
          <div className="mt-2.5 border-t border-white/10 pt-2.5">
            <div className="flex items-center gap-2.5">
              <span className="text-[11px] font-medium text-[#fff8f5]/70">Volumen</span>
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={isMuted ? 0 : volume}
                onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                aria-label="Control deslizante de volumen"
                className="h-1.5 w-full cursor-pointer accent-[#f7b8d0]"
              />
              <span className="w-8 text-right text-[11px] tabular-nums text-[#e6c27a]">
                {Math.round((isMuted ? 0 : volume) * 100)}%
              </span>
            </div>
            <p className="mt-1 truncate text-[10px] text-white/50">
              {memoriesData.music.artist}
            </p>
          </div>
        )}
      </div>
    </aside>
  );
};
