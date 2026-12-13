import { Article, ArticleTranslationFr } from '../types';
import { historyArticlesFr } from './history';
import { scienceArticlesFr } from './science';
import { techArticlesFr } from './tech';
import { societyArticlesFr } from './society';
import { religionArticlesFr } from './religion';
import { cultureArticlesFr } from './culture';

export const ARTICLE_TRANSLATIONS_FR: Record<string, ArticleTranslationFr> = {
  ...historyArticlesFr,
  ...scienceArticlesFr,
  ...techArticlesFr,
  ...societyArticlesFr,
  ...religionArticlesFr,
  ...cultureArticlesFr
};

export function getLocalizedArticle(article: Article, lang: 'en' | 'fr'): Article {
  if (lang === 'en') {
    return article;
  }
  const fr = ARTICLE_TRANSLATIONS_FR[article.id];
  if (!fr) {
    return article;
  }
  return {
    ...article,
    title: fr.title,
    seoDescription: fr.seoDescription,
    keywords: fr.keywords,
    standfirst: fr.standfirst,
    lead: fr.lead,
    sections: fr.sections,
    pullQuote: fr.pullQuote,
    keyFacts: fr.keyFacts
  };
}
