import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Download,
  Feather,
  Maximize2,
  Plus,
  RotateCw,
  SlidersHorizontal
} from 'lucide-react';
import { SOCIAL_LINKS } from './DocumentariesPage';
import {
  PHOTO_REGIONS,
  PhotoPoemItem,
  PhotoRegionId
} from '../data/photos';
import {
  getKnowledgeTopicMeta,
  getPhotoFact,
  KNOWLEDGE_TOPICS,
  KnowledgeTopicId
} from '../data/photoFacts';
import { downloadPhotoAsWatermarkedJpg } from '../utils/downloadWatermarkedJpg';

interface FieldDispatchesSectionProps {
  lang: 'en' | 'fr';
  photos: PhotoPoemItem[];
  onAddPhotos: (added: PhotoPoemItem[]) => void;
  proGrading: boolean;
  onToggleProGrading: () => void;
  onOpenPhoto: (id: string) => void;
}

export const FieldDispatchesSection: React.FC<FieldDispatchesSectionProps> = ({
  lang,
  photos,
  onAddPhotos,
  proGrading,
  onToggleProGrading,
  onOpenPhoto
}) => {
  const isFr = lang === 'fr';
  const [selectedRegion, setSelectedRegion] = useState<PhotoRegionId>('all');
  const [selectedTopic, setSelectedTopic] = useState<'all' | KnowledgeTopicId>('all');
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [downloadedId, setDownloadedId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const visiblePhotos = useMemo(() => {
    return photos.filter((p) => {
      const regionMatch = selectedRegion === 'all' || p.region === selectedRegion;
      const fact = getPhotoFact(p.id);
      const topicMatch = selectedTopic === 'all' || fact.topicId === selectedTopic;
      return regionMatch && topicMatch;
    });
  }, [photos, selectedRegion, selectedTopic]);

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCardDownloadJpg = async (item: PhotoPoemItem) => {
    if (downloadingId === item.id) return;
    setDownloadingId(item.id);
    try {
      await downloadPhotoAsWatermarkedJpg(item, lang, proGrading);
      setDownloadedId(item.id);
      window.setTimeout(() => {
        setDownloadedId((curr) => (curr === item.id ? null : curr));
      }, 2000);
    } finally {
      setDownloadingId((curr) => (curr === item.id ? null : curr));
    }
  };

  const handleAddUserPhotos = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const allowedMimeTypes = new Set([
      'image/jpeg',
      'image/png',
      'image/webp',
      'image/avif',
      'image/gif'
    ]);
    const safeFiles = Array.from<File>(files).filter(
      (file) => allowedMimeTypes.has(file.type) && file.size <= 20 * 1024 * 1024
    );
    if (safeFiles.length === 0) return;

    const added: PhotoPoemItem[] = safeFiles.map((file, idx) => {
      const objectUrl = URL.createObjectURL(file);
      const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ');
      return {
        id: `user-photo-${Date.now()}-${idx}`,
        image: objectUrl,
        orientation: 'landscape',
        region: 'europe',
        locationFr: 'Archive Personnelle · EthixAIM',
        locationEn: 'Personal Archive · EthixAIM',
        titleFr: cleanName || 'Instantané de terrain',
        titleEn: cleanName || 'Field Snapshot',
        descriptionFr:
          'Photographie ajoutée directement à votre galerie avec étalonnage éditorial automatique.',
        descriptionEn:
          'Photograph added directly to your gallery with automatic editorial grading.',
        poemTitleFr: 'Fragment de route',
        poemTitleEn: 'Fragment of the Road',
        poemFr: [
          'Un instant retenu au creux de la lumière,',
          'Un lieu qui passe et pourtant reste en nous.',
          'Dans le silence simple d’une image sincère,',
          'Le voyage continue bien au-delà de tout.'
        ],
        poemEn: [
          'A single moment held inside the light,',
          'A place that passes yet stays alive within.',
          'In the quiet honesty of one clear frame,',
          'The journey continues wherever eyes begin.'
        ],
        meta: 'Original · @ethixaim',
        proFilter: 'contrast(1.15) saturate(1.15) brightness(0.99)',
        proTint: 'rgba(245, 183, 0, 0.04)',
        objectPosition: '50% 50%'
      };
    });

    onAddPhotos(added);
    setSelectedRegion('all');
    e.target.value = '';
  };

  return (
    <section
      id="fieldwork"
      className="py-16 sm:py-20 px-6 bg-[var(--bg-surface)] text-[var(--text-primary)]"
      aria-labelledby="fieldwork-heading"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Masthead */}
        <div className="grid lg:grid-cols-12 gap-8 items-end pb-10 border-b border-[var(--border-subtle)] mb-8">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-1 bg-[var(--accent)] inline-block" aria-hidden="true" />
              <p className="text-xs font-mono uppercase tracking-widest text-[var(--accent)]">
                {isFr
                  ? `Photographies originales d’EthixAIM · ${photos.length} clichés, faits réels & poèmes`
                  : `Original Field Photography by EthixAIM · ${photos.length} Prints, True Facts & Poems`}
              </p>
            </div>
            <h2
              id="fieldwork-heading"
              className="editorial-headline text-3xl sm:text-5xl font-bold tracking-tight text-[var(--text-strong)]"
            >
              {isFr
                ? 'Photographies, faits vrais & téléchargement JPG'
                : 'Photographs, True Facts & JPG Downloads'}
            </h2>
          </div>

          <div className="lg:col-span-4 flex flex-col lg:items-end gap-3">
            <p className="text-sm text-[var(--text-muted)] leading-relaxed lg:text-right">
              {isFr
                ? `Chaque photographie (${photos.length}) porte un vrai fait vérifié, un poème au dos, et peut être téléchargée librement en JPG avec la signature EthixAIM en bas.`
                : `Each of the ${photos.length} original photographs carries a verified fact, a poem on the back, and can be downloaded as a JPG signed EthixAIM at the bottom.`}
            </p>
          </div>
        </div>

        {/* Region Filter Tabs + Pro Grading Toggle + Add Photo Button */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10">
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="tablist"
            aria-label={isFr ? 'Filtrer les photographies par région' : 'Filter photographs by region'}
          >
            {PHOTO_REGIONS.map((reg) => {
              const count =
                reg.id === 'all'
                  ? photos.length
                  : photos.filter((p) => p.region === reg.id).length;
              const active = selectedRegion === reg.id;
              return (
                <button
                  key={reg.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedRegion(reg.id)}
                  className={`px-3 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                    active
                      ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] font-semibold'
                      : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--accent)]'
                  }`}
                >
                  {isFr ? reg.labelFr : reg.labelEn} ({count})
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleProGrading}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-mono border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                proGrading
                  ? 'bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)] font-semibold'
                  : 'bg-[var(--bg-canvas)] border-[var(--border-strong)] text-[var(--text-secondary)] hover:border-[var(--accent)]'
              }`}
            >
              <SlidersHorizontal size={13} />
              {proGrading
                ? isFr
                  ? 'Étalonnage Pro : Actif'
                  : 'Pro Darkroom: On'
                : isFr
                  ? 'Affichage : Original'
                  : 'View: Raw Original'}
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
              multiple
              onChange={handleAddUserPhotos}
              className="hidden"
              aria-label={isFr ? 'Ajouter d’autres photographies' : 'Add more photographs'}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono border border-[var(--border-strong)] text-[var(--text-strong)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Plus size={14} />
              {isFr ? 'Ajouter une photo' : 'Add Photo'}
            </button>
          </div>
        </div>

        {/* Generalist Knowledge Domain Filter Strip */}
        <div
          className="flex flex-wrap items-center gap-1.5 pb-6 mb-10 border-b border-[var(--border-subtle)]"
          role="tablist"
          aria-label={
            isFr
              ? 'Filtrer les photographies par domaine de connaissance'
              : 'Filter photographs by knowledge domain'
          }
        >
          <span className="text-xs font-mono text-[var(--text-muted)] mr-2">
            {isFr ? 'Savoir dans la photo :' : 'Knowledge Topic:'}
          </span>
          <button
            type="button"
            role="tab"
            aria-selected={selectedTopic === 'all'}
            onClick={() => setSelectedTopic('all')}
            className={`px-3 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
              selectedTopic === 'all'
                ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] font-semibold'
                : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--accent)]'
            }`}
          >
            {isFr ? 'Tous les domaines' : 'All Domains'} ({photos.length})
          </button>
          {KNOWLEDGE_TOPICS.map((topic) => {
            const count = photos.filter(
              (p) => getPhotoFact(p.id).topicId === topic.id
            ).length;
            const active = selectedTopic === topic.id;
            return (
              <button
                key={topic.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedTopic(topic.id)}
                className={`px-3 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                  active
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] font-semibold'
                    : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--accent)]'
                }`}
              >
                {isFr ? topic.labelFr : topic.labelEn} ({count})
              </button>
            );
          })}
        </div>

        {/* Media-First Editorial Masonry Grid (Natural Portrait + Landscape Aspect Ratios) */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-7 space-y-7 mb-16">
          {visiblePhotos.map((item) => {
            const isFlipped = Boolean(flippedIds[item.id]);
            const poemLines = isFr ? item.poemFr : item.poemEn;
            const aspectClass =
              item.orientation === 'portrait' ? 'aspect-[4/5]' : 'aspect-[4/3]';
            const title = isFr ? item.titleFr : item.titleEn;
            const fact = getPhotoFact(item.id);
            const topicMeta = getKnowledgeTopicMeta(fact.topicId);

            return (
              <figure
                key={item.id}
                className="break-inside-avoid bg-[var(--bg-canvas)] border border-[var(--border-subtle)] flex flex-col"
              >
                {/* Interactive Frame: Front Pro-Graded Print (Click Opens Dedicated Image Page) OR Back-of-Print Poem */}
                <div
                  className={`relative w-full ${aspectClass} overflow-hidden border-b border-[var(--border-subtle)] bg-[#0A0B0A]`}
                >
                  {!isFlipped ? (
                    <button
                      type="button"
                      onClick={() => onOpenPhoto(item.id)}
                      aria-label={
                        isFr
                          ? `Ouvrir la page de la photo : ${title}`
                          : `Open photo page: ${title}`
                      }
                      className="block w-full h-full relative group cursor-pointer text-left focus:outline-none"
                    >
                      <img
                        src={item.image}
                        alt={title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        style={{
                          filter: proGrading ? item.proFilter : 'none',
                          objectPosition: item.objectPosition || '50% 50%'
                        }}
                        className="w-full h-full object-cover transition-[filter,transform] duration-500 group-hover:scale-[1.03]"
                      />
                      {/* Subtle Editorial Film Glaze + Optical Vignette when Pro Mode is On */}
                      {proGrading && (
                        <>
                          {item.proTint && (
                            <div
                              className="absolute inset-0 pointer-events-none mix-blend-soft-light"
                              style={{ backgroundColor: item.proTint }}
                            />
                          )}
                          <div
                            className="absolute inset-0 pointer-events-none"
                            style={{
                              background:
                                'radial-gradient(ellipse at center, transparent 58%, rgba(0, 0, 0, 0.34) 100%)'
                            }}
                          />
                        </>
                      )}

                      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/80 via-black/35 to-transparent pointer-events-none" />
                      <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2">
                        <span className="text-[11px] font-mono text-white/90 truncate">
                          {item.meta}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-black/70 text-white text-[11px] font-mono group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-contrast)] transition-colors shrink-0">
                          <Maximize2 size={12} />
                          <span>{isFr ? 'Ouvrir' : 'Open'}</span>
                        </span>
                      </div>
                    </button>
                  ) : (
                    /* Back of the Print: Handwritten-Style Poem */
                    <div className="w-full h-full p-6 sm:p-7 bg-[var(--bg-elevated)] flex flex-col justify-between">
                      <div className="flex items-center justify-between text-[11px] font-mono text-[var(--accent)] pb-3 border-b border-[var(--border-subtle)]">
                        <span className="inline-flex items-center gap-1.5">
                          <Feather size={12} />
                          {isFr ? 'Au dos de la photo · Poésie' : 'Back of Print · Poem'}
                        </span>
                        <span className="text-[var(--text-muted)]">EthixAIM</span>
                      </div>

                      <div className="my-auto py-3">
                        <p className="editorial-headline text-lg sm:text-xl font-bold text-[var(--text-strong)] mb-3">
                          « {isFr ? item.poemTitleFr : item.poemTitleEn} »
                        </p>
                        <div className="space-y-1.5 editorial-headline italic text-sm sm:text-base text-[var(--text-primary)] leading-relaxed">
                          {poemLines.map((line, idx) => (
                            <p key={idx}>{line}</p>
                          ))}
                        </div>
                      </div>

                      <p className="text-[11px] font-mono text-[var(--text-muted)] pt-3 border-t border-[var(--border-subtle)]">
                        {isFr ? item.locationFr : item.locationEn}
                      </p>
                    </div>
                  )}
                </div>

                {/* Caption + Verified Real-World Fact + Flip Action + Open Image Page */}
                <div className="p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono mb-1.5">
                      <span className="text-[var(--accent)]">
                        {isFr ? item.locationFr : item.locationEn}
                      </span>
                      <span className="text-[var(--text-muted)]" aria-hidden="true">·</span>
                      <span className="text-[var(--text-muted)]">
                        {isFr ? topicMeta.labelFr : topicMeta.labelEn}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenPhoto(item.id)}
                      className="text-left group cursor-pointer"
                    >
                      <h3 className="editorial-headline text-xl font-bold text-[var(--text-strong)] group-hover:text-[var(--accent)] transition-colors leading-snug mb-2">
                        {title}
                      </h3>
                    </button>
                    <figcaption className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
                      {isFr ? item.descriptionFr : item.descriptionEn}
                    </figcaption>

                    {/* Verified Real-World Knowledge Fact Revealed Through the Photo */}
                    <div className="pt-3.5 pb-4 border-t border-[var(--border-subtle)] space-y-1.5">
                      <p className="text-[11px] font-mono text-[var(--accent)] inline-flex items-center gap-1.5">
                        <BookOpen size={12} />
                        <span>
                          {isFr ? 'Fait réel · ' : 'True Fact · '}
                          {isFr ? topicMeta.labelFr : topicMeta.labelEn}
                        </span>
                      </p>
                      <p className="text-xs font-semibold text-[var(--text-strong)] leading-snug">
                        {isFr ? fact.headlineFr : fact.headlineEn}
                      </p>
                      <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                        {isFr ? fact.factFr : fact.factEn}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3.5 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFlip(item.id);
                      }}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                        isFlipped
                          ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)]'
                          : 'border-[var(--border-strong)] text-[var(--text-strong)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
                      }`}
                    >
                      <RotateCw size={12} />
                      {isFlipped
                        ? isFr
                          ? 'Photo'
                          : 'Photo'
                        : isFr
                          ? 'Poème'
                          : 'Poem'}
                    </button>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCardDownloadJpg(item);
                        }}
                        disabled={downloadingId === item.id}
                        title={
                          isFr
                            ? 'Télécharger en JPG avec EthixAIM en bas'
                            : 'Download JPG signed EthixAIM at the bottom'
                        }
                        className="inline-flex items-center gap-1 text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors cursor-pointer whitespace-nowrap disabled:opacity-50"
                      >
                        {downloadedId === item.id ? (
                          <Check size={12} className="text-[var(--accent)]" />
                        ) : (
                          <Download size={12} />
                        )}
                        <span>
                          {downloadingId === item.id
                            ? '...'
                            : downloadedId === item.id
                              ? isFr
                                ? 'OK'
                                : 'Saved'
                              : 'JPG'}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenPhoto(item.id)}
                        className="text-xs font-mono text-[var(--accent)] hover:underline underline-offset-4 transition-colors inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                      >
                        {isFr ? 'Ouvrir' : 'Open'}
                        <ArrowUpRight size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              </figure>
            );
          })}
        </div>

        {/* Clean Single-Row Social Documentary Links */}
        <div className="pt-10 border-t border-[var(--border-subtle)] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <p className="text-sm text-[var(--text-secondary)] max-w-xl">
            {isFr
              ? 'Pour voir mes documentaires et vidéos d’aventure, retrouvez EthixAIM sur YouTube, Instagram et TikTok.'
              : 'To watch my documentaries and adventure videos, follow EthixAIM on YouTube, Instagram, and TikTok.'}
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
            <a
              href={SOCIAL_LINKS.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--text-strong)] hover:text-[var(--accent)] transition-colors"
            >
              YouTube <ArrowUpRight size={13} />
            </a>
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--text-strong)] hover:text-[var(--accent)] transition-colors"
            >
              Instagram (@ethixaim) <ArrowUpRight size={13} />
            </a>
            <a
              href={SOCIAL_LINKS.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--text-strong)] hover:text-[var(--accent)] transition-colors"
            >
              TikTok (@ethixaim) <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
