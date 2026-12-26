import type { Component } from 'svelte';
import type { Locale } from '$lib/shared';
import { MdsvexArticleRepository } from './adapters/mdsvex-article-repository';
import { validateArticles, type ArticleLocalized } from './entities/article';
import { getArticleComponentWithRepo, getArticleWithRepo } from './use-cases/get-article';
import { listArticleSlugsWithRepo, listArticlesWithRepo } from './use-cases/list-articles';

const defaultArticleRepository = new MdsvexArticleRepository();

export function listArticles(lang: Locale): ArticleLocalized[] {
	return listArticlesWithRepo(defaultArticleRepository, lang);
}

export function getArticle(lang: Locale, slug: string): ArticleLocalized | undefined {
	return getArticleWithRepo(defaultArticleRepository, lang, slug);
}

export function getArticleComponent(lang: Locale, slug: string): Component | undefined {
	return getArticleComponentWithRepo(defaultArticleRepository, lang, slug);
}

export function getAllArticleSlugs(): string[] {
	return listArticleSlugsWithRepo(defaultArticleRepository);
}

export { validateArticles };
export type {
	Article,
	ArticleFrontmatter,
	ArticleLocalized,
	ArticleValidationIssue,
	ArticleValidationResult
} from './entities/article';
