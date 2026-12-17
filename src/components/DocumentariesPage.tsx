import React from 'react';
import {
  ArrowUpRight,
  Clock,
  Feather,
  Film,
  Instagram,
  Mail,
  PlayCircle,
  Video
} from 'lucide-react';

interface DocumentariesPageProps {
  lang: 'en' | 'fr';
}

export const SOCIAL_LINKS = {
  youtube: 'https://www.youtube.com/channel/UCyYQndTI2LdSZ3FbDxdGyow',
  instagram: 'https://www.instagram.com/ethixaim/',
  tiktok: 'https://www.tiktok.com/@ethixaim'
};

const UPCOMING_FILMS = [
  {
    num: '01',
    duration: '15 MIN',
    locationEn: 'Melbourne, Australia',
    locationFr: 'Melbourne, Australie',
    titleEn: 'Uber & Uber Eats in Melbourne: Behind the Reality',
    titleFr: 'Uber & Uber Eats à Melbourne : la réalité derrière l’écran',
    descEn:
      'A 15-minute ground-level documentary looking closely at the daily life, economics, and unspoken reality of Uber and Uber Eats workers in Melbourne, Australia.',
    descFr:
      'Un documentaire de 15 minutes au ras du terrain sur le quotidien, les chiffres réels et la réalité parfois méconnue de certains livreurs et chauffeurs Uber / Uber Eats à Melbourne, en Australie.'
  },
  {
    num: '02',
    duration: '15 MIN',
    locationEn: 'Global Tech & AI',
    locationFr: 'Monde de l’IA',
    titleEn: 'The Reality of Hiring in the World of AI',
    titleFr: 'La réalité des embauches dans le monde de l’IA',
    descEn:
      'A 15-minute documentary lifting the curtain on recruiting, interviews, expectations, and what getting hired in the artificial intelligence world actually looks like behind the headlines.',
    descFr:
      'Un documentaire de 15 minutes consacré à la réalité des recrutements, des entretiens et de l’accès à l’emploi dans le monde de l’intelligence artificielle, loin des promesses de façade.'
  },
  {
    num: '03',
    duration: '15 MIN',
    locationEn: 'Online Business · Print on Demand',
    locationFr: 'Business en ligne · Print on Demand',
    titleEn: 'Trying Print on Demand Online: Zero Clients & $10 Lost',
    titleFr: 'Tenter le Print on Demand en ligne : aucun client et 10 $ perdus',
    descEn:
      'An unfiltered 15-minute documentary on trying to build a print-on-demand online business from scratch—past the “easy money” videos, showing the real work, zero clients, and $10 lost.',
    descFr:
      'Un documentaire de 15 minutes sans filtre sur le fait d’avoir essayé de lancer un business en ligne dans le monde du Print on Demand : loin des promesses faciles, zéro client obtenu et 10 dollars perdus.'
  }
];

