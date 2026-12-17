export type ArticleCategoryId =
  | 'history'
  | 'science'
  | 'tech'
  | 'society'
  | 'religion'
  | 'culture';

export interface ArticleSource {
  author: string;
  title: string;
  publication: string;
  year: string;
  url?: string;
}

export interface ArticleSection {
  heading: string;
  body: string;
}

export interface ArticleTranslationFr {
  title: string;
  seoDescription: string;
  keywords: string[];
  standfirst: string;
  lead: string;
  sections: ArticleSection[];
  pullQuote: string;
  keyFacts: string[];
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  category: ArticleCategoryId;
  editionDate: string;
  readTimeMinutes: number;
  seoDescription: string;
  keywords: string[];
  standfirst: string;
  lead: string;
  sections: ArticleSection[];
  pullQuote: string;
  keyFacts: string[];
  sources: ArticleSource[];
  featured?: boolean;
  humanWritten?: boolean;
}

export interface CategoryMeta {
  id: ArticleCategoryId;
  labelFr: string;
  labelEn: string;
  deskLabelFr: string;
  deskLabelEn: string;
  descriptionFr: string;
  descriptionEn: string;
}

export const ARTICLE_CATEGORIES: CategoryMeta[] = [
  {
    id: 'history',
    labelFr: 'Histoire, Géopolitique & Fact-Checking',
    labelEn: 'History, Geopolitics & Fact-Checking',
    deskLabelFr: 'Cahier Histoire',
    deskLabelEn: 'History Desk',
    descriptionFr: 'Archives vérifiées, mythes nationaux passés au crible et récits géopolitiques documentés.',
    descriptionEn: 'Verified archives, national myths examined, and documented geopolitical reporting.'
  },
  {
    id: 'science',
    labelFr: 'Sciences, Médecine & Santé',
    labelEn: 'Science, Medicine & Health',
    deskLabelFr: 'Cahier Sciences',
    deskLabelEn: 'Science Desk',
    descriptionFr: 'Biologie, physique, neurosciences et santé expliquées simplement à partir de la littérature clinique.',
    descriptionEn: 'Biology, physics, neuroscience, and health explained plainly from peer-reviewed literature.'
  },
  {
    id: 'tech',
    labelFr: 'Technologie, IA, Cyber & Jeux Vidéo',
    labelEn: 'Technology, AI, Cyber & Gaming',
    deskLabelFr: 'Cahier Tech',
    deskLabelEn: 'Technology Desk',
    descriptionFr: 'Histoire de l’informatique, sécurité numérique, algorithmes et culture jeu vidéo sans jargon.',
    descriptionEn: 'Computing history, digital privacy, algorithms, and video game culture without the hype.'
  },
  {
    id: 'society',
    labelFr: 'Société, Économie, Neurodiversité & Travail',
    labelEn: 'Society, Economy, Neurodiversity & Work',
    deskLabelFr: 'Cahier Société',
    deskLabelEn: 'Society Desk',
    descriptionFr: 'Économie numérique, attention humaine, inclusion cognitive et dynamiques sociales contemporaines.',
    descriptionEn: 'Digital economy, human attention, cognitive inclusion, and modern workplace dynamics.'
  },
  {
    id: 'religion',
    labelFr: 'Religion, Philosophie & Spiritualité',
    labelEn: 'Religion, Philosophy & Spirituality',
    deskLabelFr: 'Cahier Idées',
    deskLabelEn: 'Ideas & Faith Desk',
    descriptionFr: 'Archéologie, textes anciens, éthique et neurosciences des pratiques contemplatives.',
    descriptionEn: 'Archaeology, ancient texts, ethics, and the neuroscience of contemplative traditions.'
  },
  {
    id: 'culture',
    labelFr: 'Mythes Populaires, Culture & Vie Quotidienne',
    labelEn: 'Popular Myths, Culture & Everyday Life',
    deskLabelFr: 'Cahier Culture',
    deskLabelEn: 'Culture & Everyday Desk',
    descriptionFr: 'Canulars célèbres, ingénierie du quotidien, psychologie des croyances et idées reçues démontées.',
    descriptionEn: 'Famous hoaxes, everyday engineering, psychology of belief, and viral myths investigated.'
  }
];
