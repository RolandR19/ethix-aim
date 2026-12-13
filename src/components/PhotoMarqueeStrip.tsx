import React, { useMemo } from 'react';
import { ArrowRight, Camera, Maximize2 } from 'lucide-react';
import { PhotoPoemItem } from '../data/photos';
import { getKnowledgeTopicMeta, getPhotoFact } from '../data/photoFacts';

interface PhotoMarqueeStripProps {
  photos: PhotoPoemItem[];
  lang: 'en' | 'fr';
  proGrading: boolean;
  onOpenPhoto: (photoId: string) => void;
  onOpenGallery?: () => void;
  eyebrowEn?: string;
  eyebrowFr?: string;
  titleEn?: string;
  titleFr?: string;
  offset?: number;
}

export const PhotoMarqueeStrip: React.FC<PhotoMarqueeStripProps> = ({
  photos,
  lang,
  proGrading,
  onOpenPhoto,
  onOpenGallery,
  eyebrowEn = '100% Original Field Photography · Click Any Frame',
  eyebrowFr = 'Photographies 100 % originales · Cliquez sur une image',
  titleEn = 'Dispatches in Motion',
  titleFr = 'Mes photographies en mouvement',
  offset = 0
}) => {
  const isFr = lang === 'fr';

  // Pick a curated, balanced 18-photo reel spaced evenly across the 99-photo archive
  const reelPhotos = useMemo(() => {
    if (photos.length === 0) return [];
    const count = Math.min(18, photos.length);
    const step = Math.max(1, Math.floor(photos.length / count));
    const picked: PhotoPoemItem[] = [];
    for (let i = 0; i < count; i++) {
      const idx = (offset + i * step) % photos.length;
      picked.push(photos[idx]);
    }
    return picked;
  }, [photos, offset]);

  if (reelPhotos.length === 0) return null;

  const doubled = [...reelPhotos, ...reelPhotos];

  return (
    <section
      className="py-10 sm:py-12 bg-[var(--bg-surface)] border-y border-[var(--border-subtle)] overflow-hidden"
      aria-label={isFr ? titleFr : titleEn}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="text-xs font-mono uppercase tracking-widest text-[var(--accent)] inline-flex items-center gap-2 mb-1.5">
            <Camera size={13} />
            {isFr ? eyebrowFr : eyebrowEn}
          </p>
          <h2 className="editorial-headline text-2xl sm:text-3xl font-bold text-[var(--text-strong)]">
            {isFr ? titleFr : titleEn}
          </h2>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <span className="hidden md:inline font-mono text-[var(--text-muted)]">
            {isFr
              ? 'Survolez pour mettre en pause · Cliquez pour ouvrir'
              : 'Hover to pause · Click any frame to open'}
          </span>
          {onOpenGallery && (
            <button
              type="button"
              onClick={onOpenGallery}
              className="inline-flex items-center gap-1.5 font-mono text-[var(--accent)] hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
            >
              <span>
                {isFr
                  ? `Voir les ${photos.length} photos`
                  : `View all ${photos.length} photos`}
              </span>
              <ArrowRight size={13} />
            </button>
          )}
        </div>
      </div>

      {/* Infinite Smooth Scrolling Track */}
      <div className="photo-marquee-wrapper relative overflow-hidden">
        {/* Subtle edge fades matched to surface background */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 z-10"
          style={{
            background:
              'linear-gradient(to right, var(--bg-surface), transparent)'
          }}
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 z-10"
          style={{
            background:
              'linear-gradient(to left, var(--bg-surface), transparent)'
          }}
        />

        <div className="photo-marquee-track gap-4 px-2">
          {doubled.map((photo, idx) => {
            const fact = getPhotoFact(photo.id);
            const topicMeta = getKnowledgeTopicMeta(fact.topicId);
            return (
              <button
                key={`${photo.id}-${idx}`}
                type="button"
                onClick={() => onOpenPhoto(photo.id)}
                aria-label={isFr ? photo.titleFr : photo.titleEn}
                className="group relative w-[240px] sm:w-[275px] md:w-[305px] shrink-0 text-left bg-[var(--bg-canvas)] border border-[var(--border-subtle)] hover:border-[var(--accent)] transition-colors overflow-hidden cursor-pointer focus:outline-none focus:border-[var(--accent)]"
              >
                <div className="relative aspect-[4/3] bg-[#0A0B0A] overflow-hidden">
                  <img
                    src={photo.image}
                    alt={isFr ? photo.titleFr : photo.titleEn}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    style={{
                      filter: proGrading ? photo.proFilter : 'none',
                      objectPosition: photo.objectPosition || '50% 50%'
                    }}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/75 to-transparent pointer-events-none" />
                  <span className="absolute top-2.5 right-2.5 p-1.5 bg-black/65 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 size={12} />
                  </span>
                  <span className="absolute bottom-2 left-2.5 right-2.5 text-[11px] font-mono text-white/90 truncate">
                    {isFr ? photo.locationFr : photo.locationEn}
                  </span>
                </div>
                <div className="px-3.5 py-2.5 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[var(--text-strong)] group-hover:text-[var(--accent)] transition-colors truncate">
                      {isFr ? photo.titleFr : photo.titleEn}
                    </span>
                    <span className="text-[10px] font-mono text-[var(--accent)] shrink-0">
                      {isFr ? topicMeta.labelFr : topicMeta.labelEn}
                    </span>
                  </div>
                  <p className="text-[11px] text-[var(--text-muted)] truncate">
                    {isFr ? fact.headlineFr : fact.headlineEn}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
