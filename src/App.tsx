import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  BookMarked,
  BookOpen,
  Camera,
  ChevronDown,
  ChevronLeft,
  Coffee,
  Compass,
  Feather,
  Film,
  Home,
  Languages,
  Mail,
  Map as MapIcon,
  MapPin,
  Maximize2,
  Menu
} from 'lucide-react';
import { ALL_ARTICLES, Article, getArticleBySlug } from './data/articles';
import { EXPEDITION_STOPS } from './data/expeditions';
import { ETHIXAIM_PHOTOS, PhotoPoemItem } from './data/photos';
import {
  AccessibilityBar,
  AccessibilitySettings,
  SITE_THEMES
} from './components/AccessibilityBar';
import { WorldExpeditionMap } from './components/WorldExpeditionMap';
import { FieldDispatchesSection } from './components/FieldDispatchesSection';
import { NewspaperSection } from './components/NewspaperSection';
import { ArticleReader } from './components/ArticleReader';
import { PhotoDetailPage } from './components/PhotoDetailPage';
import { PhotoMarqueeStrip } from './components/PhotoMarqueeStrip';
import { InteractiveGlobe3D } from './components/InteractiveGlobe3D';
import { DocumentariesPage, SOCIAL_LINKS } from './components/DocumentariesPage';
import { BooksPage } from './components/BooksPage';
import {
  CareerSummaryItem,
  RolandStoryCvPage
} from './components/RolandStoryCvPage';

type PageId =
  | 'home'
  | 'gallery'
  | 'books'
  | 'documentaries'
  | 'map'
  | 'journal'
  | 'roland';

const VALID_PAGES: PageId[] = [
  'home',
  'gallery',
  'books',
  'documentaries',
  'map',
  'journal',
  'roland'
];

const STORAGE_KEY = 'ethixaim_accessibility_v1';

const DEFAULT_ACCESSIBILITY: AccessibilitySettings = {
  theme: 'expedition',
  dyslexiaMode: false,
  textScale: 'normal'
};

function loadAccessibilitySettings(): AccessibilitySettings {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_ACCESSIBILITY;
    const parsed = JSON.parse(raw) as Partial<AccessibilitySettings>;
    const validTheme = SITE_THEMES.some((t) => t.id === parsed.theme)
      ? parsed.theme!
      : 'expedition';
    return {
      theme: validTheme,
      dyslexiaMode: Boolean(parsed.dyslexiaMode),
      textScale: parsed.textScale === 'large' ? 'large' : 'normal'
    };
  } catch {
    return DEFAULT_ACCESSIBILITY;
  }
}

function getInitialPage(): PageId {
  const params = new URLSearchParams(window.location.search);
  const raw = params.get('page');
  if (raw === 'about' || raw === 'projects' || raw === 'support') return 'home';
  if (raw === 'studio3d') return 'map';
  if (raw === 'goals') return 'roland';
  const page = raw as PageId | null;
  return page && VALID_PAGES.includes(page) ? page : 'home';
}

interface PageMeta {
  id: PageId;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  labelFr: string;
  labelEn: string;
  descFr: string;
  descEn: string;
  badge?: string;
}

