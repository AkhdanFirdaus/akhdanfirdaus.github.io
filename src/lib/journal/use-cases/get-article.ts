import type { Locale } from '$lib/shared/i18n';
import { localizeArticle, type ArticleLocalized } from '../entities/article';
import type { ArticleRepository } from '../repositories/article-repository';

export function getArticleWithRepo(
	repo: ArticleRepository,
	lang: Locale,
	slug: string
): ArticleLocalized | undefined {
	const found = repo.findBySlug(slug);
	return found ? localizeArticle(found, lang) : undefined;
}
