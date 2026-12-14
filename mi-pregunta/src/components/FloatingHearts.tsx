import React, { useMemo } from 'react';

interface FloatingHeartsProps {
  intense?: boolean;
}

interface StarDot {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: string;
  delay: string;
  color: string;
}

interface RisingHeart {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  opacity: number;
}

/**
 * Fondo ambiental con estrellas centelleantes, partículas luminosas y corazones flotantes.
 * Optimizado para bajo consumo en dispositivos móviles y respeto a prefers-reduced-motion.
 */
export const FloatingHearts: React.FC<FloatingHeartsProps> = ({ intense = false }) => {
  const stars = useMemo<StarDot[]>(() => {
    const count = intense ? 36 : 24;
    const colors = ['#fff8f5', '#f7b8d0', '#e6c27a', '#b79ced'];
    return Array.from({ length: count }, (_, idx) => ({
      id: idx,
      left: `${((idx * 37 + 11) % 96) + 2}%`,
      top: `${((idx * 53 + 7) % 92) + 3}%`,
      size: (idx % 3) + 2,
      duration: `${2.8 + (idx % 5) * 0.65}s`,
      delay: `${(idx % 7) * 0.45}s`,
      color: colors[idx % colors.length],
    }));
  }, [intense]);

  const hearts = useMemo<RisingHeart[]>(() => {
    const count = intense ? 14 : 8;
    return Array.from({ length: count }, (_, idx) => ({
      id: idx,
      left: `${((idx * 43 + 9) % 90) + 5}%`,
      size: 12 + (idx % 4) * 5,
      duration: `${12 + (idx % 5) * 2.5}s`,
      delay: `${(idx % 6) * 1.9}s`,
      opacity: intense ? 0.42 : 0.24,
    }));
  }, [intense]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Estrellas y partículas luminosas */}
      {stars.map((star) => (
        <span
          key={`star-${star.id}`}
          className="animate-twinkle absolute rounded-full"
          style={
            {
              left: star.left,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
              backgroundColor: star.color,
              boxShadow: `0 0 ${star.size * 3}px ${star.color}`,
              '--twinkle-duration': star.duration,
              '--twinkle-delay': star.delay,
            } as React.CSSProperties
          }
        />
      ))}

      {/* Corazones flotantes suaves */}
      {hearts.map((heart) => (
        <svg
          key={`heart-${heart.id}`}
          viewBox="0 0 24 24"
          className="animate-heart-rise absolute -bottom-10"
          style={
            {
              left: heart.left,
              width: `${heart.size}px`,
              height: `${heart.size}px`,
              opacity: heart.opacity,
              '--heart-duration': heart.duration,
              '--heart-delay': heart.delay,
            } as React.CSSProperties
          }
          fill="url(#floatingHeartGrad)"
        >
          <defs>
            <linearGradient id="floatingHeartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f7b8d0" />
              <stop offset="100%" stopColor="#d92b5a" />
            </linearGradient>
          </defs>
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      ))}
    </div>
  );
};
