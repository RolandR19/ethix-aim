import React, { useState } from 'react';
import {
  BookMarked,
  ChevronDown,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Mail
} from 'lucide-react';

interface BooksPageProps {
  lang: 'en' | 'fr';
}

interface FreeBook {
  id: string;
  number: string;
  titleEn: string;
  titleFr: string;
  subtitleEn: string;
  subtitleFr: string;
  descEn: string;
  descFr: string;
  highlightsEn: string[];
  highlightsFr: string[];
  pages: number;
  chaptersEn: string;
  chaptersFr: string;
  pdfPath: string;
  downloadName: string;
}

const FREE_BOOKS: FreeBook[] = [
  {
    id: 'life-of-jesus',
    number: '01',
    titleEn: 'The Life of Jesus: A Journey of Love and Light',
    titleFr: 'The Life of Jesus: A Journey of Love and Light',
    subtitleEn: '50 Short Chapters for Kids & Families',
    subtitleFr: '50 courts chapitres pour enfants et familles (en anglais)',
    descEn:
      'A gentle, accessible retelling of the life and teachings of Jesus across fifty short chapters—from Bethlehem and the Sea of Galilee to the Beatitudes, parables, and Resurrection. Every chapter pairs a clear story with a Bible verse, a short prayer, and a “Did You Know?” note.',
    descFr:
      'Un récit clair et accessible de la vie et des enseignements de Jésus en cinquante courts chapitres — de Bethléem et la mer de Galilée jusqu’aux Béatitudes, aux paraboles et à la Résurrection. Chaque chapitre réunit une histoire simple, un verset, une courte prière et un fait « Did You Know? ».',
    highlightsEn: [
      'Written especially for kids and family reading',
      'Includes Bible verses, prayers, and “Did You Know?” facts',
      'Free to read online, download, and share'
    ],
    highlightsFr: [
      'Écrit spécialement pour les enfants et la lecture en famille',
      'Inclut versets bibliques, prières et faits « Did You Know? »',
      'Gratuit à lire en ligne, télécharger et partager'
    ],
    pages: 34,
    chaptersEn: '50 chapters',
    chaptersFr: '50 chapitres',
    pdfPath: '/assets/aistudio/031151_The_Life_of_Jesus_A_Journey_of_Love_and_Light_1_6983c38c.pdf',
    downloadName: 'EthixAIM-The-Life-of-Jesus-A-Journey-of-Love-and-Light.pdf'
  },
  {
    id: 'prayers-of-christmas',
    number: '02',
    titleEn: 'The Prayers of Christmas',
    titleFr: 'The Prayers of Christmas',
    subtitleEn: 'The Best-Known Prayers of the Season and Their Meaning · From Advent to Candlemas',
    subtitleFr: 'Les prières les plus connues de Noël et leur sens · De l’Avent à la Chandeleur (en anglais)',
    descEn:
      'An illustrated companion exploring fourteen historic prayers of the Christmas season—from the Lord’s Prayer, Magnificat, and Gloria in Excelsis to the O Antiphons, Silent Night, Eastern Church hymns, and the Nunc Dimittis—complete with a seasonal prayer calendar and glossary.',
    descFr:
      'Un guide illustré consacré à quatorze grandes prières historiques du temps de Noël — du Notre Père, du Magnificat et du Gloria in Excelsis aux Antiennes Ô, à Douce Nuit, aux prières des Églises d’Orient et au Nunc Dimittis — accompagné d’un calendrier de prière et d’un glossaire.',
    highlightsEn: [
      '14 illustrated chapters from Advent to Candlemas',
      'Historical background and meaning behind each classic prayer',
      'Includes a Calendar of Christmas Prayer & Glossary'
    ],
    highlightsFr: [
      '14 chapitres illustrés de l’Avent à la Chandeleur',
      'Origine historique et signification de chaque grande prière',
      'Inclut un calendrier de prières de Noël et un glossaire'
    ],
    pages: 65,
    chaptersEn: '14 chapters + glossary',
    chaptersFr: '14 chapitres + glossaire',
    pdfPath: '/assets/aistudio/The_Prayers_of_Christmas_00485607.pdf',
    downloadName: 'EthixAIM-The-Prayers-of-Christmas.pdf'
  }
];

