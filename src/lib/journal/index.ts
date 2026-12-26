import type { Locale } from '$lib/shared';
import { StaticArticleRepository } from './adapters/static-article-repository';
import { validateArticles, type ArticleLocalized } from './entities/article';
import { getArticleWithRepo } from './use-cases/get-article';
import { listArticleSlugsWithRepo, listArticlesWithRepo } from './use-cases/list-articles';

const defaultArticleRepository = new StaticArticleRepository();

export function listArticles(lang: Locale): ArticleLocalized[] {
	return listArticlesWithRepo(defaultArticleRepository, lang);
}

export function getArticle(lang: Locale, slug: string): ArticleLocalized | undefined {
	return getArticleWithRepo(defaultArticleRepository, lang, slug);
}

export function getAllArticleSlugs(): string[] {
	return listArticleSlugsWithRepo(defaultArticleRepository);
}

export { validateArticles };
export type {
	Article,
	ArticleLocalized,
	ArticleSection,
	ArticleValidationIssue,
	ArticleValidationResult
} from './entities/article';