export const DocumentariesPage: React.FC<DocumentariesPageProps> = ({ lang }) => {
  const isFr = lang === 'fr';

  const channels = [
    {
      name: 'YouTube',
      handle: 'EthixAIM',
      url: SOCIAL_LINKS.youtube,
      icon: PlayCircle,
      descFr: 'Documentaires, récits longs et vidéos d’exploration.',
      descEn: 'Documentaries, longer field stories, and exploration films.'
    },
    {
      name: 'Instagram',
      handle: '@ethixaim',
      url: SOCIAL_LINKS.instagram,
      icon: Instagram,
      descFr: 'Reels de terrain, séries photographiques et coulisses.',
      descEn: 'Field reels, photographic series, and dispatches.'
    },
    {
      name: 'TikTok',
      handle: '@ethixaim',
      url: SOCIAL_LINKS.tiktok,
      icon: Video,
      descFr: 'Formats courts, vulgarisation rapide et instants d’aventure.',
      descEn: 'Short-form stories, quick science explainers, and moments from the road.'
    }
  ];

  return (
    <section
      className="py-14 sm:py-20 px-4 sm:px-6 bg-[var(--bg-canvas)] text-[var(--text-primary)]"
      aria-labelledby="documentaries-heading"
    >
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Clean Editorial Header */}
        <header className="pb-10 border-b border-[var(--border-subtle)] max-w-3xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-6 h-px bg-[var(--accent)] inline-block" aria-hidden="true" />
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--accent)] inline-flex items-center gap-1.5">
              <Film size={13} />
              {isFr
                ? 'Documentaires sans IA · EthixAIM'
                : 'Human-Made Documentaries · EthixAIM'}
            </p>
          </div>

          <h1
            id="documentaries-heading"
            className="editorial-headline text-3xl sm:text-5xl font-bold tracking-tight text-[var(--text-strong)] leading-[1.1] mb-6"
          >
            {isFr ? (
              <>
                Mes documentaires,{' '}
                <em className="italic font-medium text-[var(--accent)]">
                  faits sans l’aide de l’IA.
                </em>
              </>
            ) : (
              <>
                My documentaries,{' '}
                <em className="italic font-medium text-[var(--accent)]">
                  made without AI.
                </em>
              </>
            )}
          </h1>

          <div className="space-y-4 text-base sm:text-[17px] text-[var(--text-secondary)] leading-[1.8]">
            <p>
              {isFr
                ? 'Le fact-checking, c’est mon truc — aussi bien dans mes articles que caméra à la main. Tous mes documentaires sont pensés, filmés et racontés sans l’aide de l’intelligence artificielle : vérifier la réalité sur le terrain derrière les promesses faciles, avec de vraies épreuves vécues et un regard humain du début à la fin.'
                : 'Fact-checking is my thing—on the page and behind the camera alike. Every documentary I make is researched, filmed, and told completely without AI: checking the real story on the ground behind easy headlines, with lived difficulties and a human lens from start to finish.'}
            </p>
            <p>
              {isFr
                ? 'Mon rêve est de travailler un jour pour National Geographic ou un équivalent — en attendant, voici les projets sur lesquels je travaille et les chaînes où suivre mes aventures.'
                : 'My dream is to one day work for National Geographic or an equivalent—and in the meantime, here are the films I am working on and where to follow my adventures.'}
            </p>
          </div>
        </header>

        {/* Three 15-Minute Projects Currently in Production */}
        <div className="space-y-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--accent)] mb-1">
                {isFr ? 'En cours de réalisation · Sans IA' : 'Currently in Production · Made Without AI'}
              </p>
              <h2 className="editorial-headline text-2xl sm:text-3xl font-bold text-[var(--text-strong)]">
                {isFr ? 'Trois projets documentaires de 15 minutes' : 'Three 15-Minute Documentary Projects'}
              </h2>
            </div>
            <span className="text-xs font-mono text-[var(--text-muted)]">
              {isFr ? 'Format court · Expérience réelle' : '15-min format · Lived experience'}
            </span>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {UPCOMING_FILMS.map((film) => (
              <article
                key={film.num}
                className="p-6 bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col justify-between space-y-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-3.5 mb-3.5 border-b border-[var(--border-subtle)] text-[11px] font-mono">
                    <span className="text-[var(--accent)] font-semibold">
                      {film.num} · {isFr ? film.locationFr : film.locationEn}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[var(--text-muted)] shrink-0">
                      <Clock size={12} className="text-[var(--accent)]" />
                      {film.duration}
                    </span>
                  </div>

                  <h3 className="editorial-headline text-xl font-bold text-[var(--text-strong)] leading-snug mb-3">
                    {isFr ? film.titleFr : film.titleEn}
                  </h3>

                  <p className="text-sm text-[var(--text-secondary)] leading-[1.75]">
                    {isFr ? film.descFr : film.descEn}
                  </p>
                </div>

                <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
                  <span className="text-[var(--accent)]">
                    {isFr ? 'En préparation' : 'In Progress'}
                  </span>
                  <span>{isFr ? '100 % sans IA' : '100% No AI'}</span>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Short Human-Written News Dispatch on Lived Reality */}
        <article
          className="p-7 sm:p-9 bg-[var(--bg-surface)] border-l-2 border-[var(--accent)] border-y border-r border-y-[var(--border-subtle)] border-r-[var(--border-subtle)] space-y-4"
          aria-labelledby="human-news-heading"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--accent)] inline-flex items-center gap-1.5">
              <Feather size={13} />
              {isFr ? 'Petite News · Rédigé par un humain (Sans IA)' : 'Field Note · Human-Written (No AI)'}
            </p>
            <span className="text-[11px] font-mono text-[var(--text-muted)]">
              {isFr ? 'Vécu sur le terrain · EthixAIM' : 'From lived experience · EthixAIM'}
            </span>
          </div>

          <h2
            id="human-news-heading"
            className="editorial-headline text-2xl sm:text-3xl font-bold text-[var(--text-strong)] leading-snug"
          >
            {isFr
              ? 'Pourquoi ces trois sujets : ce n’est pas de la théorie, c’est ce que j’ai vécu.'
              : 'Why these three films: none of this is theory—it is what I lived through.'}
          </h2>

          <div className="space-y-3.5 text-sm sm:text-base text-[var(--text-secondary)] leading-[1.85] max-w-3xl">
            <p>
              {isFr
                ? 'On voit partout des récits lisses qui racontent que tout devient simple : trouver un poste dans l’IA, gagner sa vie facilement en livrant à l’étranger ou lancer un business en ligne du jour au lendemain. La réalité que j’ai traversée est beaucoup plus rude.'
                : 'Everywhere online you see polished stories claiming everything is effortless—landing a job in AI, making quick money delivering abroad, or launching an online business overnight. The reality I actually lived through is far harder.'}
            </p>
            <p>
              {isFr
                ? 'Entre la difficulté concrète de décrocher une embauche dans le monde de l’IA malgré les diplômes, le quotidien exigeant d’Uber et Uber Eats à Melbourne en Australie, et mon essai en Print on Demand qui s’est terminé avec zéro client et 10 dollars perdus, j’ai choisi de documenter ces épreuves honnêtement plutôt que de les cacher.'
                : 'Between the real uphill battle of getting hired in the AI industry, the tough everyday reality of Uber and Uber Eats in Melbourne, Australia, and trying to start a Print-on-Demand store that ended with zero customers and $10 lost, I chose to film and tell these struggles honestly instead of hiding them.'}
            </p>
            <p className="text-xs sm:text-sm italic editorial-headline text-[var(--text-strong)] pt-1">
              {isFr
                ? '— Note écrite à la main, sans IA, pour dire simplement la vérité du terrain.'
                : '— Written by a human, without AI, simply to tell the truth from the ground.'}
            </p>
          </div>
        </article>

        {/* Three Official Video Channels */}
        <div className="space-y-5 pt-2">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--accent)] mb-1">
              {isFr ? 'Où regarder mes vidéos' : 'Where to Watch'}
            </p>
            <h2 className="editorial-headline text-2xl sm:text-3xl font-bold text-[var(--text-strong)]">
              {isFr ? 'Mes chaînes officielles' : 'My Official Channels'}
            </h2>
          </div>

          <div className="grid sm:grid-cols-3 gap-5">
            {channels.map((ch) => {
              const Icon = ch.icon;
              return (
                <a
                  key={ch.name}
                  href={ch.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-6 bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent)] editorial-card-hover flex flex-col justify-between transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <Icon size={20} className="text-[var(--accent)]" />
                      <ArrowUpRight
                        size={16}
                        className="text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors"
                      />
                    </div>
                    <h3 className="editorial-headline text-2xl font-bold text-[var(--text-strong)] group-hover:text-[var(--accent)] transition-colors mb-1">
                      {ch.name}
                    </h3>
                    <p className="text-xs font-mono text-[var(--accent)] mb-3">
                      {ch.handle}
                    </p>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {isFr ? ch.descFr : ch.descEn}
                    </p>
                  </div>

                  <span className="mt-6 pt-3 border-t border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-strong)] group-hover:text-[var(--accent)] inline-flex items-center gap-1.5">
                    {isFr ? `Voir sur ${ch.name}` : `Watch on ${ch.name}`}
                    <ArrowUpRight size={13} />
                  </span>
                </a>
              );
            })}
          </div>
        </div>

        {/* Simple Email Contact */}
        <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-[var(--text-muted)]">
          <p>
            {isFr
              ? 'Un témoignage sur Melbourne, l’IA, le Print on Demand ou une idée de sujet ? Écrivez-moi :'
              : 'Have a story on Melbourne, AI hiring, Print on Demand, or a documentary tip? Reach out:'}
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