export default function App() {
  const [lang, setLang] = useState<'en' | 'fr'>('en');
  const [accessibility, setAccessibility] = useState<AccessibilitySettings>(
    loadAccessibilitySettings
  );
  const [photos, setPhotos] = useState<PhotoPoemItem[]>(ETHIXAIM_PHOTOS);
  const [proGrading, setProGrading] = useState<boolean>(true);
  const [activePage, setActivePage] = useState<PageId>(getInitialPage);
  const [activeArticle, setActiveArticle] = useState<Article | null>(() => {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get('article');
    return slug ? getArticleBySlug(slug) || null : null;
  });
  const [activePhotoId, setActivePhotoId] = useState<string | null>(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('photo');
  });
  const [photoReturnPage, setPhotoReturnPage] = useState<PageId>('gallery');
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const isFr = lang === 'fr';

  // Simple navigation menu — omits hidden personal story & CV page
  const pageItems: PageMeta[] = [
    {
      id: 'home',
      icon: Home,
      labelFr: 'Accueil',
      labelEn: 'Home',
      descFr: 'Présentation & globe 3D',
      descEn: 'Overview & 3D globe'
    },
    {
      id: 'gallery',
      icon: Camera,
      labelFr: 'Photos',
      labelEn: 'Photos',
      descFr: `${photos.length} photos originales, faits vérifiés & JPG`,
      descEn: `${photos.length} original photos, verified facts & JPG`
    },
    {
      id: 'books',
      icon: BookMarked,
      labelFr: 'Livres & Thèse',
      labelEn: 'Books & Thesis',
      descFr: '2 livres PDF gratuits & thèse de Master',
      descEn: '2 free PDF books & Master’s thesis'
    },
    {
      id: 'documentaries',
      icon: Film,
      labelFr: 'Documentaires',
      labelEn: 'Documentaries',
      descFr: '3 projets 15 min sans IA & news humaine',
      descEn: '3 lived 15-min no-AI films & field note'
    },
    {
      id: 'map',
      icon: MapIcon,
      labelFr: 'Carte du Monde',
      labelEn: 'World Map',
      descFr: `${EXPEDITION_STOPS.length} lieux sur 5 continents`,
      descEn: `${EXPEDITION_STOPS.length} stops across 5 continents`
    },
    {
      id: 'journal',
      icon: BookOpen,
      labelFr: 'Journal',
      labelEn: 'Journal',
      descFr: `${ALL_ARTICLES.length} articles sourcés (EN/FR)`,
      descEn: `${ALL_ARTICLES.length} sourced articles (EN/FR)`
    }
  ];

  const currentPageLabel =
    activePage === 'roland'
      ? 'EthixAIM'
      : isFr
        ? (pageItems.find((p) => p.id === activePage) || pageItems[0]).labelFr
        : (pageItems.find((p) => p.id === activePage) || pageItems[0]).labelEn;

  // Sync HTML language attribute with active language
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Apply theme, dyslexia typography, and text scale cleanly on <html>
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', accessibility.theme);
    root.setAttribute(
      'data-dyslexia',
      accessibility.dyslexiaMode ? 'true' : 'false'
    );
    root.setAttribute('data-text-scale', accessibility.textScale);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(accessibility));
    } catch {
      // Ignore storage quota issues
    }
  }, [accessibility]);

  // Close dropdown menu on outside click or Escape
  useEffect(() => {
    if (!menuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setMenuOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, [menuOpen]);

  // Sync browser Back/Forward history
  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      const slug = params.get('article');
      const photo = params.get('photo');
      const rawPage = params.get('page');
      const normalized =
        rawPage === 'about' || rawPage === 'projects' || rawPage === 'support'
          ? 'home'
          : rawPage === 'studio3d'
            ? 'map'
            : rawPage === 'goals'
              ? 'roland'
              : rawPage;
      const page = normalized as PageId | null;

      setActiveArticle(slug ? getArticleBySlug(slug) || null : null);
      setActivePhotoId(photo || null);
      setActivePage(page && VALID_PAGES.includes(page) ? page : 'home');
      setMenuOpen(false);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateToPage = (page: PageId) => {
    setActiveArticle(null);
    setActivePhotoId(null);
    setActivePage(page);
    setMenuOpen(false);

    const url = new URL(window.location.href);
    url.searchParams.delete('article');
    url.searchParams.delete('photo');
    if (page === 'home') {
      url.searchParams.delete('page');
    } else {
      url.searchParams.set('page', page);
    }
    window.history.pushState({ page }, '', url.toString());
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleOpenArticle = (article: Article) => {
    setActivePhotoId(null);
    setActiveArticle(article);
    setActivePage('journal');
    setMenuOpen(false);
    const url = new URL(window.location.href);
    url.searchParams.set('page', 'journal');
    url.searchParams.set('article', article.slug);
    url.searchParams.delete('photo');
    window.history.pushState(
      { page: 'journal', articleSlug: article.slug },
      '',
      url.toString()
    );
  };

  const handleCloseArticle = () => {
    setActiveArticle(null);
    setActivePage('journal');
    const url = new URL(window.location.href);
    url.searchParams.set('page', 'journal');
    url.searchParams.delete('article');
    window.history.pushState({ page: 'journal' }, '', url.toString());
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleOpenPhoto = (photoId: string, returnTo?: PageId) => {
    const fallbackPage = returnTo || activePage || 'gallery';
    setPhotoReturnPage(fallbackPage);
    setActiveArticle(null);
    setActivePhotoId(photoId);
    setMenuOpen(false);

    const url = new URL(window.location.href);
    url.searchParams.set('photo', photoId);
    url.searchParams.delete('article');
    if (fallbackPage !== 'home') {
      url.searchParams.set('page', fallbackPage);
    }
    window.history.pushState(
      { page: fallbackPage, photoId },
      '',
      url.toString()
    );
  };

  const handleClosePhoto = () => {
    const dest = photoReturnPage || 'gallery';
    setActivePhotoId(null);
    setActivePage(dest);
    const url = new URL(window.location.href);
    url.searchParams.delete('photo');
    if (dest === 'home') {
      url.searchParams.delete('page');
    } else {
      url.searchParams.set('page', dest);
    }
    window.history.pushState({ page: dest }, '', url.toString());
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleAddPhotos = (added: PhotoPoemItem[]) => {
    setPhotos((prev) => [...added, ...prev]);
  };

  const activePhoto = activePhotoId
    ? photos.find((p) => p.id === activePhotoId) || null
    : null;

  if (activePhoto) {
    return (
      <MotionConfig reducedMotion="user">
        <PhotoDetailPage
          photo={activePhoto}
          photos={photos}
          lang={lang}
          setLang={setLang}
          proGrading={proGrading}
          onToggleProGrading={() => setProGrading((v) => !v)}
          onSelectPhoto={(id) => handleOpenPhoto(id, photoReturnPage)}
          onBack={handleClosePhoto}
        />
        <AccessibilityBar
          lang={lang}
          settings={accessibility}
          onChange={setAccessibility}
        />
      </MotionConfig>
    );
  }

  if (activeArticle) {
    return (
      <MotionConfig reducedMotion="user">
        <ArticleReader
          article={activeArticle}
          lang={lang}
          setLang={setLang}
          onClose={handleCloseArticle}
          onSelectArticle={handleOpenArticle}
          accessibility={accessibility}
          onUpdateAccessibility={setAccessibility}
        />
        <AccessibilityBar
          lang={lang}
          settings={accessibility}
          onChange={setAccessibility}
        />
      </MotionConfig>
    );
  }

  const heroPhoto =
    photos.find((p) => p.id === 'ethixaim-sunset-ridge-view') || photos[0];

  // Concise privacy-protected career summary shown ONLY on the hidden EthixAIM personal page
  const careerSummary: CareerSummaryItem[] = [
    {
      roleFr: 'IA & Développement Stratégique',
      roleEn: 'AI & Strategic Development',
      date: '2025 – Present',
      summaryFr: 'Automatisations CRM/IA, SEO et outils internes pour la croissance commerciale.',
      summaryEn: 'AI/CRM automation, SEO, and internal intelligence tools for business growth.',
      companySegments: [{ visible: 'R2N', blurredMask: 'xxxx' }]
    },
    {
      roleFr: 'Projet IA & Données Maritimes',
      roleEn: 'AI & Geographic Data Project',
      date: '2025',
      summaryFr: 'Cartographie et analyse automatisée de milliers de yachts dans le monde.',
      summaryEn: 'Automated geographic intelligence analyzing thousands of yachts worldwide.',
      companySegments: [{ visible: 'Deni', blurredMask: 'xxxxxxxxx' }]
    },
    {
      roleFr: 'Marketing Digital & E-commerce',
      roleEn: 'Digital Marketing & E-commerce',
      date: '2024',
      summaryFr: 'Stratégie multi-marques, réseaux sociaux vidéo et refonte UX/UI.',
      summaryEn: 'Multi-brand digital strategy, social video workflows, and web UX redesign.',
      companySegments: [
        { visible: 'Bell', blurredMask: 'xxxxx' },
        { visible: 'Kak', blurredMask: 'xxxxx' }
      ]
    },
    {
      roleFr: 'Technique Électricité & Data',
      roleEn: 'Electrical Systems & Data',
      date: '2022 – 2023',
      summaryFr: 'Conseil matériel technique et premiers projets d’optimisation logistique.',
      summaryEn: 'Technical machinery advisory and early data-driven logistics optimization.',
      companySegments: [{ visible: 'La Plate', blurredMask: 'xxxxxxxxxxxx' }]
    },
    {
      roleFr: 'Commerce International (Madrid)',
      roleEn: 'International Trade (Madrid)',
      date: '2021',
      summaryFr: 'Exportation et vente internationale de vins espagnols en environnement trilingue.',
      summaryEn: 'International wine export and B2B sales in a trilingual environment.',
      companySegments: [{ visible: 'Aula Esp', blurredMask: 'xxxxxxxxxxx' }]
    },
    {
      roleFr: 'Terrain, Agriculture & Industrie',
      roleEn: 'Fieldwork, Agriculture & Industry',
      date: '2015 – 2022',
      summaryFr: 'Travail saisonnier en oliveraie provençale, industrie en Afrique du Sud & instructeur Taekwondo.',
      summaryEn: 'Seasonal olive-grove work in Provence, South African industry, and Taekwondo coaching.',
      companySegments: [
        { visible: 'Jas L', blurredMask: 'xxxxxxxx' },
        { visible: 'GTF Taek', blurredMask: 'xxxxxxxxxxxx' },
        { visible: 'Promi', blurredMask: 'xxxxxxxxxx' }
      ]
    }
  ];

  const fieldStats: {
    value: string;
    labelFr: string;
    labelEn: string;
    targetPage: PageId;
  }[] = [
    {
      value: String(EXPEDITION_STOPS.length),
      labelFr: 'Lieux foulés sur cinq continents',
      labelEn: 'Places walked across five continents',
      targetPage: 'map'
    },
    {
      value: String(photos.length),
      labelFr: `Photographies originales & faits vérifiés`,
      labelEn: `Original photographs & verified facts`,
      targetPage: 'gallery'
    },
    {
      value: '03',
      labelFr: 'Livres & thèse de Master gratuits en PDF',
      labelEn: 'Free PDF books & Master’s thesis',
      targetPage: 'books'
    },
    {
      value: String(ALL_ARTICLES.length),
      labelFr: 'Dossiers illustrés & sourcés du Journal (EN/FR)',
      labelEn: 'Illustrated, sourced Journal dossiers (EN/FR)',
      targetPage: 'journal'
    }
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] flex flex-col">
        {/* Persistent Top Header with Animated Dropdown Menu + FR/EN Switch */}
        <header
          className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-[var(--border-subtle)] px-4 sm:px-6 py-3"
          style={{ backgroundColor: 'var(--bg-header)' }}
        >
          <div className="max-w-7xl mx-auto flex justify-between items-center gap-3 sm:gap-6">
            <div className="flex items-center gap-3 sm:gap-4 min-w-0">
              <button
                type="button"
                onClick={() => navigateToPage('home')}
                className="editorial-headline font-bold tracking-tight text-xl text-[var(--text-strong)] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Ethix<span className="text-[var(--accent)]">AIM</span>
              </button>

              {activePage !== 'home' && (
                <button
                  type="button"
                  onClick={() => navigateToPage('home')}
                  className="hidden sm:inline-flex items-center gap-1 text-xs font-mono text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <ChevronLeft size={13} />
                  {isFr ? 'Accueil' : 'Home'}
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              {/* Primary Dropdown Menu (Menu déroulant) */}
              <div ref={dropdownRef} className="relative">
                <button
                  type="button"
                  onClick={() => setMenuOpen((prev) => !prev)}
                  aria-expanded={menuOpen}
                  aria-haspopup="menu"
                  className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-2.5 border text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    menuOpen
                      ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] font-semibold'
                      : 'bg-[var(--bg-surface)] text-[var(--text-strong)] border-[var(--border-strong)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
                  }`}
                >
                  <Menu size={15} />
                  <span className="max-w-[140px] sm:max-w-none truncate">
                    {isFr ? 'Menu' : 'Menu'}
                    <span className="hidden md:inline font-mono text-xs opacity-80">
                      {' '}
                      · {currentPageLabel}
                    </span>
                  </span>
                  <ChevronDown
                    size={15}
                    className={`transition-transform duration-200 shrink-0 ${
                      menuOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {menuOpen && (
                    <motion.nav
                      role="menu"
                      aria-label={
                        isFr ? 'Navigation des pages du site' : 'Site pages navigation'
                      }
                      initial={{ opacity: 0, y: -8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.98 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute right-0 mt-2 w-64 sm:w-72 bg-[var(--bg-canvas)] border border-[var(--border-strong)] shadow-2xl z-50 overflow-hidden"
                    >
                      <ul className="divide-y divide-[var(--border-subtle)]">
                        {pageItems.map((item) => {
                          const Icon = item.icon;
                          const isActive = activePage === item.id;
                          return (
                            <li key={item.id} role="none">
                              <button
                                type="button"
                                role="menuitem"
                                onClick={() => navigateToPage(item.id)}
                                className={`w-full text-left px-4 py-3.5 flex items-center gap-3 transition-colors cursor-pointer ${
                                  isActive
                                    ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                                    : 'text-[var(--text-strong)] hover:bg-[var(--bg-surface)]'
                                }`}
                              >
                                <Icon
                                  size={16}
                                  className={
                                    isActive
                                      ? 'text-[var(--accent)] shrink-0'
                                      : 'text-[var(--text-muted)] shrink-0'
                                  }
                                />
                                <div className="min-w-0">
                                  <span className="block text-sm font-semibold leading-tight">
                                    {isFr ? item.labelFr : item.labelEn}
                                  </span>
                                  <span className="block text-[11px] text-[var(--text-muted)] mt-0.5 truncate">
                                    {isFr ? item.descFr : item.descEn}
                                  </span>
                                </div>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </motion.nav>
                  )}
                </AnimatePresence>
              </div>

              {/* Instant FR / EN Language Switcher */}
              <button
                type="button"
                onClick={() => setLang(isFr ? 'en' : 'fr')}
                className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2.5 border border-[var(--border-strong)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors text-xs font-mono uppercase tracking-wider text-[var(--text-strong)] whitespace-nowrap shrink-0 cursor-pointer"
                title={
                  isFr
                    ? 'Switch entire site to English'
                    : 'Passer tout le site en français'
                }
              >
                <Languages size={14} />
                {isFr ? 'EN' : 'FR'}
              </button>
            </div>
          </div>
        </header>

        {/* Active Page Content with Smooth Motion Transitions */}
        <main className="flex-1 pt-[64px]">
          {/* Subpage Breadcrumb Banner (hidden on Home and Roland's intimate monograph) */}
          {activePage !== 'home' && activePage !== 'roland' && (
            <div className="bg-[var(--bg-surface)] border-b border-[var(--border-subtle)] px-4 sm:px-6 py-3.5">
              <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                <div className="flex items-center gap-2 text-[var(--text-muted)]">
                  <button
                    type="button"
                    onClick={() => navigateToPage('home')}
                    className="hover:text-[var(--accent)] transition-colors cursor-pointer"
                  >
                    {isFr ? 'Accueil' : 'Home'}
                  </button>
                  <span aria-hidden="true">/</span>
                  <span className="text-[var(--accent)] font-semibold">
                    {currentPageLabel}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setMenuOpen(true)}
                  className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                >
                  <span>{isFr ? 'Changer de page' : 'Switch Page'}</span>
                  <ChevronDown size={13} />
                </button>
              </div>
            </div>
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* PAGE 1: HOME */}
              {activePage === 'home' && (
                <>
                  <section
                    id="about"
                    className="pt-10 sm:pt-16 pb-16 px-4 sm:px-6 bg-[var(--bg-canvas)] editorial-hero-glow"
                    aria-labelledby="hero-heading"
                  >
                    <div className="max-w-7xl mx-auto">
                      {/* Top Geographic Coordinate Line */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 sm:mb-8 border-b border-[var(--border-subtle)] text-xs font-mono text-[var(--text-muted)]">
                        <span className="inline-flex items-center gap-2 text-[var(--accent)]">
                          <Compass size={14} />
                          {isFr
                            ? 'FACT-CHECKING · VULGARISATEUR SOLO · PHOTOGRAPHIE · EXPLORATION'
                            : 'FACT-CHECKING · SOLO POPULARIZER · PHOTOGRAPHY · EXPLORATION'}
                        </span>
                        <span className="inline-flex items-center gap-1.5 tabular-nums">
                          <MapPin size={13} className="text-[var(--accent)]" />
                          {isFr ? '5 continents explorés' : '5 continents explored'}
                        </span>
                      </div>

                      {/* 2-Column Balanced Magazine Split */}
                      <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
                          <div>
                            <h1
                              id="hero-heading"
                              className="editorial-headline text-3xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight text-[var(--text-strong)] leading-[1.09] mb-5"
                            >
                              {isFr ? (
                                <>
                                  Regarder le monde de près,{' '}
                                  <em className="italic font-medium text-[var(--accent)]">
                                    et raconter ce qui est vrai.
                                  </em>
                                </>
                              ) : (
                                <>
                                  Look closely at the world,{' '}
                                  <em className="italic font-medium text-[var(--accent)]">
                                    and tell what is true.
                                  </em>
                                </>
                              )}
                            </h1>

                            <p className="text-base sm:text-[17px] text-[var(--text-secondary)] leading-[1.8] mb-3.5 max-w-xl">
                              {isFr
                                ? 'Le fact-checking, c’est mon truc : expliquer les faits historiques, regarder ce qui est vrai dans le passé, observer le présent et se tourner vers l’avenir pour documenter, s’éduquer et ouvrir des millions de possibilités. Je me proclame vulgarisateur, fact-checker, documentariste, photographe et écrivain — mais avant tout un vulgarisateur solo, tout en sachant avec humilité qu’avant de pouvoir revendiquer ces métiers, il faut d’abord être reconnu.'
                                : 'Fact-checking is my thing: explaining historical facts, looking at what is true in the past, observing the present, and looking toward the future to document, educate ourselves, and open millions of possibilities. I call myself a popularizer, fact-checker, documentarian, photographer, and writer—above all, a solo popularizer—knowing with humility that before claiming such titles as a profession, one must first earn recognition.'}
                            </p>

                            <p className="text-base sm:text-[17px] italic editorial-headline text-[var(--text-strong)] leading-relaxed mb-4 max-w-xl">
                              {isFr
                                ? 'Mon rêve est de travailler un jour pour National Geographic ou un équivalent — en attendant, voici mes aventures.'
                                : 'My dream is to one day work for National Geographic or an equivalent—and in the meantime, here are my adventures.'}
                            </p>

                            {/* Quiet Author Signature — Clicking "EthixAIM" Opens the Hidden Personal Story & CV */}
                            <p className="text-sm text-[var(--text-secondary)] flex flex-wrap items-baseline gap-x-1.5 pt-2">
                              <Feather size={13} className="text-[var(--accent)] shrink-0 self-center" />
                              <span>
                                {isFr ? 'Un carnet indépendant signé' : 'An independent notebook signed'}
                              </span>
                              <button
                                type="button"
                                onClick={() => navigateToPage('roland')}
                                className="literary-signature text-base sm:text-lg font-semibold text-[var(--text-strong)] cursor-pointer"
                                title={
                                  isFr
                                    ? 'Ouvrir l’histoire personnelle et le CV d’EthixAIM'
                                    : 'Open EthixAIM’s personal story & CV'
                                }
                              >
                                EthixAIM
                              </button>
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-3 pt-2">
                            <button
                              type="button"
                              onClick={() => navigateToPage('gallery')}
                              className="px-5 py-3 bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold text-sm hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-2"
                            >
                              <Camera size={16} />
                              {isFr ? `Photos (${photos.length})` : `Photos (${photos.length})`}
                            </button>
                            <button
                              type="button"
                              onClick={() => navigateToPage('books')}
                              className="px-5 py-3 border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-strong)] font-medium text-sm hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-2"
                            >
                              <BookMarked size={16} className="text-[var(--accent)]" />
                              {isFr ? 'Livres (PDF gratuits)' : 'Free PDF Books'}
                            </button>
                            <a
                              href="mailto:ethixaimml@gmail.com"
                              className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors px-1 py-2"
                            >
                              <Mail size={14} className="text-[var(--accent)]" />
                              <span>ethixaimml@gmail.com</span>
                            </a>
                          </div>
                        </div>

                        {/* Hero Documentary Frame — User's Sunset Ridge Photograph */}
                        <div className="lg:col-span-6 flex flex-col">
                          <button
                            type="button"
                            onClick={() => handleOpenPhoto(heroPhoto.id, 'home')}
                            aria-label={
                              isFr
                                ? 'Ouvrir la photographie face au couchant en page dédiée'
                                : 'Open sunset ridge photograph on its dedicated page'
                            }
                            className="relative flex-1 min-h-[300px] sm:min-h-[380px] overflow-hidden border border-[var(--accent)] bg-[#0A0B0A] group cursor-pointer text-left focus:outline-none"
                          >
                            <img
                              src={heroPhoto.image}
                              alt={isFr ? heroPhoto.titleFr : heroPhoto.titleEn}
                              referrerPolicy="no-referrer"
                              style={{
                                filter: proGrading ? heroPhoto.proFilter : 'none',
                                objectPosition: heroPhoto.objectPosition || '50% 42%'
                              }}
                              className="w-full h-full object-cover min-h-[300px] sm:min-h-[380px] transition-transform duration-500 group-hover:scale-[1.03]"
                            />
                            <span className="absolute bottom-3.5 right-3.5 px-3 py-1.5 bg-black/75 text-white text-xs font-mono inline-flex items-center gap-1.5 group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-contrast)] transition-colors">
                              <Maximize2 size={12} />
                              {isFr ? 'Ouvrir l’image' : 'Open Image'}
                            </span>
                          </button>
                          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                            <span className="italic editorial-headline text-sm">
                              {isFr
                                ? 'Crête méditerranéenne au couchant — '
                                : 'Mediterranean sunset ridge — '}
                              <button
                                type="button"
                                onClick={() => navigateToPage('roland')}
                                className="literary-signature text-[var(--text-strong)] cursor-pointer"
                              >
                                EthixAIM
                              </button>
                            </span>
                            <span className="font-mono text-[var(--accent)]">
                              @ethixaim · 100% Original
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* 4-Column Interactive Proof Strip */}
                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 mt-12 sm:mt-14 pt-8 border-t border-[var(--border-subtle)]">
                        {fieldStats.map((stat, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => navigateToPage(stat.targetPage)}
                            className="text-left group cursor-pointer p-3 -m-3 hover:bg-[var(--bg-surface)] transition-colors"
                          >
                            <p className="editorial-headline text-3xl sm:text-4xl font-bold text-[var(--accent)] tabular-nums mb-1 group-hover:underline underline-offset-4">
                              {stat.value}
                            </p>
                            <p className="text-xs sm:text-sm text-[var(--text-muted)] group-hover:text-[var(--text-strong)] transition-colors leading-snug">
                              {isFr ? stat.labelFr : stat.labelEn}
                            </p>
                          </button>
                        ))}
                      </div>
                    </div>
                  </section>

                  {/* Smooth Scrolling Strip of Real Photographs */}
                  <PhotoMarqueeStrip
                    photos={photos}
                    lang={lang}
                    proGrading={proGrading}
                    onOpenPhoto={(id) => handleOpenPhoto(id, 'home')}
                    onOpenGallery={() => navigateToPage('gallery')}
                    offset={0}
                  />

                  {/* Interactive 3D Expedition Globe */}
                  <section
                    className="py-12 sm:py-16 px-4 sm:px-6 bg-[var(--bg-surface)] border-t border-[var(--border-subtle)]"
                    aria-labelledby="home-3d-globe-heading"
                  >
                    <div className="max-w-7xl mx-auto">
                      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
                        <div>
                          <h2
                            id="home-3d-globe-heading"
                            className="editorial-headline text-2xl sm:text-4xl font-bold text-[var(--text-strong)]"
                          >
                            {isFr
                              ? 'Le globe de mes voyages'
                              : 'The Globe of My Travels'}
                          </h2>
                        </div>
                        <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-md md:text-right">
                          {isFr
                            ? 'Faites tourner la planète et cliquez sur un point doré pour lire l’étape.'
                            : 'Drag to spin the globe and click any golden point to read the stop.'}
                        </p>
                      </div>

                      <InteractiveGlobe3D
                        lang={lang}
                        photos={photos}
                        mode="homepage"
                        onOpenPhoto={(id) => handleOpenPhoto(id, 'home')}
                        onOpenWorldMap={() => navigateToPage('map')}
                      />
                    </div>
                  </section>

                  {/* Written Solo Popularizer Note (Pure Text, No Buttons) & Clean Chapter Directory */}
                  <section
                    className="py-14 sm:py-18 px-4 sm:px-6 bg-[var(--bg-canvas)] border-t border-[var(--border-subtle)]"
                    aria-labelledby="portal-heading"
                  >
                    <div className="max-w-7xl mx-auto space-y-12">
                      {/* Pure Written Editorial Text — Zero Buttons */}
                      <div className="max-w-3xl pb-12 border-b border-[var(--border-subtle)] space-y-5">
                        <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--accent)]">
                          {isFr ? 'Fact-Checking · Vulgarisateur Solo' : 'Fact-Checking · Solo Popularizer'}
                        </p>
                        <h2
                          id="portal-heading"
                          className="editorial-headline text-3xl sm:text-4xl font-normal text-[var(--text-strong)] leading-snug"
                        >
                          {isFr ? (
                            <>
                              Partager le réel,{' '}
                              <span className="italic text-[var(--accent)]">simplement.</span>
                            </>
                          ) : (
                            <>
                              Sharing what is true,{' '}
                              <span className="italic text-[var(--accent)]">simply.</span>
                            </>
                          )}
                        </h2>
                        <p className="text-base text-[var(--text-secondary)] leading-[1.85]">
                          {isFr
                            ? 'Expliquer des faits historiques, regarder ce qui est vrai dans le passé, poser un regard lucide sur le présent et se tourner vers l’avenir : voilà comment se documenter, s’éduquer et ouvrir des millions de possibilités.'
                            : 'Explaining historical facts, looking honestly at what is true in the past, observing the present with clear eyes, and looking toward the future: that is how we document the world, educate ourselves, and open millions of possibilities.'}
                        </p>
                        <p className="text-base text-[var(--text-secondary)] leading-[1.85]">
                          {isFr
                            ? 'Le fact-checking est le fil conducteur de tout ce que je fais. Livres, documentaires, photographies téléchargeables en JPG, articles sourcés et sites d’éducation : j’explore tous les formats pour comprendre le monde sans m’enfermer dans une seule case.'
                            : 'Fact-checking is the thread running through everything I do. Books, documentaries, downloadable JPG photographs, sourced articles, and educational websites—I work across every format to understand the world without locking myself in one box.'}
                        </p>
                        <p className="text-sm sm:text-base text-[var(--text-primary)] leading-[1.9] pt-1">
                          <span className="font-mono text-xs text-[var(--accent)] mr-2">01</span>
                          {isFr ? 'Animaux' : 'Animals'}
                          <span className="mx-3 text-[var(--text-muted)]">·</span>
                          <span className="font-mono text-xs text-[var(--accent)] mr-2">02</span>
                          {isFr ? 'Histoire & Culture' : 'History & Culture'}
                          <span className="mx-3 text-[var(--text-muted)]">·</span>
                          <span className="font-mono text-xs text-[var(--accent)] mr-2">03</span>
                          {isFr ? 'Voyages' : 'Travel'}
                          <span className="mx-3 text-[var(--text-muted)]">·</span>
                          <span className="font-mono text-xs text-[var(--accent)] mr-2">04</span>
                          {isFr ? 'Santé' : 'Health'}
                          <span className="mx-3 text-[var(--text-muted)]">·</span>
                          <span className="font-mono text-xs text-[var(--accent)] mr-2">05</span>
                          {isFr ? 'Science & Nature' : 'Science & Nature'}
                          <span className="mx-3 text-[var(--text-muted)]">·</span>
                          <span className="font-mono text-xs text-[var(--accent)] mr-2">06</span>
                          {isFr ? 'Économie & Monde' : 'Economics & More'}
                        </p>
                        <p className="text-sm text-[var(--text-muted)] leading-relaxed pt-1">
                          {isFr
                            ? 'Pour voir mes documentaires et mes aventures en vidéo, retrouvez-moi sur '
                            : 'To watch my documentaries and filmed adventures, follow me on '}
                          <a
                            href={SOCIAL_LINKS.youtube}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[var(--accent)] hover:underline underline-offset-4"
                          >
                            YouTube
                          </a>
                          ,{' '}
                          <a
                            href={SOCIAL_LINKS.instagram}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[var(--accent)] hover:underline underline-offset-4"
                          >
                            Instagram
                          </a>
                          {isFr ? ' et ' : ' and '}
                          <a
                            href={SOCIAL_LINKS.tiktok}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[var(--accent)] hover:underline underline-offset-4"
                          >
                            TikTok
                          </a>
                          .
                        </p>
                        <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                          {isFr
                            ? 'J’ai également créé le site culinaire '
                            : 'I also created the European cooking website '}
                          <a
                            href="https://sites.google.com/view/europeanmostknownrecipes/cooking-european-food"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[var(--accent)] hover:underline underline-offset-4"
                          >
                            European Most Known Recipes
                          </a>
                          .
                        </p>
                      </div>

                      {/* Clean Page Directory */}
                      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
                        {pageItems
                          .filter((item) => item.id !== 'home')
                          .map((item) => {
                            const Icon = item.icon;
                            return (
                              <motion.button
                                key={item.id}
                                type="button"
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                                onClick={() => navigateToPage(item.id)}
                                className="group p-5 bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent)] editorial-card-hover text-left flex flex-col justify-between cursor-pointer"
                              >
                                <div>
                                  <Icon size={17} className="text-[var(--accent)] mb-3.5" />
                                  <h3 className="editorial-headline text-lg font-bold text-[var(--text-strong)] group-hover:text-[var(--accent)] transition-colors mb-1">
                                    {isFr ? item.labelFr : item.labelEn}
                                  </h3>
                                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed mb-4">
                                    {isFr ? item.descFr : item.descEn}
                                  </p>
                                </div>
                                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-strong)] group-hover:text-[var(--accent)] transition-colors">
                                  {isFr ? 'Ouvrir' : 'Open'}
                                  <ArrowRight size={13} />
                                </span>
                              </motion.button>
                            );
                          })}
                      </div>
                    </div>
                  </section>
                </>
              )}

              {/* FREE PDF BOOKS PAGE */}
              {activePage === 'books' && <BooksPage lang={lang} />}

              {/* HIDDEN PERSONAL PAGE (NOT IN NAVIGATION MENU): OPENS WHEN CLICKING "EthixAIM" SIGNATURE */}
              {activePage === 'roland' && (
                <RolandStoryCvPage
                  lang={lang}
                  photoCount={photos.length}
                  careerSummary={careerSummary}
                  onBackHome={() => navigateToPage('home')}
                  onNavigate={(dest) => navigateToPage(dest)}
                />
              )}

              {/* DOCUMENTARIES PAGE */}
              {activePage === 'documentaries' && <DocumentariesPage lang={lang} />}

              {/* WORLD EXPEDITION MAP */}
              {activePage === 'map' && <WorldExpeditionMap lang={lang} />}

              {/* PHOTOGRAPHY GALLERY, VERIFIED FACTS, POETRY & JPG DOWNLOADS */}
              {activePage === 'gallery' && (
                <FieldDispatchesSection
                  lang={lang}
                  photos={photos}
                  onAddPhotos={handleAddPhotos}
                  proGrading={proGrading}
                  onToggleProGrading={() => setProGrading((v) => !v)}
                  onOpenPhoto={(id) => handleOpenPhoto(id, 'gallery')}
                />
              )}

              {/* LE JOURNAL ETHIXAIM */}
              {activePage === 'journal' && (
                <NewspaperSection
                  lang={lang}
                  onOpenArticle={handleOpenArticle}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Clean Editorial Magazine Colophon Footer */}
        <footer className="py-12 sm:py-14 px-4 sm:px-6 bg-[var(--bg-footer)] border-t border-[var(--border-subtle)] text-[var(--text-muted)]">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-3 gap-10 pb-10 border-b border-[var(--border-subtle)]">
              <div>
                <button
                  type="button"
                  onClick={() => navigateToPage('home')}
                  className="editorial-headline text-2xl font-bold text-[var(--text-strong)] mb-2 cursor-pointer"
                >
                  Ethix<span className="text-[var(--accent)]">AIM</span>
                </button>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed max-w-xs">
                  {isFr
                    ? `Fact-checking & vulgarisation solo · Photographies originales téléchargeables en JPG, dossiers vérifiés, documentaires et voyages.`
                    : `Fact-checking & solo popularization · Original downloadable JPG photographs, verified dossiers, documentaries, and travels.`}
                </p>
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs font-mono">
                  {pageItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => navigateToPage(item.id)}
                      className={`hover:text-[var(--accent)] transition-colors cursor-pointer ${
                        activePage === item.id
                          ? 'text-[var(--accent)] font-semibold'
                          : 'text-[var(--text-muted)]'
                      }`}
                    >
                      {isFr ? item.labelFr : item.labelEn}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <p className="text-xs font-mono uppercase tracking-widest text-[var(--accent)]">
                  {isFr ? 'Documentaires & Réseaux' : 'Documentaries & Channels'}
                </p>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  {isFr
                    ? 'Retrouvez mes documentaires et vidéos d’exploration :'
                    : 'Watch my documentaries and field adventures:'}
                </p>
                <div className="flex flex-col gap-2 text-xs font-mono">
                  <a
                    href={SOCIAL_LINKS.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
                  >
                    <Film size={13} className="text-[var(--accent)] shrink-0" />
                    <span>YouTube · EthixAIM</span>
                    <ArrowUpRight size={12} />
                  </a>
                  <a
                    href={SOCIAL_LINKS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
                  >
                    <Camera size={13} className="text-[var(--accent)] shrink-0" />
                    <span>Instagram · @ethixaim</span>
                    <ArrowUpRight size={12} />
                  </a>
                  <a
                    href={SOCIAL_LINKS.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
                  >
                    <Compass size={13} className="text-[var(--accent)] shrink-0" />
                    <span>TikTok · @ethixaim</span>
                    <ArrowUpRight size={12} />
                  </a>
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-mono uppercase tracking-widest text-[var(--accent)]">
                  {isFr ? 'Contact Rédaction & Soutien' : 'Editorial Contact & Support'}
                </p>
                <a
                  href="mailto:ethixaimml@gmail.com"
                  className="text-lg font-bold text-[var(--text-strong)] hover:text-[var(--accent)] transition-colors inline-flex items-center gap-2 break-all"
                >
                  <Mail size={18} className="shrink-0" /> ethixaimml@gmail.com
                </a>
                <div>
                  <a
                    href="https://buymeacoffee.com/ethix_aim"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors inline-flex items-center gap-1.5"
                  >
                    <Coffee size={13} className="text-[var(--accent)]" />
                    {isFr
                      ? 'Buy Me a Coffee (soutien libre, sans obligation)'
                      : 'Buy Me a Coffee (optional support)'}
                    <ArrowUpRight size={12} />
                  </a>
                </div>
                <p className="text-xs text-[var(--text-muted)]">
                  {isFr ? 'Un carnet indépendant signé ' : 'An independent notebook signed '}
                  <button
                    type="button"
                    onClick={() => navigateToPage('roland')}
                    className="literary-signature text-sm text-[var(--text-strong)] cursor-pointer"
                  >
                    EthixAIM
                  </button>
                  .
                </p>
              </div>
            </div>

            <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-[var(--text-muted)]">
              <p>© 2026 ETHIXAIM.</p>
              <p className="text-center sm:text-right">
                {isFr
                  ? `ETHIXAIM · ${photos.length} PHOTOS JPG & FAITS · ${ALL_ARTICLES.length} ARTICLES`
                  : `ETHIXAIM · ${photos.length} JPG PHOTOS & FACTS · ${ALL_ARTICLES.length} ARTICLES`}
              </p>
            </div>
          </div>
        </footer>

        {/* Site-wide Dyslexia Typography & Color Theme Control */}
        <AccessibilityBar
          lang={lang}
          settings={accessibility}
          onChange={setAccessibility}
        />
      </div>
    </MotionConfig>
  );
}
