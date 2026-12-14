import React, { useEffect, useRef, useState } from 'react';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  ImagePlus,
  Maximize2,
  X,
} from 'lucide-react';
import memoriesData from '../data/memories.json';
import { animateSectionReveal, resolvePublicAsset } from '../utils/animations';

export interface LightboxItem {
  src: string;
  title: string;
  caption: string;
  tag?: string;
}

interface GalleryProps {
  externalItem: LightboxItem | null;
  onCloseExternal: () => void;
}

/**
 * SECCIÓN 8: Galería de fotografías en diseño Masonry con Lightbox interactivo.
 * Utiliza exclusivamente las imágenes reales encontradas en el proyecto (sin duplicados)
 * junto con espacios claramente identificados para futuros recuerdos.
 */
export const Gallery: React.FC<GalleryProps> = ({ externalItem, onCloseExternal }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const photos = memoriesData.gallery.items;

  useEffect(() => {
    const cleanup = animateSectionReveal(sectionRef.current);
    return cleanup;
  }, []);

  // Soporte completo de teclado para el Lightbox (Escape, Flecha Izquierda/Derecha)
  useEffect(() => {
    const isOpen = selectedIndex !== null || externalItem !== null;
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
        onCloseExternal();
      } else if (selectedIndex !== null && event.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === null ? 0 : (prev + 1) % photos.length));
      } else if (selectedIndex !== null && event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? 0 : (prev - 1 + photos.length) % photos.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, externalItem, photos.length, onCloseExternal]);

  const activeGalleryPhoto = selectedIndex !== null ? photos[selectedIndex] : null;
  const lightboxData: LightboxItem | null =
    externalItem ??
    (activeGalleryPhoto
      ? {
          src: resolvePublicAsset(activeGalleryPhoto.src),
          title: activeGalleryPhoto.title,
          caption: activeGalleryPhoto.caption,
          tag: activeGalleryPhoto.tag,
        }
      : null);

  const handlePrev = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex - 1 + photos.length) % photos.length);
  };

  const handleNext = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % photos.length);
  };

  const closeModal = () => {
    setSelectedIndex(null);
    onCloseExternal();
  };

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="section-shell relative z-10"
      aria-labelledby="gallery-title"
    >
      <div className="mb-12 text-center" data-reveal>
        <span className="inline-flex items-center gap-2 rounded-full border border-[#e6c27a]/30 bg-[#e6c27a]/10 px-4 py-1 text-xs font-medium tracking-wider text-[#e6c27a] uppercase">
          <Camera className="h-3.5 w-3.5" />
          Álbum de recuerdos
        </span>
        <h2
          id="gallery-title"
          className="font-serif-romantic text-gradient-romantic mt-4 text-3xl font-semibold sm:text-5xl"
        >
          {memoriesData.gallery.title}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-[#fff8f5]/72 sm:text-base">
          {memoriesData.gallery.subtitle}
        </p>
      </div>

      {/* Masonry con fotos reales + espacios ilustrados futuros */}
      <div className="masonry-grid" data-reveal>
        {photos.map((photo, index) => (
          <figure
            key={photo.id}
            className="masonry-item glass-card group overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1 hover:border-[#f7b8d0]/40"
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(index)}
              aria-label={`Abrir fotografía: ${photo.title}`}
              className="relative block w-full cursor-zoom-in overflow-hidden bg-[#121428] text-left"
            >
              <img
                src={resolvePublicAsset(photo.src)}
                alt={photo.title}
                loading="lazy"
                className="h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0d1a]/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <span className="absolute top-3 left-3 rounded-full border border-white/15 bg-[#0b0d1a]/75 px-3 py-1 text-[11px] font-semibold text-[#f7b8d0] backdrop-blur-md">
                {photo.tag}
              </span>
              <span className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#0b0d1a]/75 text-white opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                <Maximize2 className="h-3.5 w-3.5" />
              </span>
            </button>
            <figcaption className="p-4 sm:p-5">
              <h3 className="font-serif-romantic text-xl font-semibold text-[#fff8f5]">
                {photo.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#fff8f5]/78 sm:text-sm">
                {photo.caption}
              </p>
            </figcaption>
          </figure>
        ))}

        {/* Placeholders románticos claramente identificados para futuras fotos reales */}
        {memoriesData.gallery.placeholders.map((placeholder) => (
          <div
            key={placeholder.id}
            className="masonry-item rounded-3xl border border-dashed border-[#f7b8d0]/30 bg-gradient-to-br from-[#1b1734]/75 to-[#121326]/75 p-6 text-center backdrop-blur-md"
          >
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#e6c27a]/30 bg-[#e6c27a]/10 text-[#e6c27a]">
              <ImagePlus className="h-5 w-5" />
            </div>
            <h3 className="font-serif-romantic text-xl font-semibold text-[#fff8f5]">
              {placeholder.title}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#fff8f5]/75 sm:text-sm">
              {placeholder.caption}
            </p>
            <p className="mt-3 inline-block rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-[#f7b8d0]/80">
              Placeholder editable: <code>{placeholder.folderHint}</code>
            </p>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {lightboxData && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxData.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#060711]/92 p-3 backdrop-blur-xl sm:p-6"
          onClick={closeModal}
        >
          <div
            className="glass-card relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Barra superior del lightbox */}
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <p className="truncate font-serif-romantic text-xl font-semibold text-[#fff8f5]">
                  {lightboxData.title}
                </p>
                {selectedIndex !== null && (
                  <p className="text-xs text-[#f7b8d0]/80">
                    Fotografía {selectedIndex + 1} de {photos.length}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Cerrar vista ampliada"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:bg-white/15"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Imagen ampliada */}
            <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-black/45 p-3 sm:p-5">
              <img
                src={lightboxData.src}
                alt={lightboxData.title}
                className="max-h-[64vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
              />

              {selectedIndex !== null && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Fotografía anterior"
                    className="absolute left-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#0b0d1a]/80 text-white shadow-lg transition hover:scale-105 hover:bg-[#d92b5a]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Siguiente fotografía"
                    className="absolute right-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#0b0d1a]/80 text-white shadow-lg transition hover:scale-105 hover:bg-[#d92b5a]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Pie descriptivo */}
            <div className="border-t border-white/10 px-4 py-3.5 sm:px-6">
              <p className="text-sm leading-relaxed text-[#fff8f5]/88">
                {lightboxData.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
