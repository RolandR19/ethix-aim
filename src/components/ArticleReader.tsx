import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  Clock,
  ExternalLink,
  Languages,
  Share2,
  Type
} from 'lucide-react';
import {
  ALL_ARTICLES,
  Article,
  getArticleMedia,
  getCategoryMeta,
  getLocalizedArticle,
  getVerifiedSourceLink
} from '../data/articles';
import { AccessibilitySettings } from './AccessibilityBar';

interface ArticleReaderProps {
  article: Article;
  lang: 'en' | 'fr';
  setLang: (lang: 'en' | 'fr') => void;
  onClose: () => void;
  onSelectArticle: (article: Article) => void;
  accessibility: AccessibilitySettings;
  onUpdateAccessibility: (next: AccessibilitySettings) => void;
}

export const ArticleReader: React.FC<ArticleReaderProps> = ({
  article,
  lang,
  setLang,
  onClose,
  onSelectArticle,
  accessibility,
  onUpdateAccessibility
}) => {
  const isFr = lang === 'fr';
  const [readProgress, setReadProgress] = useState(0);
  const [copiedTitle, setCopiedTitle] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const localizedArticle = getLocalizedArticle(article, lang);
  const media = getArticleMedia(article.id);
  const category = getCategoryMeta(article.category);
  const currentIndex = ALL_ARTICLES.findIndex((a) => a.id === article.id);
  const prevRaw = currentIndex > 0 ? ALL_ARTICLES[currentIndex - 1] : null;
  const nextRaw =
    currentIndex < ALL_ARTICLES.length - 1 ? ALL_ARTICLES[currentIndex + 1] : null;
  const prevLocalized = prevRaw ? getLocalizedArticle(prevRaw, lang) : null;
  const nextLocalized = nextRaw ? getLocalizedArticle(nextRaw, lang) : null;

  const relatedEntries = ALL_ARTICLES.filter(
    (a) => a.category === article.category && a.id !== article.id
  )
    .slice(0, 3)
    .map((raw) => ({ raw, localized: getLocalizedArticle(raw, lang) }));

  useEffect(() => {
    setImgFailed(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [article.id]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadProgress(0);
        return;
      }
      setReadProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [article.id]);

  // Dynamic SEO Head Management (Bilingual FR/EN)
  useEffect(() => {
    const prevTitle = document.title;
    const setMeta = (
      selector: string,
      attr: 'name' | 'property',
      key: string,
      content: string
    ) => {
      let el = document.head.querySelector(selector) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    const journalBrand = isFr ? 'Le Journal ETHIXAIM' : 'The ETHIXAIM Chronicle';
    document.title = `${localizedArticle.title} | ${journalBrand}`;
    setMeta(
      'meta[name="description"]',
      'name',
      'description',
      localizedArticle.seoDescription
    );
    setMeta(
      'meta[name="keywords"]',
      'name',
      'keywords',
      localizedArticle.keywords.join(', ')
    );
    setMeta('meta[property="og:type"]', 'property', 'og:type', 'article');
    setMeta(
      'meta[property="og:title"]',
      'property',
      'og:title',
      localizedArticle.title
    );
    setMeta(
      'meta[property="og:description"]',
      'property',
      'og:description',
      localizedArticle.seoDescription
    );
    setMeta(
      'meta[name="twitter:title"]',
      'name',
      'twitter:title',
      localizedArticle.title
    );
    setMeta(
      'meta[name="twitter:description"]',
      'name',
      'twitter:description',
      localizedArticle.seoDescription
    );

    const jsonLdId = 'ethixaim-article-jsonld';
    let script = document.getElementById(jsonLdId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = jsonLdId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }

    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'NewsArticle',
      inLanguage: isFr ? 'fr-FR' : 'en-US',
      headline: localizedArticle.title,
      description: localizedArticle.seoDescription,
      datePublished: localizedArticle.editionDate,
      dateModified: localizedArticle.editionDate,
      articleSection: isFr ? category.labelFr : category.labelEn,
      keywords: localizedArticle.keywords.join(', '),
      author: {
        '@type': 'Person',
        name: 'EthixAIM'
      },
      publisher: {
        '@type': 'Organization',
        name: 'ETHIXAIM'
      },
      citation: localizedArticle.sources.map((s) => ({
        '@type': 'CreativeWork',
        name: s.title,
        author: s.author,
        datePublished: s.year,
        publisher: s.publication,
        url: getVerifiedSourceLink(s).primaryUrl
      }))
    };
    script.textContent = JSON.stringify(structuredData);

    return () => {
      document.title = prevTitle;
      const existing = document.getElementById(jsonLdId);
      if (existing) existing.remove();
    };
  }, [localizedArticle, category, isFr]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleCopyCitation = async () => {
    const citationText = `${localizedArticle.title} — EthixAIM (ETHIXAIM.com, ${localizedArticle.editionDate})`;
    try {
      await navigator.clipboard.writeText(citationText);
      setCopiedTitle(true);
      setTimeout(() => setCopiedTitle(false), 2000);
    } catch {
      setCopiedTitle(false);
    }
  };

  const formattedDate = new Date(
    localizedArticle.editionDate + 'T12:00:00'
  ).toLocaleDateString(isFr ? 'fr-FR' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Thin editorial reading depth bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-[var(--bg-surface)] z-50">
        <div
          className="h-full bg-[var(--accent)] transition-transform duration-150 origin-left"
          style={{ transform: `scaleX(${readProgress / 100})` }}
        />
      </div>

      {/* Top Editorial Utility Bar */}
      <header
        className="sticky top-1 z-40 backdrop-blur-md border-b border-[var(--border-subtle)]"
        style={{ backgroundColor: 'var(--bg-header)' }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3 sm:gap-6">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-strong)] hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ChevronLeft size={16} />
            {isFr ? 'Retour au Journal' : 'Back to Journal'}
          </button>

          <span className="hidden lg:block editorial-headline text-base font-bold tracking-tight text-[var(--text-strong)] truncate">
            {isFr ? 'LE JOURNAL ETHIXAIM' : 'THE ETHIXAIM CHRONICLE'}
          </span>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setLang(isFr ? 'en' : 'fr')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono uppercase tracking-wider border border-[var(--border-strong)] text-[var(--text-strong)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              title={isFr ? 'Switch to English' : 'Passer en français'}
            >
              <Languages size={13} />
              {isFr ? 'EN' : 'FR'}
            </button>
            <button
              type="button"
              onClick={() =>
                onUpdateAccessibility({
                  ...accessibility,
                  textScale:
                    accessibility.textScale === 'normal' ? 'large' : 'normal'
                })
              }
              className="px-2.5 sm:px-3 py-1.5 text-xs font-medium border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              title={isFr ? 'Taille du texte' : 'Text size'}
            >
              <span className="inline-flex items-center gap-1">
                <Type size={13} />
                {accessibility.textScale === 'normal' ? 'A+' : 'A-'}
              </span>
            </button>
            <button
              type="button"
              onClick={() =>
                onUpdateAccessibility({
                  ...accessibility,
                  dyslexiaMode: !accessibility.dyslexiaMode
                })
              }
              className={`hidden sm:inline-flex items-center px-3 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                accessibility.dyslexiaMode
                  ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] font-semibold'
                  : 'border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--accent)]'
              }`}
            >
              {isFr ? 'Écriture Dyslexique' : 'Dyslexia Font'}
            </button>
            <button
              type="button"
              onClick={handleCopyCitation}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedTitle ? <Check size={13} /> : <Share2 size={13} />}
              {copiedTitle
                ? isFr
                  ? 'Copié'
                  : 'Copied'
                : isFr
                  ? 'Citer'
                  : 'Cite'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Article with Curated Iconic Archival/Scientific Image & Description */}
      <article
        className="max-w-6xl mx-auto px-6 py-12 md:py-16"
        itemScope
        itemType="https://schema.org/NewsArticle"
      >
        <header className="max-w-4xl pb-10 border-b border-[var(--border-subtle)]">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-widest text-[var(--text-muted)] mb-5">
            <span className="text-[var(--accent)] font-semibold">
              {isFr ? category.labelFr : category.labelEn}
            </span>
            <span aria-hidden="true">·</span>
            <time dateTime={localizedArticle.editionDate}>{formattedDate}</time>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Clock size={12} />
              {localizedArticle.readTimeMinutes}{' '}
              {isFr ? 'min de lecture' : 'min read'}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {localizedArticle.sources.length}{' '}
              {isFr ? 'sources vérifiées' : 'verified sources'}
            </span>
          </div>

          <h1
            itemProp="headline"
            className="editorial-headline text-3xl sm:text-5xl font-bold tracking-tight text-[var(--text-strong)] leading-[1.12] mb-6"
          >
            {localizedArticle.title}
          </h1>

          <p
            itemProp="description"
            className="text-lg sm:text-xl text-[var(--text-secondary)] leading-relaxed font-normal mb-6"
          >
            {localizedArticle.standfirst}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--text-muted)] pt-4 border-t border-[var(--border-subtle)]">
            <div className="flex items-center gap-2">
              <span
                className="font-semibold text-[var(--text-strong)]"
                itemProp="author"
              >
                {localizedArticle.humanWritten
                  ? isFr
                    ? 'Écrit par EthixAIM · 100 % Humain (Sans IA)'
                    : 'Written by EthixAIM · 100% Human (No AI)'
                  : isFr
                    ? 'Curiosité d’EthixAIM · Rédigé avec l’IA'
                    : 'Curated by EthixAIM · Drafted with AI'}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {isFr
                  ? 'Transparence & Pouvoir de la connaissance · ETHIXAIM.com'
                  : 'Transparency & The Power of Knowledge · ETHIXAIM.com'}
              </span>
            </div>
            <span className="font-mono text-[11px] tabular-nums">
              {isFr ? 'Dossier n°' : 'File No.'}{' '}
              {String(currentIndex + 1).padStart(2, '0')} / {ALL_ARTICLES.length}
            </span>
          </div>
        </header>

        {/* 70/30 Asymmetric Reading Canvas */}
        <div className="grid lg:grid-cols-12 gap-12 pt-10 items-start">
          {/* Primary Reading Column */}
          <div
            itemProp="articleBody"
            className={`lg:col-span-8 max-w-2xl space-y-8 text-[var(--text-secondary)] text-[16px] leading-[1.82] ${
              accessibility.dyslexiaMode ? 'dyslexia-spacing' : ''
            }`}
          >
            {media && (
              <figure className="border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden">
                {!imgFailed ? (
                  <div className="bg-[#0B0D0C] flex items-center justify-center max-h-[420px] overflow-hidden">
                    <img
                      src={media.url}
                      alt={isFr ? media.captionFr : media.captionEn}
                      referrerPolicy="no-referrer"
                      loading="eager"
                      onError={() => setImgFailed(true)}
                      className="w-full max-h-[420px] object-contain"
                    />
                  </div>
                ) : (
                  <div className="p-8 bg-[var(--bg-elevated)] text-center text-xs font-mono text-[var(--text-muted)]">
                    {media.credit}
                  </div>
                )}
                <figcaption className="p-4 sm:p-5 border-t border-[var(--border-subtle)] space-y-2">
                  <p className="text-[11px] font-mono uppercase tracking-widest text-[var(--accent)]">
                    {isFr
                      ? 'Image de référence · Description'
                      : 'Reference Photograph · Image Description'}
                  </p>
                  <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                    {isFr ? media.captionFr : media.captionEn}
                  </p>
                  <div className="pt-1 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[var(--text-muted)]">
                    <span>{media.credit}</span>
                    <a
                      href={media.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline underline-offset-4"
                    >
                      <span>{isFr ? 'Fiche Wikipedia' : 'Wikipedia Record'}</span>
                      <ExternalLink size={11} />
                    </a>
                  </div>
                </figcaption>
              </figure>
            )}

            <p className="editorial-dropcap text-[var(--text-primary)]">
              {localizedArticle.lead}
            </p>

            {localizedArticle.sections.map((section, idx) => (
              <section key={idx} className={section.heading ? 'space-y-3 pt-2' : 'space-y-3'}>
                {section.heading && (
                  <h2 className="editorial-headline text-2xl font-bold text-[var(--text-strong)] leading-snug">
                    {section.heading}
                  </h2>
                )}
                <p>{section.body}</p>

                {idx === 1 && (
                  <blockquote className="my-8 py-6 border-y border-[var(--border-subtle)] text-center px-4">
                    <p className="editorial-headline italic text-xl sm:text-2xl text-[var(--text-strong)] leading-relaxed">
                      “{localizedArticle.pullQuote}”
                    </p>
                  </blockquote>
                )}
              </section>
            ))}

            {/* Verified Clickable Sources Footer inside Article */}
            <footer className="pt-10 mt-12 border-t border-[var(--border-subtle)]">
              <h2 className="editorial-headline text-xl font-bold text-[var(--text-strong)] mb-2 flex items-center gap-2">
                <BookOpen size={18} className="text-[var(--accent)]" />
                {isFr
                  ? 'Sources vérifiées & Liens directs'
                  : 'Verified Sources & Direct Links'}
              </h2>
              <p className="text-xs text-[var(--text-muted)] mb-6 leading-relaxed">
                {isFr
                  ? 'Chaque référence ci-dessous dispose d’un lien vérifié vers la publication officielle (DOI, revue scientifique, institution publique ou catalogue mondial WorldCat) ainsi qu’un accès direct Google Scholar pour vérifier les faits par vous-même.'
                  : 'Every reference below links directly to its verified canonical record (DOI, peer-reviewed journal, public institution, or WorldCat bibliographic archive) plus a direct Google Scholar lookup so you can verify every claim yourself.'}
              </p>
              <ol className="space-y-4">
                {localizedArticle.sources.map((src, i) => {
                  const verified = getVerifiedSourceLink(src);
                  const showSecondaryScholar =
                    verified.primaryUrl !== verified.scholarUrl;
                  return (
                    <li
                      key={i}
                      className="p-4 bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-sm"
                    >
                      <div className="flex items-start gap-3">
                        <span className="font-mono text-xs text-[var(--accent)] font-semibold tabular-nums shrink-0 pt-0.5">
                          [{i + 1}]
                        </span>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-[var(--text-strong)]">
                            {src.author} ({src.year})
                          </p>
                          <a
                            href={verified.primaryUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="italic text-[var(--text-primary)] hover:text-[var(--accent)] underline decoration-[var(--border-strong)] hover:decoration-[var(--accent)] underline-offset-4 transition-colors inline-flex items-baseline gap-1.5 mt-0.5"
                          >
                            <span>{src.title}</span>
                          </a>
                          <p className="text-xs text-[var(--text-muted)] mt-1">
                            {src.publication}
                          </p>

                          <div className="mt-3 pt-2.5 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-3 text-xs">
                            <a
                              href={verified.primaryUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 font-mono font-semibold text-[var(--accent)] hover:underline underline-offset-4"
                            >
                              <CheckCircle2 size={13} />
                              <span>
                                {isFr
                                  ? verified.primaryLabelFr
                                  : verified.primaryLabelEn}
                              </span>
                              <ExternalLink size={12} />
                            </a>

                            {showSecondaryScholar && (
                              <a
                                href={verified.scholarUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-mono text-[var(--text-muted)] hover:text-[var(--text-strong)] transition-colors"
                              >
                                <span>
                                  {isFr
                                    ? 'Vérifier sur Google Scholar'
                                    : 'Verify on Google Scholar'}
                                </span>
                                <ExternalLink size={11} />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </footer>
          </div>

          {/* 30% Margin Notes Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-20 space-y-8 border-t lg:border-t-0 lg:border-l border-[var(--border-subtle)] pt-8 lg:pt-0 lg:pl-8">
            <div>
              <h3 className="text-xs font-mono uppercase tracking-widest text-[var(--accent)] font-semibold mb-4">
                {isFr ? 'En bref · Points clés' : 'At a Glance · Key Facts'}
              </h3>
              <ul className="space-y-4">
                {localizedArticle.keyFacts.map((fact, idx) => (
                  <li
                    key={idx}
                    className="text-sm text-[var(--text-secondary)] leading-relaxed pb-4 border-b border-[var(--border-subtle)] last:border-0 last:pb-0"
                  >
                    <span className="font-mono text-xs text-[var(--text-muted)] block mb-1 tabular-nums">
                      0{idx + 1}.
                    </span>
                    {fact}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 border-t border-[var(--border-subtle)]">
              <h3 className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)] mb-3">
                {isFr ? 'Indexation & Sujets' : 'Topics & Index'}
              </h3>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                {localizedArticle.keywords.join(' · ')}
              </p>
            </div>

            <div className="pt-6 border-t border-[var(--border-subtle)]">
              <h3 className="text-xs font-mono uppercase tracking-widest text-[var(--accent)] mb-2">
                {isFr ? 'Transparence & Origine' : 'Honesty & Origin'}
              </h3>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                {article.humanWritten
                  ? isFr
                    ? 'Rédigé à 100 % par EthixAIM sans IA. L’image d’accompagnement est un document historique connu issu d’une source fiable ; mes 103 photographies de la galerie sont entièrement les miennes (les poèmes actuels associés aux photos sont générés par IA, et je publierai bientôt mes propres poèmes).'
                    : '100% written by EthixAIM without AI. The accompanying illustration is a well-known historical document from a reliable source; my 103 photographs in the gallery are entirely my own (current photo poems are AI-generated, and I will publish my own poetry soon).'
                  : isFr
                    ? 'En toute honnêteté : ce dossier est un mélange entre l’IA, mes connaissances et mes recherches. Les photographies présentées ici sont des documents historiques très connus issus de sources fiables. En revanche, mes 103 photographies de la galerie sont entièrement les miennes (les poèmes actuels des photos sont générés par IA ; mes propres poèmes écrits chez moi arriveront bientôt).'
                    : 'In full honesty: this dossier is a blend of AI, my own knowledge, and personal research. The photographs found here are well-known historical documents from reliable sources. By contrast, my 103 photographs in the gallery are entirely my own (current photo poems are AI-generated; my own personal poetry written at home is coming soon).'}
              </p>
            </div>
          </aside>
        </div>

        {/* Previous / Next Navigation */}
        <nav
          aria-label={isFr ? 'Navigation entre articles' : 'Article navigation'}
          className="mt-16 pt-8 border-t border-[var(--border-subtle)] grid sm:grid-cols-2 gap-6"
        >
          {prevRaw && prevLocalized ? (
            <button
              type="button"
              onClick={() => onSelectArticle(prevRaw)}
              className="text-left group p-4 border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent)] transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[var(--text-muted)] mb-2">
                <ArrowLeft size={13} />
                {isFr ? 'Article précédent' : 'Previous Story'}
              </span>
              <p className="editorial-headline font-semibold text-base text-[var(--text-strong)] group-hover:text-[var(--accent)] transition-colors">
                {prevLocalized.title}
              </p>
            </button>
          ) : (
            <div />
          )}

          {nextRaw && nextLocalized && (
            <button
              type="button"
              onClick={() => onSelectArticle(nextRaw)}
              className="text-left sm:text-right group p-4 border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent)] transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[var(--text-muted)] mb-2">
                {isFr ? 'Article suivant' : 'Next Story'}
                <ArrowRight size={13} />
              </span>
              <p className="editorial-headline font-semibold text-base text-[var(--text-strong)] group-hover:text-[var(--accent)] transition-colors">
                {nextLocalized.title}
              </p>
            </button>
          )}
        </nav>

        {/* Related Stories in Same Desk */}
        {relatedEntries.length > 0 && (
          <section className="mt-14 pt-10 border-t border-[var(--accent)]">
            <h2 className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)] mb-6">
              {isFr
                ? `Dans la même rubrique · ${category.labelFr}`
                : `More from ${category.labelEn}`}
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {relatedEntries.map(({ raw, localized }) => (
                <button
                  key={raw.id}
                  type="button"
                  onClick={() => onSelectArticle(raw)}
                  className="text-left group cursor-pointer flex flex-col justify-between p-5 bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent)] transition-colors"
                >
                  <div>
                    <p className="text-xs font-mono text-[var(--text-muted)] mb-2 tabular-nums">
                      {localized.editionDate} · {localized.readTimeMinutes} min
                    </p>
                    <h3 className="editorial-headline font-bold text-lg text-[var(--text-strong)] group-hover:text-[var(--accent)] transition-colors leading-snug mb-2">
                      {localized.title}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-3">
                      {localized.standfirst}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}
      </article>
    </div>
  );
};
