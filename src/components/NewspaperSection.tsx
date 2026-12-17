import React, { useMemo, useState } from 'react';
import { ArrowUpRight, BookOpen, CheckCircle2, Search, X } from 'lucide-react';
import {
  ALL_ARTICLES,
  ARTICLE_CATEGORIES,
  Article,
  ArticleCategoryId,
  ARTICLES_BY_CATEGORY,
  getCategoryMeta,
  getLocalizedArticle
} from '../data/articles';

interface NewspaperSectionProps {
  lang: 'en' | 'fr';
  onOpenArticle: (article: Article) => void;
}

export const NewspaperSection: React.FC<NewspaperSectionProps> = ({
  lang,
  onOpenArticle
}) => {
  const isFr = lang === 'fr';
  const [selectedDesk, setSelectedDesk] = useState<'all' | ArticleCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const localizedArticles = useMemo(() => {
    return ALL_ARTICLES.map((raw) => ({
      raw,
      localized: getLocalizedArticle(raw, lang),
      fr: getLocalizedArticle(raw, 'fr')
    }));
  }, [lang]);

  const filteredEntries = useMemo(() => {
    return localizedArticles.filter(({ raw, localized, fr }) => {
      const matchesDesk = selectedDesk === 'all' || raw.category === selectedDesk;
      if (!matchesDesk) return false;
      if (!normalizedQuery) return true;
      return (
        localized.title.toLowerCase().includes(normalizedQuery) ||
        localized.standfirst.toLowerCase().includes(normalizedQuery) ||
        localized.keywords.some((k) => k.toLowerCase().includes(normalizedQuery)) ||
        raw.title.toLowerCase().includes(normalizedQuery) ||
        raw.standfirst.toLowerCase().includes(normalizedQuery) ||
        raw.keywords.some((k) => k.toLowerCase().includes(normalizedQuery)) ||
        fr.title.toLowerCase().includes(normalizedQuery) ||
        fr.keywords.some((k) => k.toLowerCase().includes(normalizedQuery)) ||
        raw.sources.some(
          (s) =>
            s.author.toLowerCase().includes(normalizedQuery) ||
            s.publication.toLowerCase().includes(normalizedQuery) ||
            s.title.toLowerCase().includes(normalizedQuery)
        )
      );
    });
  }, [localizedArticles, selectedDesk, normalizedQuery]);

  // Front page editorial lead & secondary spotlights (strictly typographic, zero images)
  const showFrontPage = selectedDesk === 'all' && !normalizedQuery;
  const leadEntry =
    localizedArticles.find((e) => e.raw.id === 'soc-00') || localizedArticles[0];
  const secondaryEntries = [
    localizedArticles.find((e) => e.raw.id === 'cul-00') || localizedArticles[0],
    localizedArticles.find((e) => e.raw.id === 'hist-01') || localizedArticles[1],
    localizedArticles.find((e) => e.raw.id === 'sci-04') || localizedArticles[2]
  ];

  // Group filtered articles by desk
  const groupedByCategory = useMemo(() => {
    return ARTICLE_CATEGORIES.map((cat) => ({
      meta: cat,
      entries: filteredEntries.filter((e) => e.raw.category === cat.id)
    })).filter((group) => group.entries.length > 0);
  }, [filteredEntries]);

  return (
    <section
      id="journal"
      className="bg-[var(--bg-canvas)] text-[var(--text-primary)] py-16 sm:py-20 px-6"
      aria-labelledby="journal-masthead"
    >
      <div className="max-w-7xl mx-auto">
        {/* Masthead matched cleanly to the site color system */}
        <header className="border-t-2 border-b border-[var(--accent)] pt-6 pb-5 mb-10">
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[var(--text-muted)] pb-4 border-b border-[var(--border-subtle)]">
            <span>
              {isFr
                ? 'CARNET DE RECHERCHES & FACT-CHECKING · IMAGES D’ARCHIVES · EN / FR'
                : 'RESEARCH & FACT-CHECKING NOTEBOOK · ARCHIVAL IMAGES · EN / FR'}
            </span>
            <span className="font-semibold text-[var(--accent)]">
              ETHIXAIM.com
            </span>
            <span className="tabular-nums">
              {ALL_ARTICLES.length}{' '}
              {isFr ? 'DOSSIERS SOURCÉS & ILLUSTRÉS' : 'VERIFIED ILLUSTRATED FILES'}
            </span>
          </div>

          <div className="py-7 text-center">
            <h2
              id="journal-masthead"
              className="editorial-headline text-4xl sm:text-6xl font-bold tracking-tight text-[var(--text-strong)] mb-4"
            >
              {isFr ? 'Le Journal ETHIXAIM' : 'The ETHIXAIM Chronicle'}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-3xl mx-auto leading-relaxed">
              {isFr
                ? 'Le fact-checking, c’est mon truc : vérifier les idées reçues et remonter aux sources fiables. En toute transparence, ces articles sont un mélange entre l’IA, mes propres connaissances et mes recherches, et les photographies que vous trouverez dans ces dossiers sont des documents historiques très connus issus de sources fiables. En revanche, mes 103 photographies de la galerie sont entièrement les miennes (les poèmes qui les accompagnent sont générés par l’IA ; mes propres poèmes écrits chez moi seront publiés bientôt).'
                : 'Fact-checking is my thing: testing common myths and tracing claims back to reliable sources. In full transparency, these articles are a blend of AI and my own knowledge and research, and the photographs you will find here are well-known historical documents from reliable sources. My 103 photographs in the gallery, however, are entirely my own (the poems paired with them are AI-generated; I will publish my own personal poetry soon).'}
            </p>
          </div>

          {/* Desk Filter Ribbon & Live Search */}
          <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div
              className="flex flex-wrap items-center gap-1.5"
              role="tablist"
              aria-label={isFr ? 'Rubriques du journal' : 'Newspaper Desks'}
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedDesk === 'all'}
                onClick={() => setSelectedDesk('all')}
                className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums border ${
                  selectedDesk === 'all'
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] font-semibold'
                    : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--accent)]'
                }`}
              >
                {isFr ? `Tous (${ALL_ARTICLES.length})` : `All (${ALL_ARTICLES.length})`}
              </button>
              {ARTICLE_CATEGORIES.map((cat) => {
                const count = ARTICLES_BY_CATEGORY[cat.id].length;
                const active = selectedDesk === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedDesk(cat.id)}
                    className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums border ${
                      active
                        ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] font-semibold'
                        : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--accent)]'
                    }`}
                  >
                    {isFr ? cat.deskLabelFr : cat.deskLabelEn} ({count})
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  isFr
                    ? 'Chercher un sujet, un titre, une source…'
                    : 'Search title, topic, or source…'
                }
                aria-label={isFr ? 'Rechercher un article' : 'Search articles'}
                className="w-full pl-9 pr-8 py-2 text-sm bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-strong)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={isFr ? 'Effacer la recherche' : 'Clear search'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-strong)] cursor-pointer"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>
        </header>

        {/* TIER 1 & TIER 2: Pure Typographic Front Page (Zero Images) */}
        {showFrontPage && leadEntry && (
          <div className="mb-16">
            {/* Tier 1: Lead Story + Personal Research Note */}
            <div className="grid lg:grid-cols-12 gap-8 pb-12 border-b border-[var(--border-subtle)] items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-mono uppercase tracking-widest text-[var(--accent)] font-semibold mb-3">
                    {leadEntry.raw.humanWritten
                      ? isFr
                        ? 'À la Une · Article 100 % Humain (Sans IA)'
                        : 'Front Page Lead · 100% Human-Written (No AI)'
                      : isFr
                        ? 'À la Une · Dossier de Recherche'
                        : 'Front Page Lead · Research File'}
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenArticle(leadEntry.raw)}
                    className="text-left group cursor-pointer"
                  >
                    <h3 className="editorial-headline text-3xl sm:text-5xl font-bold text-[var(--text-strong)] group-hover:text-[var(--accent)] transition-colors leading-[1.12] mb-4">
                      {leadEntry.localized.title}
                    </h3>
                  </button>
                  <p className="text-lg text-[var(--text-secondary)] leading-relaxed mb-5">
                    {leadEntry.localized.standfirst}
                  </p>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-6">
                    {leadEntry.localized.lead}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[var(--border-subtle)]">
                  <div className="text-xs font-mono text-[var(--text-muted)] flex items-center gap-2 tabular-nums">
                    <span>{isFr ? 'Par EthixAIM' : 'By EthixAIM'}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadEntry.localized.readTimeMinutes} min</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {leadEntry.localized.sources.length}{' '}
                      {isFr ? 'sources vérifiées' : 'verified sources'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenArticle(leadEntry.raw)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {isFr ? 'Lire l’enquête complète' : 'Read Full Story'}
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              </div>

              {/* Pure Typographic Editorial Note (replaces image slot) */}
              <aside className="lg:col-span-5 p-7 bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-[var(--border-subtle)]">
                    <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[var(--accent)]">
                      <BookOpen size={14} />
                      {isFr ? 'Note de démarche' : 'Editorial Approach'}
                    </span>
                    <span className="text-xs font-mono text-[var(--text-muted)] tabular-nums">
                      {ALL_ARTICLES.length} {isFr ? 'images d’archives & textes' : 'archival images & files'}
                    </span>
                  </div>

                  <h3 className="editorial-headline text-2xl font-bold text-[var(--text-strong)] mb-4">
                    {isFr
                      ? 'Fact-checking, transparence & pouvoir de la connaissance'
                      : 'Fact-Checking, Honesty & The Power of Knowledge'}
                  </h3>

                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
                    {isFr
                      ? 'Je tiens à être totalement honnête : les dossiers de ce journal sont un mélange entre l’IA, mes connaissances et mes recherches, illustrés par des documents historiques très connus issus de sources fiables. En revanche, mes 103 photographies de la galerie et mes essais portant la mention « 100 % Humain (Sans IA) » sont entièrement les miens. Quant aux poèmes associés aux photos, ils proviennent de l’IA — j’écris aussi des poèmes chez moi de temps en temps et je les partagerai bientôt.'
                      : 'I want to be completely honest: the research files in this journal are a blend of AI, my own knowledge, and personal research, illustrated with famous historical documents from reliable sources. By contrast, my 103 photographs in the gallery and my essays marked “100% Human (No AI)” are 100% my own. The poems paired with the photos are AI-generated—I also write poems at home from time to time and will share my own soon.'}
                  </p>

                  <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                    {isFr
                      ? `Expliquer des faits historiques vérifiés, regarder le présent avec lucidité et se tourner vers l’avenir : travailler sur ces ${ALL_ARTICLES.length} dossiers m’a permis de me documenter, de m’éduquer et de voir des millions de possibilités s’ouvrir grâce au pouvoir de la connaissance.`
                      : `Explaining verified historical facts, looking clearly at the present, and turning toward the future: working across these ${ALL_ARTICLES.length} files helped me document, educate myself, and see millions of possibilities open up through the power of knowledge.`}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] grid grid-cols-3 gap-3 text-center">
                  <div>
                    <p className="font-mono text-xl font-bold text-[var(--accent)] tabular-nums">
                      {ALL_ARTICLES.length}
                    </p>
                    <p className="text-[11px] font-mono text-[var(--text-muted)]">
                      {isFr ? 'Articles FR/EN' : 'FR/EN Files'}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-xl font-bold text-[var(--accent)] tabular-nums">
                      06
                    </p>
                    <p className="text-[11px] font-mono text-[var(--text-muted)]">
                      {isFr ? 'Rubriques' : 'Desks'}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-xl font-bold text-[var(--accent)] tabular-nums">
                      100%
                    </p>
                    <p className="text-[11px] font-mono text-[var(--text-muted)]">
                      {isFr ? 'Liens vérifiés' : 'Linked Sources'}
                    </p>
                  </div>
                </div>
              </aside>
            </div>

            {/* Tier 2: Three-Column Pure Text Spotlights */}
            <div className="grid md:grid-cols-3 gap-8 pt-10 pb-12 border-b border-[var(--border-strong)]">
              {secondaryEntries.map(({ raw, localized }, idx) => {
                const cat = getCategoryMeta(raw.category);
                return (
                  <article
                    key={raw.id}
                    className={`flex flex-col justify-between ${
                      idx > 0
                        ? 'md:border-l md:border-[var(--border-subtle)] md:pl-8'
                        : ''
                    }`}
                  >
                    <div>
                      <p className="text-xs font-mono text-[var(--accent)] mb-2 tabular-nums">
                        {isFr ? cat.deskLabelFr : cat.deskLabelEn} ·{' '}
                        {localized.readTimeMinutes} min
                        {raw.humanWritten && (
                          <span className="font-semibold">
                            {' '}
                            · {isFr ? '100 % Humain (Sans IA)' : '100% Human (No AI)'}
                          </span>
                        )}
                      </p>
                      <button
                        type="button"
                        onClick={() => onOpenArticle(raw)}
                        className="text-left group cursor-pointer"
                      >
                        <h3 className="editorial-headline text-xl font-bold text-[var(--text-strong)] group-hover:text-[var(--accent)] transition-colors leading-snug mb-3">
                          {localized.title}
                        </h3>
                      </button>
                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
                        {localized.standfirst}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs text-[var(--text-muted)]">
                      <span className="font-mono tabular-nums">
                        {localized.sources.length}{' '}
                        {isFr ? 'sources vérifiées' : 'verified sources'}
                      </span>
                      <button
                        type="button"
                        onClick={() => onOpenArticle(raw)}
                        className="font-semibold text-[var(--text-strong)] hover:text-[var(--accent)] transition-colors inline-flex items-center gap-1 cursor-pointer"
                      >
                        {isFr ? 'Lire' : 'Read'}
                        <ArrowUpRight size={13} />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* TIER 3: Complete 88-Article Categorized Directory */}
        {filteredEntries.length === 0 ? (
          <div className="py-16 text-center border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <p className="editorial-headline text-xl text-[var(--text-strong)] mb-2">
              {isFr
                ? 'Aucun article ne correspond à cette recherche.'
                : 'No articles match your search.'}
            </p>
            <p className="text-sm text-[var(--text-muted)] mb-5">
              {isFr
                ? 'Essayez un autre mot-clé (ex. ADN, Napoléon, Python, Autisme, Loch Ness).'
                : 'Try another keyword (e.g., DNA, Napoleon, Python, Autism, Loch Ness).'}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedDesk('all');
              }}
              className="px-4 py-2 text-xs font-semibold bg-[var(--accent)] text-[var(--accent-contrast)] cursor-pointer"
            >
              {isFr
                ? `Afficher les ${ALL_ARTICLES.length} articles`
                : `Show All ${ALL_ARTICLES.length} Articles`}
            </button>
          </div>
        ) : (
          <div className="space-y-16">
            {groupedByCategory.map(({ meta, entries }) => (
              <div key={meta.id} className="scroll-mt-24">
                {/* Department Section Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 pb-4 border-b border-[var(--accent)] mb-6">
                  <div>
                    <p className="text-xs font-mono uppercase tracking-widest text-[var(--accent)] font-semibold mb-1">
                      {isFr ? meta.deskLabelFr : meta.deskLabelEn} ·{' '}
                      <span className="tabular-nums">{entries.length}</span>{' '}
                      {isFr ? 'articles' : 'articles'}
                    </p>
                    <h3 className="editorial-headline text-2xl sm:text-3xl font-bold text-[var(--text-strong)]">
                      {isFr ? meta.labelFr : meta.labelEn}
                    </h3>
                  </div>
                  <p className="text-sm text-[var(--text-muted)] max-w-md md:text-right">
                    {isFr ? meta.descriptionFr : meta.descriptionEn}
                  </p>
                </div>

                {/* Newspaper 3-Column Pure Text Index Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
                  {entries.map(({ raw, localized }, index) => (
                    <article
                      key={raw.id}
                      className="pb-6 border-b border-[var(--border-subtle)] flex flex-col justify-between group"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[var(--text-muted)] mb-2 tabular-nums">
                          <span>
                            {String(index + 1).padStart(2, '0')} ·{' '}
                            {localized.editionDate}
                            {raw.humanWritten && (
                              <span className="text-[var(--accent)] font-semibold">
                                {' '}
                                · {isFr ? '100 % Humain' : '100% Human'}
                              </span>
                            )}
                          </span>
                          <span>
                            {localized.readTimeMinutes} min ·{' '}
                            {localized.sources.length} src
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onOpenArticle(raw)}
                          className="text-left w-full cursor-pointer"
                        >
                          <h4 className="editorial-headline text-lg font-bold text-[var(--text-strong)] group-hover:text-[var(--accent)] transition-colors leading-snug mb-2">
                            {localized.title}
                          </h4>
                        </button>
                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-3 line-clamp-3">
                          {localized.standfirst}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-2 text-xs">
                        <span className="text-[var(--text-muted)] truncate max-w-[70%]">
                          {localized.sources[0]?.publication}
                        </span>
                        <button
                          type="button"
                          onClick={() => onOpenArticle(raw)}
                          className="font-semibold text-[var(--accent)] hover:underline underline-offset-4 transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {isFr ? 'Lire' : 'Read'}
                          <ArrowUpRight size={13} />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Editorial Colophon — Verified Clickable Sources */}
        <footer className="mt-16 pt-8 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <p>
            {isFr
              ? 'Publié sur ETHIXAIM.com — un mélange entre l’IA, mes connaissances et mes recherches, illustré par des documents historiques connus issus de sources fiables (mes 103 photographies et mes essais dédiés sont 100 % les miens ; les poèmes actuels sont générés par IA et mes propres poèmes arrivent bientôt).'
              : 'Published on ETHIXAIM.com — a blend of AI, personal knowledge, and verified research illustrated with famous historical documents from reliable sources (my 103 gallery photographs and marked essays are 100% my own; current photo poems are AI-generated and my own poetry is coming soon).'}
          </p>
          <p className="font-mono shrink-0 inline-flex items-center gap-1.5 text-[var(--accent)]">
            <CheckCircle2 size={13} />
            {isFr
              ? 'Sources vérifiées cliquables · Traduction complète FR / EN'
              : 'Verified clickable sources · Full EN / FR translation'}
          </p>
        </footer>
      </div>
    </section>
  );
};
