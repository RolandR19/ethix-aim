import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Camera,
  CheckCircle2,
  Feather,
  Globe,
  Lock,
  Mail,
  ShieldCheck,
  Target,
  Trees
} from 'lucide-react';
import { EXPEDITION_STOPS } from '../data/expeditions';

export interface MaskedCompanySegment {
  visible: string;
  blurredMask: string;
}

export interface CareerSummaryItem {
  roleFr: string;
  roleEn: string;
  date: string;
  summaryFr: string;
  summaryEn: string;
  companySegments: MaskedCompanySegment[];
}

interface EducationSummaryItem {
  degreeFr: string;
  degreeEn: string;
  date: string;
  schoolSegments: MaskedCompanySegment[];
}

interface RolandStoryCvPageProps {
  lang: 'en' | 'fr';
  photoCount: number;
  careerSummary: CareerSummaryItem[];
  onBackHome: () => void;
  onNavigate: (page: 'map' | 'gallery' | 'journal' | 'books') => void;
}

const EDUCATION_SUMMARY: EducationSummaryItem[] = [
  {
    degreeFr: 'MSc Digital Business & IA',
    degreeEn: 'MSc Digital Business & AI',
    date: '2023 – 2025',
    schoolSegments: [
      { visible: 'SK', blurredMask: 'xxxxxxxxxxxx' },
      { visible: 'NC', blurredMask: 'xxxxxxx' }
    ]
  },
  {
    degreeFr: 'Bachelor of Commerce',
    degreeEn: 'Bachelor of Commerce',
    date: '2022 – 2023',
    schoolSegments: [{ visible: 'KE', blurredMask: 'xxxxxxxxxxxx' }]
  },
  {
    degreeFr: 'BTS Commerce International',
    degreeEn: 'BTS International Trade',
    date: '2020 – 2022',
    schoolSegments: [{ visible: 'Lyc', blurredMask: 'xxxxxxxxx' }]
  },
  {
    degreeFr: 'Bac STMG Mercatique',
    degreeEn: 'Bac STMG Marketing',
    date: '2018 – 2020',
    schoolSegments: [{ visible: 'Lyc', blurredMask: 'xxxxxxxxx' }]
  }
];

const MaskedNameInline: React.FC<{
  segments: MaskedCompanySegment[];
  isFr: boolean;
}> = ({ segments, isFr }) => (
  <span
    className="inline-flex flex-wrap items-baseline gap-x-1.5 text-xs font-medium text-[var(--accent)]"
    title={
      isFr
        ? 'Nom partiellement flouté pour préserver la confidentialité'
        : 'Partially blurred for privacy'
    }
  >
    {segments.map((seg, i) => (
      <React.Fragment key={i}>
        <span className="inline-flex items-baseline">
          <span>{seg.visible}</span>
          <span aria-hidden="true" className="privacy-blur-segment">
            {seg.blurredMask}
          </span>
        </span>
        {i < segments.length - 1 && (
          <span className="text-[var(--text-muted)]" aria-hidden="true">
            /
          </span>
        )}
      </React.Fragment>
    ))}
  </span>
);

