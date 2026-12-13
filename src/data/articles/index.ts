import { historyArticles } from './history';
import { scienceArticles } from './science';
import { techArticles } from './tech';
import { societyArticles } from './society';
import { religionArticles } from './religion';
import { cultureArticles } from './culture';
import { Article, ArticleCategoryId, ARTICLE_CATEGORIES } from './types';

export * from './types';
export * from './fr';
export * from './sources';
export * from './media';

export const ALL_ARTICLES: Article[] = [
  ...historyArticles,
  ...scienceArticles,
  ...techArticles,
  ...societyArticles,
  ...religionArticles,
  ...cultureArticles
];

export const ARTICLES_BY_CATEGORY: Record<ArticleCategoryId, Article[]> = {
  history: historyArticles,
  science: scienceArticles,
  tech: techArticles,
  society: societyArticles,
  religion: religionArticles,
  culture: cultureArticles
};

export function getArticleBySlug(slug: string): Article | undefined {
  return ALL_ARTICLES.find((a) => a.slug === slug);
}

export function getCategoryMeta(id: ArticleCategoryId) {
  return ARTICLE_CATEGORIES.find((c) => c.id === id) || ARTICLE_CATEGORIES[0];
}
