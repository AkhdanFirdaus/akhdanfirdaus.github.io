import { describe, expect, it } from 'vitest';
import { MdsvexArticleRepository } from '../adapters/mdsvex-article-repository';
import { FORBIDDEN_ARTICLE_TERMS, validateArticles, type Article } from '../entities/article';
import type { ArticleRepository } from '../repositories/article-repository';
import { getArticleComponentWithRepo, getArticleWithRepo } from './get-article';
import { listArticleSlugsWithRepo, listArticlesWithRepo } from './list-articles';

class InMemoryArticleRepository implements ArticleRepository {
	constructor(private readonly items: readonly Article[]) {}

	list(): readonly Article[] {
		return this.items;
	}

	findBySlug(slug: string): Article | undefined {
		return this.items.find((item) => item.slug === slug);
	}
}

describe('journal bounded context', () => {
	const mdsvexRepo = new MdsvexArticleRepository();
	const articles = mdsvexRepo.list();

	it('passes schema, EN/ID parity, and privacy validation across metadata and raw markdown', () => {
		const result = validateArticles(articles);
		expect(result.issues).toEqual([]);
		expect(result.valid).toBe(true);
	});

	it('exposes the 2 bilingual markdown articles sorted newest first with compiled components', () => {
		const slugs = listArticleSlugsWithRepo(mdsvexRepo);
		expect(slugs).toContain('from-complex-systems-to-simple-outcomes');
		expect(slugs).toContain('detecting-collusion-patterns-in-dpos-consensus');

		const enArticles = listArticlesWithRepo(mdsvexRepo, 'en');
		const idArticles = listArticlesWithRepo(mdsvexRepo, 'id');
		expect(enArticles).toHaveLength(2);
		expect(idArticles).toHaveLength(2);
		expect(enArticles[0].publishedAt >= enArticles[1].publishedAt).toBe(true);

		for (const slug of slugs) {
			expect(getArticleWithRepo(mdsvexRepo, 'en', slug)?.title.length).toBeGreaterThan(0);
			expect(getArticleWithRepo(mdsvexRepo, 'id', slug)?.title.length).toBeGreaterThan(0);
			expect(getArticleComponentWithRepo(mdsvexRepo, 'en', slug)).toBeDefined();
			expect(getArticleComponentWithRepo(mdsvexRepo, 'id', slug)).toBeDefined();
		}
	});

	it('supports dependency injection with an in-memory repository', () => {
		const older: Article = {
			...articles[0],
			slug: 'older-note',
			publishedAt: '2026-01-01'
		};
		const newer: Article = {
			...articles[1],
			slug: 'newer-note',
			publishedAt: '2026-12-20'
		};
		const fakeRepo = new InMemoryArticleRepository([older, newer]);

		const listed = listArticlesWithRepo(fakeRepo, 'en');
		expect(listed.map((a) => a.slug)).toEqual(['newer-note', 'older-note']);
		expect(getArticleWithRepo(fakeRepo, 'id', 'newer-note')?.slug).toBe('newer-note');
		expect(getArticleWithRepo(fakeRepo, 'en', 'missing-slug')).toBeUndefined();
	});

	it('flags forbidden client terms in metadata or raw markdown and broken related case slugs', () => {
		const taintedMetadata: Article = {
			...articles[0],
			relatedCaseSlug: 'non-existent-case',
			excerpt: {
				en: `Notes referencing ${FORBIDDEN_ARTICLE_TERMS[0]}`,
				id: `Catatan menyebut ${FORBIDDEN_ARTICLE_TERMS[0]}`
			}
		};
		const metadataResult = validateArticles(
			[taintedMetadata],
			new Set(['automated-software-delivery'])
		);
		expect(metadataResult.valid).toBe(false);
		expect(metadataResult.issues.some((issue) => issue.code === 'FORBIDDEN_CLIENT_NAME')).toBe(
			true
		);
		expect(metadataResult.issues.some((issue) => issue.code === 'BROKEN_RELATED_CASE')).toBe(true);

		const taintedBody: Article = {
			...articles[0],
			rawContent: {
				en: `## Draft\n\nMentions ${FORBIDDEN_ARTICLE_TERMS[1]} in body.`,
				id: '## Draf\n\nIsi aman.'
			}
		};
		const bodyResult = validateArticles([taintedBody]);
		expect(bodyResult.valid).toBe(false);
		expect(bodyResult.issues.some((issue) => issue.code === 'FORBIDDEN_CLIENT_NAME')).toBe(true);
	});
});
