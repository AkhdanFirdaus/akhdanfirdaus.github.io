import type { Locale } from '$lib/shared/i18n';
import { localizeArticle, type ArticleLocalized } from '../entities/article';
import type { ArticleRepository } from '../repositories/article-repository';

export function listArticlesWithRepo(repo: ArticleRepository, lang: Locale): ArticleLocalized[] {
	return [...repo.list()]
		.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
		.map((article) => localizeArticle(article, lang));
}

export function listArticleSlugsWithRepo(repo: ArticleRepository): string[] {
	return repo.list().map((article) => article.slug);
}