export const BooksPage: React.FC<BooksPageProps> = ({ lang }) => {
  const isFr = lang === 'fr';
  const [thesisExpanded, setThesisExpanded] = useState(false);

  return (
    <section
      className="py-14 sm:py-20 px-4 sm:px-6 bg-[var(--bg-canvas)] text-[var(--text-primary)]"
      aria-labelledby="books-heading"
    >
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Clean Editorial Header */}
        <header className="pb-10 border-b border-[var(--border-subtle)] max-w-3xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-6 h-px bg-[var(--accent)] inline-block" aria-hidden="true" />
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--accent)] inline-flex items-center gap-1.5">
              <BookMarked size={13} />
              {isFr ? 'Livres Gratuits & Mémoire de Master' : 'Free Books & Master’s Thesis'}
            </p>
          </div>

          <h1
            id="books-heading"
            className="editorial-headline text-3xl sm:text-5xl font-bold tracking-tight text-[var(--text-strong)] leading-[1.1] mb-5"
          >
            {isFr ? (
              <>
                Mes livres gratuits{' '}
                <em className="italic font-medium text-[var(--accent)]">&amp; ma thèse de Master.</em>
              </>
            ) : (
              <>
                My free books{' '}
                <em className="italic font-medium text-[var(--accent)]">&amp; Master’s thesis.</em>
              </>
            )}
          </h1>

          <p className="text-base sm:text-[17px] text-[var(--text-secondary)] leading-[1.8]">
            {isFr
              ? 'Voici les livres PDF gratuits que je partage ici ainsi que ma thèse de recherche de Master sur la prévision de performance dans l’industrie du jeu vidéo.'
              : 'Here are the free PDF books shared on this site alongside my Master’s research thesis examining performance forecasting in the video game industry.'}
          </p>
        </header>

        {/* Full Transparency Note: AI-Written PDF Books vs. Original Master's Thesis */}
        <div className="p-5 sm:p-6 bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-2">
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--accent)]">
            {isFr ? 'Transparence sur l’écriture' : 'Transparency on Authorship'}
          </p>
          <p className="text-sm text-[var(--text-secondary)] leading-[1.8]">
            {isFr
              ? 'En toute honnêteté : les livres au format PDF ci-dessous ont été écrits par des IA puis relus par moi — à l’exception bien sûr de ma thèse de recherche de Master, que j’ai réalisée et rédigée moi-même (faire écrire sa thèse de recherche par une IA serait une honte). J’apprends, j’écris déjà de mon côté de temps en temps, et je publierai bientôt mes propres livres écrits entièrement par moi-même.'
              : 'In full honesty: the free PDF books below were written by AI and reviewed by me—except of course for my Master’s research thesis, which is my own genuine academic research (having an AI write a research thesis would be shameful). I am learning, I already write on my own from time to time, and I will soon publish books written entirely by myself.'}
          </p>
        </div>

        {/* Books Catalogue */}
        <div className="space-y-8">
          {FREE_BOOKS.map((book) => (
            <article
              key={book.id}
              className="grid md:grid-cols-12 bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent)] transition-colors overflow-hidden"
            >
              {/* Minimal Literary Cover Plate */}
              <div className="md:col-span-4 p-7 sm:p-8 bg-[var(--bg-canvas)] border-b md:border-b-0 md:border-r border-[var(--border-subtle)] flex flex-col justify-between min-h-[240px]">
                <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-[var(--accent)]">
                  <span>{isFr ? `Livre ${book.number}` : `Book ${book.number}`}</span>
                  <span className="px-2 py-0.5 border border-[var(--accent)] text-[10px]">
                    {isFr ? 'PDF GRATUIT' : 'FREE PDF'}
                  </span>
                </div>

                <div className="my-6 py-5 border-y border-[var(--border-subtle)]">
                  <h2 className="editorial-headline text-2xl font-bold text-[var(--text-strong)] leading-snug">
                    {isFr ? book.titleFr : book.titleEn}
                  </h2>
                  <p className="mt-2 text-xs italic editorial-headline text-[var(--text-muted)]">
                    {isFr
                      ? 'Écrit par IA · Relu par EthixAIM'
                      : 'Written by AI · Reviewed by EthixAIM'}
                  </p>
                </div>

                <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)] tabular-nums">
                  <span className="inline-flex items-center gap-1.5">
                    <FileText size={13} className="text-[var(--accent)]" />
                    {book.pages} pages
                  </span>
                  <span>{isFr ? book.chaptersFr : book.chaptersEn}</span>
                </div>
              </div>

              {/* Description & Free PDF Actions */}
              <div className="md:col-span-8 p-7 sm:p-8 flex flex-col justify-between space-y-6">
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-[var(--accent)] mb-2">
                    {isFr ? book.subtitleFr : book.subtitleEn}
                  </p>
                  <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-[1.8] mb-5">
                    {isFr ? book.descFr : book.descEn}
                  </p>

                  <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--text-primary)]">
                    {(isFr ? book.highlightsFr : book.highlightsEn).map((line, i) => (
                      <li key={i} className="flex items-baseline gap-2.5">
                        <span className="text-[var(--accent)] font-mono text-xs">—</span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-3">
                  <a
                    href={book.pdfPath}
                    download={book.downloadName}
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold text-xs sm:text-sm hover:bg-[var(--accent-hover)] transition-colors"
                  >
                    <Download size={15} />
                    <span>{isFr ? 'Télécharger le PDF gratuit' : 'Download Free PDF'}</span>
                  </a>
                  <a
                    href={book.pdfPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-3 border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-strong)] hover:border-[var(--accent)] hover:text-[var(--accent)] font-medium text-xs sm:text-sm transition-colors"
                  >
                    <ExternalLink size={14} />
                    <span>{isFr ? 'Lire le PDF' : 'Read PDF'}</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Anonymized Master's Thesis (Zero Personal Names, Zero School Names) */}
        <article
          id="masters-thesis"
          className="bg-[var(--bg-surface)] border border-[var(--border-strong)] overflow-hidden"
          aria-labelledby="thesis-heading"
        >
          <div className="p-7 sm:p-9 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--border-subtle)]">
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--accent)] inline-flex items-center gap-1.5">
                <GraduationCap size={14} />
                {isFr ? 'Thèse de Master · 2025' : 'Master’s Thesis · 2025'}
              </p>
              <span className="text-[11px] font-mono text-[var(--text-muted)]">
                {isFr
                  ? 'Auteur : EthixAIM (anonymisé · Recherche personnelle, non écrite par IA)'
                  : 'Author: EthixAIM (anonymized · Original Research, Not AI-Written)'}
              </span>
            </div>

            <div>
              <h2
                id="thesis-heading"
                className="editorial-headline text-2xl sm:text-3xl font-bold text-[var(--text-strong)] leading-snug mb-3"
              >
                Leveraging AI for Performance Forecasting in Video Games: An Analysis of the Causal Impact of Marketing Expenditures, Budget Size, and Key Performance Indicators on Game Success
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-[1.8]">
                {isFr
                  ? 'Rédigée dans le cadre de mon Master, cette thèse propose un cadre méthodologique analysant comment les modèles prédictifs (LSTM, Prophet, SARIMA, Marketing Mix Modeling, simulations de Monte Carlo et optimisation bayésienne) relient dépenses marketing, taille de budget et KPIs (DAU, MAU, rétention, ARPU, LTV, CAC, churn) pour anticiper le succès d’un jeu vidéo, tout en confrontant ces outils aux inquiétudes éthiques des joueurs et des studios.'
                  : 'Written for my Master’s degree, this thesis develops a methodological framework studying how predictive models (LSTM, Prophet, SARIMA, Marketing Mix Modeling, Monte Carlo simulations, and Bayesian optimization) connect marketing expenditures, budget allocation, and core KPIs (DAU, MAU, retention, ARPU, LTV, CAC, churn) to forecast game performance—while examining ethical concerns and industry perceptions.'}
              </p>
            </div>

            {/* Key Findings Strip */}
            <div className="grid sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 bg-[var(--bg-canvas)] border border-[var(--border-subtle)]">
                <p className="font-mono text-xs text-[var(--accent)] mb-1">
                  {isFr ? 'Sondages joueurs' : 'Player Polls'}
                </p>
                <p className="editorial-headline text-2xl font-bold text-[var(--text-strong)]">
                  79% – 80%
                </p>
                <p className="text-xs text-[var(--text-muted)] mt-1 leading-relaxed">
                  {isFr
                    ? 'Sceptiques face à l’IA créative et à son impact sur l’expérience de jeu.'
                    : 'Skeptical of AI improving gameplay or making creative decisions.'}
                </p>
              </div>
              <div className="p-4 bg-[var(--bg-canvas)] border border-[var(--border-subtle)]">
                <p className="font-mono text-xs text-[var(--accent)] mb-1">
                  {isFr ? 'Enquête développeurs' : 'Developer Survey'}
                </p>
                <p className="editorial-headline text-2xl font-bold text-[var(--text-strong)]">
                  40% vs 60%
                </p>
                <p className="text-xs text-[var(--text-muted)] mt-1 leading-relaxed">
                  {isFr
                    ? '40 % utilisent des outils IA (61 % issus de petits studios indépendants).'
                    : '40% use AI tools in game creation (61% from indie studios).'}
                </p>
              </div>
              <div className="p-4 bg-[var(--bg-canvas)] border border-[var(--border-subtle)]">
                <p className="font-mono text-xs text-[var(--accent)] mb-1">
                  {isFr ? 'Échantillon terrain' : 'Industry Dataset'}
                </p>
                <p className="editorial-headline text-2xl font-bold text-[var(--text-strong)]">
                  316 {isFr ? 'pros' : 'pros'}
                </p>
                <p className="text-xs text-[var(--text-muted)] mt-1 leading-relaxed">
                  {isFr
                    ? 'Développeurs, game designers, artistes & producteurs analysés + études de cas.'
                    : 'Developers, game designers, artists & producers analyzed alongside studio case studies.'}
                </p>
              </div>
            </div>

            {/* Direct Free PDF Actions + Expandable Summary */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="/assets/aistudio/EthixAIM_Masters_Thesis.pdf"
                download="EthixAIM-Masters-Thesis-Video-Game-Forecasting.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold text-xs sm:text-sm hover:bg-[var(--accent-hover)] transition-colors"
              >
                <Download size={15} />
                <span>{isFr ? 'Télécharger la thèse (PDF gratuit · 30 pages)' : 'Download Thesis (Free PDF · 30 pages)'}</span>
              </a>
              <a
                href="/assets/aistudio/EthixAIM_Masters_Thesis.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-strong)] hover:border-[var(--accent)] hover:text-[var(--accent)] font-medium text-xs sm:text-sm transition-colors"
              >
                <ExternalLink size={14} />
                <span>{isFr ? 'Lire le PDF' : 'Read PDF'}</span>
              </a>
              <button
                type="button"
                onClick={() => setThesisExpanded((prev) => !prev)}
                aria-expanded={thesisExpanded}
                className="inline-flex items-center gap-2 px-4 py-3 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] text-xs sm:text-sm font-medium transition-colors cursor-pointer"
              >
                <span>
                  {thesisExpanded
                    ? isFr
                      ? 'Masquer le résumé'
                      : 'Hide Summary'
                    : isFr
                      ? 'Lire le résumé détaillé'
                      : 'Read Detailed Summary'}
                </span>
                <ChevronDown
                  size={15}
                  className={`transition-transform duration-200 ${thesisExpanded ? 'rotate-180' : ''}`}
                />
              </button>
            </div>

            {thesisExpanded && (
              <div className="mt-2 pt-6 border-t border-[var(--border-subtle)] space-y-6 text-sm text-[var(--text-secondary)] leading-[1.8]">
                <div>
                  <h3 className="editorial-headline text-lg font-bold text-[var(--text-strong)] mb-2">
                    {isFr ? '1. Problématique & Objectifs' : '1. Research Question & Objectives'}
                  </h3>
                  <p>
                    {isFr
                      ? 'Comment les studios de jeux vidéo peuvent-ils exploiter la modélisation prédictive pour estimer les performances d’un jeu à partir des dépenses marketing, de la taille du budget et des indicateurs clés de performance ? L’étude compare les méthodes classiques statiques (régression linéaire, ARIMA) aux approches dynamiques (LSTM, Facebook Prophet, SARIMA, Marketing Mix Modeling, simulations de Monte Carlo et optimisation bayésienne).'
                      : 'How can game developers effectively forecast video game performance from marketing expenditures, budget size, and key performance metrics? The study compares traditional static approaches (linear regression, ARIMA) against dynamic forecasting methods (LSTM, Facebook Prophet, SARIMA, Marketing Mix Modeling, Monte Carlo simulations, and Bayesian optimization).'}
                  </p>
                </div>

                <div>
                  <h3 className="editorial-headline text-lg font-bold text-[var(--text-strong)] mb-2">
                    {isFr ? '2. Enquête empirique & Études de cas' : '2. Empirical Research & Industry Case Studies'}
                  </h3>
                  <p className="mb-3">
                    {isFr
                      ? 'La partie empirique croise des sondages quantitatifs auprès des joueurs et des créateurs, des échanges qualitatifs sur Reddit (r/gamers et r/gamedev), un entretien semi-directif approfondi avec un Game Designer et trois études de cas sectorielles :'
                      : 'The empirical phase combines quantitative player and developer polls, qualitative forum discussions (r/gamers and r/gamedev), an in-depth semi-structured interview with a Game Designer, and three industry case studies:'}
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-[var(--text-primary)]">
                    <li className="flex items-baseline gap-2.5">
                      <span className="text-[var(--accent)] font-mono text-xs">—</span>
                      <span>
                        <strong>miHoYo (Genshin Impact)</strong> :{' '}
                        {isFr
                          ? 'réallocation dynamique des budgets marketing par région et A/B testing des formats publicitaires.'
                          : 'regional release optimization and dynamic ad-budget reallocation through automated A/B testing.'}
                      </span>
                    </li>
                    <li className="flex items-baseline gap-2.5">
                      <span className="text-[var(--accent)] font-mono text-xs">—</span>
                      <span>
                        <strong>CD Projekt (Cyberpunk 2077)</strong> :{' '}
                        {isFr
                          ? 'continuité vocale, rétention des joueurs et débats éthiques sur le consentement des comédiens.'
                          : 'voice continuity modeling, churn reduction, and ethical debates around actor consent.'}
                      </span>
                    </li>
                    <li className="flex items-baseline gap-2.5">
                      <span className="text-[var(--accent)] font-mono text-xs">—</span>
                      <span>
                        <strong>Microsoft (Muse)</strong> :{' '}
                        {isFr
                          ? 'prototypage d’environnements 3D et réallocation des ressources vers la production et le marketing.'
                          : '3D scene prototyping and studio resource reallocation between design and marketing.'}
                      </span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="editorial-headline text-lg font-bold text-[var(--text-strong)] mb-2">
                    {isFr ? '3. Limites, Éthique & Conclusion' : '3. Limitations, Ethics & Conclusion'}
                  </h3>
                  <p>
                    {isFr
                      ? 'La thèse conclut sur un paradoxe fort : si les outils prédictifs aident les studios à survivre à des coupes budgétaires et à mieux piloter les KPIs (rétention D1/D7/D30, LTV, CAC, churn), la majorité des joueurs et de nombreux artisans du jeu vidéo rejettent l’IA générative lorsqu’elle remplace la sensibilité humaine. Les principaux défis restent l’accès aux données ouvertes pour les studios indépendants, la conformité RGPD et la nécessité d’une approche équilibrée où l’humain reste au centre.'
                      : 'The thesis highlights a clear paradox: while predictive models help studios survive budget cuts and manage KPIs (D1/D7/D30 retention, LTV, CAC, churn), most players and many craft-driven developers push back against generative tools that bypass human creativity. Key open gaps remain public datasets for indie studios, GDPR data governance, and keeping a balanced human-in-the-loop standard.'}
                  </p>
                </div>
              </div>
            )}
          </div>
        </article>

        {/* Culinary & Cultural Site Created by EthixAIM */}
        <article className="p-7 sm:p-8 bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent)] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--accent)] mb-2">
              {isFr ? 'Site créé par EthixAIM · Culture & Cuisine' : 'Website Created by EthixAIM · Culture & Food'}
            </p>
            <h2 className="editorial-headline text-2xl font-bold text-[var(--text-strong)] mb-2">
              {isFr
                ? 'European Most Known Recipes — Cuisine Européenne'
                : 'European Most Known Recipes — Cooking European Food'}
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {isFr
                ? 'Un site que j’ai créé pour partager les recettes européennes les plus célèbres et découvrir la culture à travers la cuisine.'
                : 'A website I created to share Europe’s most well-known traditional recipes and explore culture through food.'}
            </p>
          </div>
          <a
            href="https://sites.google.com/view/europeanmostknownrecipes/cooking-european-food"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold text-xs sm:text-sm hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
          >
            <span>{isFr ? 'Visiter le site' : 'Visit Website'}</span>
            <ExternalLink size={14} />
          </a>
        </article>

        {/* Simple Contact Line */}
        <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-[var(--text-muted)]">
          <p>
            {isFr
              ? 'Une question sur mes livres ou ma thèse de Master ? Écrivez-moi directement :'
              : 'Have a question on my books or Master’s thesis? Write to me directly:'}
          </p>
          <a
            href="mailto:ethixaimml@gmail.com"
            className="inline-flex items-center gap-2 font-mono text-[var(--accent)] hover:underline underline-offset-4"
          >
            <Mail size={14} />
            <span>ethixaimml@gmail.com</span>
          </a>
        </div>
      </div>
    </section>
  );
};