export const RolandStoryCvPage: React.FC<RolandStoryCvPageProps> = ({
  lang,
  photoCount,
  careerSummary,
  onBackHome,
  onNavigate
}) => {
  const isFr = lang === 'fr';

  const pursuits: Array<{
    num: string;
    icon: React.ComponentType<{ size?: number; className?: string }>;
    titleEn: string;
    titleFr: string;
    proseEn: string;
    proseFr: string;
    page: 'map' | 'gallery' | 'journal' | 'books';
    linkEn: string;
    linkFr: string;
  }> = [
    {
      num: '01',
      icon: Globe,
      titleEn: 'Circle the Earth with Open Eyes',
      titleFr: 'Faire le tour du monde les yeux ouverts',
      proseEn: `${EXPEDITION_STOPS.length} places already walked across five continents—choosing real encounter over haste.`,
      proseFr: `${EXPEDITION_STOPS.length} lieux déjà foulés sur cinq continents, en préférant toujours la rencontre vraie à la vitesse.`,
      page: 'map',
      linkEn: 'World Map',
      linkFr: 'Carte du Monde'
    },
    {
      num: '02',
      icon: Camera,
      titleEn: 'Grow into a Truer Photographer',
      titleFr: 'Devenir un photographe plus juste',
      proseEn: `${photoCount} original photographs gathered along the way—learning patience, discipline in framing, and honesty before every subject.`,
      proseFr: `${photoCount} photographies originales recueillies en chemin : apprendre la patience, la rigueur du cadre et la sincérité du regard.`,
      page: 'gallery',
      linkEn: 'Photos',
      linkFr: 'Photos'
    },
    {
      num: '03',
      icon: Trees,
      titleEn: 'Listen More Deeply to Nature',
      titleFr: 'Comprendre la nature de plus près',
      proseEn:
        'Reading weather on a ridge, observing wildlife with respect, and learning from living ecosystems firsthand.',
      proseFr:
        'Lire le temps sur une crête, observer la faune avec respect et apprendre du vivant directement sur le terrain.',
      page: 'gallery',
      linkEn: 'Nature Frames & Facts',
      linkFr: 'Nature & Faits réels'
    },
    {
      num: '04',
      icon: BookOpen,
      titleEn: 'Fact-Check Culture, Science & Truth',
      titleFr: 'Fact-checker la culture, la science et la vérité',
      proseEn:
        'Fact-checking is my thing: verifying claims, sharing sourced articles, making human documentaries without AI, and separating myth from reality across every topic that shapes our world.',
      proseFr:
        'Le fact-checking, c’est mon truc : vérifier les affirmations, partager des dossiers sourcés, réaliser des documentaires sans IA et séparer les mythes du réel.',
      page: 'journal',
      linkEn: 'Journal',
      linkFr: 'Journal'
    }
  ];

  return (
    <article className="bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Quiet Top Return Bar */}
      <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/70">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs font-mono text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>{isFr ? 'Retourner sur EthixAIM' : 'Return to EthixAIM'}</span>
          </button>
          <span className="text-[11px] font-mono text-[var(--text-muted)]">
            {isFr ? 'Histoire & CV · EthixAIM' : 'Story & CV · EthixAIM'}
          </span>
        </div>
      </div>

      {/* CHAPTER I — I GO BY ETHIXAIM + WHY THE NAME */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 editorial-hero-glow border-b border-[var(--border-subtle)]">
        <div className="max-w-4xl mx-auto space-y-10">
          <div className="max-w-3xl">
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-[var(--accent)] inline-flex items-center gap-2 mb-4">
              <Feather size={13} />
              {isFr ? 'Chapitre I · À propos' : 'Chapter I · Personal Note'}
            </p>

            <h1 className="editorial-headline text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--text-strong)] leading-[1.08] mb-6">
              {isFr ? (
                <>
                  Je me fais appeler{' '}
                  <em className="italic font-medium text-[var(--accent)]">EthixAIM</em>.
                </>
              ) : (
                <>
                  I go by{' '}
                  <em className="italic font-medium text-[var(--accent)]">EthixAIM</em>.
                </>
              )}
            </h1>

            <div className="space-y-4 text-base sm:text-[17px] text-[var(--text-secondary)] leading-[1.82]">
              <p className="editorial-dropcap">
                {isFr
                  ? 'Après en avoir eu assez d’une vie tracée d’avance et de ses routines sans horizon, j’ai pris une décision simple : me lancer, voyager et documenter mes aventures ainsi que tout ce que j’aime dans ce monde qui m’entoure.'
                  : 'Having grown tired of a predetermined life and windowless routines, I made a clear choice: to step out, travel, and document my journeys, my adventures, and all the living things I love around me.'}
              </p>
              <p>
                {isFr
                  ? 'Le fact-checking, c’est mon truc : vérifier les faits, croiser les sources et démontrer ce qui est vrai avec honnêteté. Je me proclame vulgarisateur solo — entre photographie, fact-checking, documentaires faits sans IA et dossiers sourcés — tout en sachant avec humilité qu’avant de revendiquer ces métiers, il faut d’abord être reconnu. Mon rêve est de travailler un jour pour National Geographic ou un équivalent.'
                  : 'Fact-checking is my thing: verifying claims, cross-checking sources, and showing what is real with complete honesty. I call myself a solo popularizer—working across photography, fact-checking, human-made documentaries without AI, and sourced dossiers—knowing with humility that before claiming those titles as a profession, one must first earn recognition. My dream is to one day work for National Geographic or an equivalent.'}
              </p>
            </div>
          </div>

          {/* Why EthixAIM? — Concise 2-Part Explanation */}
          <div className="p-6 sm:p-7 bg-[var(--bg-surface)] border border-[var(--border-strong)]">
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--accent)] mb-2">
              {isFr ? 'Pourquoi ce nom ?' : 'Why the Name?'}
            </p>
            <h2 className="editorial-headline text-2xl sm:text-3xl font-bold text-[var(--text-strong)] mb-5">
              {isFr ? 'Pourquoi « EthixAIM » ?' : 'Why “EthixAIM”?'}
            </h2>
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <span className="font-mono text-xs font-bold text-[var(--accent)] pt-0.5 w-12 shrink-0">
                  ETHIX
                </span>
                <div>
                  <p className="editorial-headline text-base font-bold text-[var(--text-strong)] flex items-center gap-1.5 mb-1">
                    <ShieldCheck size={14} className="text-[var(--accent)] shrink-0" />
                    <span>{isFr ? 'Éthique & Vérité' : 'Ethics & Truth'}</span>
                  </p>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {isFr
                      ? 'Faire du fact-checking une règle de vie : vérifier les faits, citer ses sources et dire avec une transparence totale ce qui vient de moi et ce qui vient de l’IA.'
                      : 'Make fact-checking a daily standard: verify the facts, cite reliable sources, and be completely honest about what comes from my own hand and what uses AI.'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="font-mono text-xs font-bold text-[var(--accent)] pt-0.5 w-12 shrink-0">
                  AIM
                </span>
                <div>
                  <p className="editorial-headline text-base font-bold text-[var(--text-strong)] flex items-center gap-1.5 mb-1">
                    <Target size={14} className="text-[var(--accent)] shrink-0" />
                    <span>{isFr ? 'Cap & Exigence' : 'Purpose & Aim'}</span>
                  </p>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {isFr
                      ? 'Regarder ce qui est vrai dans le passé, observer le présent et se tourner vers l’avenir : documenter, s’éduquer et ouvrir des millions de possibilités en progressant chaque jour.'
                      : 'Look honestly at what is true in the past, observe the present, and turn toward the future—documenting, educating ourselves, and opening millions of possibilities while growing every day.'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="mailto:ethixaimml@gmail.com"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold text-xs sm:text-sm hover:bg-[var(--accent-hover)] transition-colors"
            >
              <Mail size={15} />
              <span>ethixaimml@gmail.com</span>
            </a>
            <span className="text-xs italic editorial-headline text-[var(--text-muted)]">
              {isFr
                ? '— Écrivez-moi librement, chaque lettre trouve sa réponse.'
                : '— Write freely; every thoughtful letter finds a reply.'}
            </span>
          </div>
        </div>
      </section>

      {/* CHAPTER II — MY GOALS (SIMPLIFIED: BODY & MIND + ACCOMPLISHED) */}
      <section
        className="py-14 sm:py-18 px-4 sm:px-6 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)]"
        aria-labelledby="best-version-heading"
      >
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="max-w-3xl">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--accent)] inline-flex items-center gap-2 mb-3">
              <Target size={13} />
              {isFr ? 'Chapitre II · Mes Objectifs' : 'Chapter II · My Goals'}
            </p>
            <h2
              id="best-version-heading"
              className="editorial-headline text-3xl sm:text-4xl font-bold text-[var(--text-strong)] leading-[1.12] mb-4"
            >
              {isFr
                ? 'Devenir le meilleur de moi-même, de corps et d’esprit.'
                : 'Becoming the Best Version of Myself — in Body and Mind.'}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-[1.8]">
              {isFr
                ? 'Mes voyages ne sont jamais de simples promenades : chacun porte un défi physique, une exigence intérieure et une promesse de progrès.'
                : 'My journeys are never passive sightseeing: each carries an athletic challenge, an inward standard, and a quiet vow to grow.'}
            </p>
          </div>

          {/* Concise Accomplished & Active Foundations Strip */}
          <div className="p-6 bg-[var(--bg-canvas)] border border-[var(--accent)]">
            <p className="text-[11px] font-mono uppercase tracking-widest text-[var(--accent)] inline-flex items-center gap-1.5 mb-3">
              <CheckCircle2 size={13} />
              {isFr ? 'Ce que j’ai accompli & pratique' : 'What I Have Accomplished & Practice'}
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="flex items-start gap-2.5">
                <Award size={18} className="text-[var(--accent)] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-[var(--text-strong)]">
                    {isFr ? '3× Champion d’Afrique du Sud' : '3× South African Champion'}
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">Taekwondo</p>
                </div>
              </div>
              <div>
                <p className="text-sm font-bold text-[var(--text-strong)]">
                  {isFr ? 'Alpinisme' : 'Mountaineering'}
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  {isFr ? 'Sommets, crêtes & endurance' : 'Summits, ridges & endurance'}
                </p>
              </div>
              <div>
                <p className="text-sm font-bold text-[var(--text-strong)]">
                  {isFr ? 'Autres sports' : 'Other Sports'}
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  {isFr ? 'Discipline physique continue' : 'Ongoing physical challenges'}
                </p>
              </div>
              <div>
                <p className="text-sm font-bold text-[var(--text-strong)]">
                  {isFr ? 'Parler plusieurs langues' : 'Speaking Languages'}
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  {isFr ? 'FR · EN · ES & bases PL / ZH' : 'FR · EN · ES & PL / ZH basics'}
                </p>
              </div>
            </div>
          </div>

          {/* 4 Remaining Core Pursuits (2x2 Clean Grid) */}
          <div className="grid sm:grid-cols-2 gap-5">
            {pursuits.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.num}
                  className="p-6 bg-[var(--bg-canvas)] border border-[var(--border-subtle)] hover:border-[var(--accent)] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-[var(--border-subtle)]">
                      <span className="font-mono text-xs text-[var(--accent)] tabular-nums">
                        {item.num}
                      </span>
                      <Icon size={15} className="text-[var(--text-muted)]" />
                    </div>
                    <h3 className="editorial-headline text-lg font-bold text-[var(--text-strong)] mb-2 leading-snug">
                      {isFr ? item.titleFr : item.titleEn}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      {isFr ? item.proseFr : item.proseEn}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-[var(--border-subtle)]">
                    <button
                      type="button"
                      onClick={() => onNavigate(item.page)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent)] hover:underline underline-offset-4 cursor-pointer"
                    >
                      <span>{isFr ? item.linkFr : item.linkEn}</span>
                      <ArrowRight size={12} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CHAPTER III — SUMMARIZED PRIVACY-MASKED CV (EMPLOYERS & SCHOOLS BLURRED, NO CARITAS) */}
      <section
        className="py-14 sm:py-18 px-4 sm:px-6 bg-[var(--bg-canvas)]"
        aria-labelledby="roland-cv-heading"
      >
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-7 mb-8 border-b border-[var(--border-subtle)]">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--accent)] mb-2">
                {isFr ? 'Chapitre III · CV Résumé' : 'Chapter III · Summarized CV'}
              </p>
              <h2
                id="roland-cv-heading"
                className="editorial-headline text-3xl sm:text-4xl font-bold text-[var(--text-strong)]"
              >
                {isFr ? 'Le parcours avant la route' : 'The Path Before the Road'}
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 text-xs text-[var(--text-muted)] px-3.5 py-2 bg-[var(--bg-surface)] border border-[var(--border-subtle)] shrink-0">
              <Lock size={13} className="text-[var(--accent)] shrink-0" />
              <span>
                {isFr
                  ? 'Entreprises & écoles partiellement floutées'
                  : 'Employers & schools partially blurred'}
              </span>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-7 items-start">
            {/* Left: Concise Privacy-Masked Experiences */}
            <div className="lg:col-span-7 bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6">
              <h3 className="editorial-headline text-xl font-bold text-[var(--text-strong)] pb-3 mb-2 border-b border-[var(--border-subtle)]">
                {isFr ? 'Expériences choisies' : 'Selected Experience'}
              </h3>
              <div className="divide-y divide-[var(--border-subtle)]">
                {careerSummary.map((exp, i) => (
                  <div key={i} className="py-3.5 first:pt-2 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                        <h4 className="text-sm font-bold text-[var(--text-strong)]">
                          {isFr ? exp.roleFr : exp.roleEn}
                        </h4>
                        <MaskedNameInline segments={exp.companySegments} isFr={isFr} />
                      </div>
                      <span className="text-[11px] font-mono text-[var(--text-muted)] shrink-0 tabular-nums">
                        {exp.date}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      {isFr ? exp.summaryFr : exp.summaryEn}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Blurred Education & Languages */}
            <div className="lg:col-span-5 space-y-5">
              <div className="p-6 bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                <h3 className="editorial-headline text-lg font-bold text-[var(--text-strong)] mb-4">
                  {isFr ? 'Formation' : 'Education'}
                </h3>
                <div className="space-y-3.5">
                  {EDUCATION_SUMMARY.map((edu, i) => (
                    <div
                      key={i}
                      className="pb-3 border-b border-[var(--border-subtle)] last:border-0 last:pb-0"
                    >
                      <div className="flex items-baseline justify-between gap-2 mb-0.5">
                        <h4 className="font-semibold text-[var(--text-strong)] text-sm">
                          {isFr ? edu.degreeFr : edu.degreeEn}
                        </h4>
                        <span className="text-[11px] font-mono text-[var(--accent)] shrink-0 tabular-nums">
                          {edu.date}
                        </span>
                      </div>
                      <MaskedNameInline segments={edu.schoolSegments} isFr={isFr} />
                      {i === 0 && (
                        <div className="mt-2 pt-2 border-t border-dashed border-[var(--border-subtle)]">
                          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                            {isFr
                              ? 'Thèse de Master : prévision de performance dans l’industrie du jeu vidéo (marketing, budget & KPIs).'
                              : 'Master’s Thesis: performance forecasting in the video game industry (marketing, budget & KPIs).'}
                          </p>
                          <button
                            type="button"
                            onClick={() => onNavigate('books')}
                            className="mt-1 inline-flex items-center gap-1 text-[11px] font-mono text-[var(--accent)] hover:underline underline-offset-4 cursor-pointer"
                          >
                            <span>{isFr ? 'Lire le résumé de la thèse' : 'Read thesis summary'}</span>
                            <ArrowRight size={11} />
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                <h3 className="editorial-headline text-base font-bold text-[var(--text-strong)] mb-1.5 flex items-center gap-2">
                  <Globe size={15} className="text-[var(--accent)]" />
                  {isFr ? 'Langues' : 'Languages'}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {isFr
                    ? 'Français (natif) · Anglais (bilingue) · Espagnol (professionnel) · Polonais & Chinois (bases).'
                    : 'French (native) · English (bilingual) · Spanish (professional) · Polish & Chinese (foundations).'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
};
