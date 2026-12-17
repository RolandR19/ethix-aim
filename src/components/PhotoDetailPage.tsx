import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Camera,
  Check,
  ChevronLeft,
  Download,
  Feather,
  Languages,
  MapPin,
  Maximize2,
  Minimize2,
  SlidersHorizontal,
  X
} from 'lucide-react';
import { PHOTO_REGIONS, PhotoPoemItem } from '../data/photos';
import { getKnowledgeTopicMeta, getPhotoFact } from '../data/photoFacts';
import { downloadPhotoAsWatermarkedJpg } from '../utils/downloadWatermarkedJpg';

interface PhotoDetailPageProps {
  photo: PhotoPoemItem;
  photos: PhotoPoemItem[];
  lang: 'en' | 'fr';
  setLang: (lang: 'en' | 'fr') => void;
  proGrading: boolean;
  onToggleProGrading: () => void;
  onSelectPhoto: (id: string) => void;
  onBack: () => void;
}

export const PhotoDetailPage: React.FC<PhotoDetailPageProps> = ({
  photo,
  photos,
  lang,
  setLang,
  proGrading,
  onToggleProGrading,
  onSelectPhoto,
  onBack
}) => {
  const isFr = lang === 'fr';
  const [pureImageMode, setPureImageMode] = useState(false);
  const [downloadState, setDownloadState] = useState<'idle' | 'working' | 'done'>('idle');

  const handleDownloadJpg = async () => {
    if (downloadState === 'working') return;
    setDownloadState('working');
    try {
      await downloadPhotoAsWatermarkedJpg(photo, lang, proGrading);
      setDownloadState('done');
      window.setTimeout(() => setDownloadState('idle'), 2200);
    } catch {
      setDownloadState('idle');
    }
  };

  const currentIndex = photos.findIndex((p) => p.id === photo.id);
  const prevPhoto =
    photos.length > 1
      ? photos[(currentIndex - 1 + photos.length) % photos.length]
      : null;
  const nextPhoto =
    photos.length > 1 ? photos[(currentIndex + 1) % photos.length] : null;

  const regionMeta = PHOTO_REGIONS.find((r) => r.id === photo.region);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setPureImageMode(false);
  }, [photo.id]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (pureImageMode) {
          setPureImageMode(false);
        } else {
          onBack();
        }
      } else if (e.key === 'ArrowRight' && nextPhoto) {
        onSelectPhoto(nextPhoto.id);
      } else if (e.key === 'ArrowLeft' && prevPhoto) {
        onSelectPhoto(prevPhoto.id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pureImageMode, prevPhoto, nextPhoto, onSelectPhoto, onBack]);

  useEffect(() => {
    const prevTitle = document.title;
    const titleText = isFr ? photo.titleFr : photo.titleEn;
    document.title = `${titleText} | EthixAIM Photography`;
    return () => {
      document.title = prevTitle;
    };
  }, [photo, isFr]);

  const title = isFr ? photo.titleFr : photo.titleEn;
  const location = isFr ? photo.locationFr : photo.locationEn;
  const description = isFr ? photo.descriptionFr : photo.descriptionEn;
  const poemTitle = isFr ? photo.poemTitleFr : photo.poemTitleEn;
  const poemLines = isFr ? photo.poemFr : photo.poemEn;
  const fact = getPhotoFact(photo.id);
  const topicMeta = getKnowledgeTopicMeta(fact.topicId);

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Sticky Top Photo Navigation Bar */}
      <header
        className="sticky top-0 z-40 backdrop-blur-md border-b border-[var(--border-subtle)]"
        style={{ backgroundColor: 'var(--bg-header)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-strong)] hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ChevronLeft size={16} />
            {isFr ? 'Retour à la galerie' : 'Back to Gallery'}
          </button>

          <span className="hidden md:inline-flex items-center gap-2 text-xs font-mono text-[var(--text-muted)] tabular-nums truncate">
            <Camera size={13} className="text-[var(--accent)] shrink-0" />
            <span>
              {String(currentIndex + 1).padStart(2, '0')} /{' '}
              {String(photos.length).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{location}</span>
          </span>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleProGrading}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                proGrading
                  ? 'bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)] font-semibold'
                  : 'border-[var(--border-strong)] text-[var(--text-secondary)] hover:border-[var(--accent)]'
              }`}
            >
              <SlidersHorizontal size={12} />
              <span className="hidden sm:inline">
                {proGrading
                  ? isFr
                    ? 'Étalonnage Pro'
                    : 'Pro Grade'
                  : isFr
                    ? 'Original'
                    : 'Raw Original'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleDownloadJpg}
              disabled={downloadState === 'working'}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
              title={
                isFr
                  ? 'Télécharger cette image en JPG avec la signature EthixAIM en bas'
                  : 'Download this photograph as a JPG signed EthixAIM at the bottom'
              }
            >
              {downloadState === 'done' ? <Check size={12} /> : <Download size={12} />}
              <span>
                {downloadState === 'working'
                  ? isFr
                    ? 'JPG...'
                    : 'JPG...'
                  : downloadState === 'done'
                    ? isFr
                      ? 'Téléchargé'
                      : 'Saved JPG'
                    : isFr
                      ? 'Télécharger JPG'
                      : 'Download JPG'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setPureImageMode(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border border-[var(--border-strong)] text-[var(--text-strong)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              title={isFr ? 'Afficher l’image seule en plein écran' : 'View pure fullscreen image'}
            >
              <Maximize2 size={12} />
              <span className="hidden sm:inline">
                {isFr ? 'Plein écran' : 'Fullscreen'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setLang(isFr ? 'en' : 'fr')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono uppercase border border-[var(--border-strong)] text-[var(--text-strong)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Languages size={13} />
              {isFr ? 'EN' : 'FR'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Dedicated Photo Page */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {/* Hero Uncropped Print Stage — Clicking Image Opens Pure Fullscreen Image */}
        <div className="relative bg-[#080908] border border-[var(--border-strong)] overflow-hidden mb-10">
          <button
            type="button"
            onClick={() => setPureImageMode(true)}
            aria-label={
              isFr
                ? `Ouvrir l’image « ${title} » en plein écran`
                : `Open image "${title}" in pure fullscreen`
            }
            className="w-full flex items-center justify-center min-h-[340px] sm:min-h-[520px] max-h-[78vh] relative group cursor-zoom-in focus:outline-none"
          >
            <img
              src={photo.image}
              alt={title}
              referrerPolicy="no-referrer"
              style={{
                filter: proGrading ? photo.proFilter : 'none'
              }}
              className="w-full h-full max-h-[78vh] object-contain transition-[filter] duration-300"
            />
            {proGrading && (
              <>
                {photo.proTint && (
                  <div
                    className="absolute inset-0 pointer-events-none mix-blend-soft-light"
                    style={{ backgroundColor: photo.proTint }}
                  />
                )}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, transparent 62%, rgba(0, 0, 0, 0.34) 100%)'
                  }}
                />
              </>
            )}

            <span className="absolute bottom-4 right-4 px-3 py-1.5 bg-black/75 text-white text-xs font-mono inline-flex items-center gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity">
              <Maximize2 size={12} />
              {isFr ? 'Cliquer pour plein écran pur' : 'Click for pure fullscreen'}
            </span>
          </button>

          {prevPhoto && (
            <button
              type="button"
              onClick={() => onSelectPhoto(prevPhoto.id)}
              aria-label={isFr ? 'Photographie précédente' : 'Previous photograph'}
              className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 p-3 bg-black/70 text-white hover:bg-black border border-white/15 transition-colors cursor-pointer"
            >
              <ArrowLeft size={18} />
            </button>
          )}
          {nextPhoto && (
            <button
              type="button"
              onClick={() => onSelectPhoto(nextPhoto.id)}
              aria-label={isFr ? 'Photographie suivante' : 'Next photograph'}
              className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 p-3 bg-black/70 text-white hover:bg-black border border-white/15 transition-colors cursor-pointer"
            >
              <ArrowRight size={18} />
            </button>
          )}
        </div>

        {/* Editorial Details + Back-of-Print Poem Split */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start pb-14 border-b border-[var(--border-subtle)]">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[var(--accent)]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={13} />
                {location}
              </span>
              {regionMeta && (
                <>
                  <span className="text-[var(--text-muted)]" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[var(--text-muted)]">
                    {isFr ? regionMeta.labelFr : regionMeta.labelEn}
                  </span>
                </>
              )}
              <span className="text-[var(--text-muted)]" aria-hidden="true">
                ·
              </span>
              <span className="text-[var(--text-muted)] tabular-nums">
                #{String(currentIndex + 1).padStart(2, '0')} / {photos.length}
              </span>
            </div>

            <h1 className="editorial-headline text-3xl sm:text-5xl font-bold text-[var(--text-strong)] leading-tight">
              {title}
            </h1>

            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              {description}
            </p>

            {/* True Fact · Knowledge Explained Through This Photograph */}
            <div className="p-6 bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <span className="inline-flex items-center gap-1.5 text-[var(--accent)] font-semibold">
                  <BookOpen size={14} />
                  {isFr
                    ? 'Fait réel · Savoir révélé par cette photo'
                    : 'True Fact · Knowledge Through This Frame'}
                </span>
                <span className="text-[var(--text-muted)]">
                  {isFr ? topicMeta.labelFr : topicMeta.labelEn}
                </span>
              </div>
              <h2 className="editorial-headline text-xl sm:text-2xl font-bold text-[var(--text-strong)] leading-snug">
                {isFr ? fact.headlineFr : fact.headlineEn}
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {isFr ? fact.factFr : fact.factEn}
              </p>
            </div>

            <div className="pt-5 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs font-mono text-[var(--text-muted)]">
                <span>@ethixaim · {photo.meta}</span>
              </div>
              <button
                type="button"
                onClick={handleDownloadJpg}
                disabled={downloadState === 'working'}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold text-xs hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
              >
                {downloadState === 'done' ? <Check size={14} /> : <Download size={14} />}
                <span>
                  {downloadState === 'working'
                    ? isFr
                      ? 'Préparation du JPG...'
                      : 'Preparing JPG...'
                    : downloadState === 'done'
                      ? isFr
                        ? 'JPG téléchargé (EthixAIM)'
                        : 'JPG Downloaded (EthixAIM)'
                      : isFr
                        ? 'Télécharger en JPG (signé EthixAIM)'
                        : 'Download JPG (signed EthixAIM)'}
                </span>
              </button>
            </div>
          </div>

          {/* Dedicated Back-of-Print Poem Card (AI-Generated Source) */}
          <aside className="lg:col-span-5 p-7 sm:p-8 bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
            <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-[var(--border-subtle)] text-xs font-mono text-[var(--accent)]">
              <span className="inline-flex items-center gap-1.5 uppercase tracking-widest">
                <Feather size={13} />
                {isFr ? 'Poésie au dos · Générée par IA' : 'Poem Behind the Print · AI'}
              </span>
              <span className="text-[var(--text-muted)]">
                {isFr ? 'Source : IA' : 'Source: AI'}
              </span>
            </div>

            <h2 className="editorial-headline text-xl sm:text-2xl font-bold text-[var(--text-strong)] mb-4">
              « {poemTitle} »
            </h2>

            <div className="space-y-2 editorial-headline italic text-base sm:text-lg text-[var(--text-primary)] leading-relaxed">
              {poemLines.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] space-y-2">
              <p className="text-xs font-mono text-[var(--text-muted)]">
                {location} · {isFr ? 'Source du poème : IA' : 'Poem Source: AI-Generated'}
              </p>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                {isFr
                  ? 'Ce poème est généré par l’IA et n’est pas écrit par moi. J’aime écrire des poèmes de temps en temps chez moi, mais je ne souhaite pas encore les partager — cela peut attendre. Je publierai bientôt mes propres poésies.'
                  : 'This poem is AI-generated and not written by me. I enjoy writing poems at home from time to time, though I am not ready to share them yet—that can wait. I will publish my own personal poetry soon.'}
              </p>
            </div>
          </aside>
        </div>

        {/* Previous / Next Photo Navigation Cards */}
        <nav
          aria-label={isFr ? 'Navigation entre photographies' : 'Photo navigation'}
          className="pt-10 grid sm:grid-cols-2 gap-6"
        >
          {prevPhoto ? (
            <button
              type="button"
              onClick={() => onSelectPhoto(prevPhoto.id)}
              className="group p-4 bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent)] transition-colors flex items-center gap-4 text-left cursor-pointer"
            >
              <img
                src={prevPhoto.image}
                alt={isFr ? prevPhoto.titleFr : prevPhoto.titleEn}
                referrerPolicy="no-referrer"
                style={{
                  filter: proGrading ? prevPhoto.proFilter : 'none'
                }}
                className="w-20 h-20 object-cover shrink-0 bg-[#080908] border border-[var(--border-subtle)]"
              />
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[var(--text-muted)] mb-1">
                  <ArrowLeft size={12} />
                  {isFr ? 'Photo précédente' : 'Previous Photo'}
                </span>
                <p className="editorial-headline font-bold text-base text-[var(--text-strong)] group-hover:text-[var(--accent)] transition-colors truncate">
                  {isFr ? prevPhoto.titleFr : prevPhoto.titleEn}
                </p>
                <p className="text-xs text-[var(--text-muted)] truncate">
                  {isFr ? prevPhoto.locationFr : prevPhoto.locationEn}
                </p>
              </div>
            </button>
          ) : (
            <div />
          )}

          {nextPhoto && (
            <button
              type="button"
              onClick={() => onSelectPhoto(nextPhoto.id)}
              className="group p-4 bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent)] transition-colors flex items-center justify-end gap-4 text-right cursor-pointer"
            >
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[var(--text-muted)] mb-1">
                  {isFr ? 'Photo suivante' : 'Next Photo'}
                  <ArrowRight size={12} />
                </span>
                <p className="editorial-headline font-bold text-base text-[var(--text-strong)] group-hover:text-[var(--accent)] transition-colors truncate">
                  {isFr ? nextPhoto.titleFr : nextPhoto.titleEn}
                </p>
                <p className="text-xs text-[var(--text-muted)] truncate">
                  {isFr ? nextPhoto.locationFr : nextPhoto.locationEn}
                </p>
              </div>
              <img
                src={nextPhoto.image}
                alt={isFr ? nextPhoto.titleFr : nextPhoto.titleEn}
                referrerPolicy="no-referrer"
                style={{
                  filter: proGrading ? nextPhoto.proFilter : 'none'
                }}
                className="w-20 h-20 object-cover shrink-0 bg-[#080908] border border-[var(--border-subtle)]"
              />
            </button>
          )}
        </nav>
      </main>

      {/* Pure Edge-to-Edge Fullscreen Image Overlay */}
      {pureImageMode && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className="fixed inset-0 z-50 bg-black flex items-center justify-center p-3 sm:p-6"
          onClick={() => setPureImageMode(false)}
        >
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-3 z-10 pointer-events-none">
            <span className="px-3 py-1.5 bg-black/75 border border-white/15 text-xs font-mono text-white/90 pointer-events-auto">
              {String(currentIndex + 1).padStart(2, '0')} /{' '}
              {String(photos.length).padStart(2, '0')} · {title}
            </span>
            <div className="flex items-center gap-2 pointer-events-auto">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDownloadJpg();
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#f5b700] text-[#0b0d0c] font-semibold text-xs font-mono hover:bg-[#ffc928] transition-colors cursor-pointer"
              >
                {downloadState === 'done' ? <Check size={12} /> : <Download size={12} />}
                <span>{isFr ? 'JPG · EthixAIM' : 'JPG · EthixAIM'}</span>
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleProGrading();
                }}
                className="px-3 py-1.5 bg-black/75 border border-white/20 text-white text-xs font-mono hover:border-[var(--accent)] transition-colors cursor-pointer"
              >
                {proGrading
                  ? isFr
                    ? 'Pro'
                    : 'Pro'
                  : isFr
                    ? 'Original'
                    : 'Raw'}
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setPureImageMode(false);
                }}
                aria-label={isFr ? 'Quitter le plein écran' : 'Exit fullscreen'}
                className="p-2 bg-black/75 border border-white/20 text-white hover:border-[var(--accent)] transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          <img
            src={photo.image}
            alt={title}
            referrerPolicy="no-referrer"
            onClick={(e) => {
              e.stopPropagation();
              setPureImageMode(false);
            }}
            style={{
              filter: proGrading ? photo.proFilter : 'none'
            }}
            className="max-w-full max-h-[94vh] object-contain cursor-zoom-out"
          />

          {prevPhoto && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectPhoto(prevPhoto.id);
              }}
              aria-label={isFr ? 'Photographie précédente' : 'Previous photograph'}
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 p-3 bg-black/75 border border-white/15 text-white hover:bg-black cursor-pointer"
            >
              <ArrowLeft size={20} />
            </button>
          )}
          {nextPhoto && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectPhoto(nextPhoto.id);
              }}
              aria-label={isFr ? 'Photographie suivante' : 'Next photograph'}
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-3 bg-black/75 border border-white/15 text-white hover:bg-black cursor-pointer"
            >
              <ArrowRight size={20} />
            </button>
          )}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setPureImageMode(false);
            }}
            className="absolute bottom-4 right-4 px-3 py-1.5 bg-black/75 border border-white/15 text-white text-xs font-mono inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Minimize2 size={12} />
            {isFr ? 'Fermer le plein écran' : 'Exit fullscreen'}
          </button>
        </div>
      )}
    </div>
  );
};
