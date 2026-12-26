import { describe, expect, it } from 'vitest';
import { StaticArticleRepository, staticArticles } from '../adapters/static-article-repository';
import {
	FORBIDDEN_ARTICLE_TERMS,
	validateArticles,
	type Article
} from '../entities/article';
import type { ArticleRepository } from '../repositories/article-repository';
import { getArticleWithRepo } from './get-article';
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
	const staticRepo = new StaticArticleRepository();

	it('passes schema, EN/ID parity, and privacy validation', () => {
		const result = validateArticles(staticRepo.list());
		expect(result.issues).toEqual([]);
		expect(result.valid).toBe(true);
	});

	it('exposes the 2 bilingual articles sorted newest first', () => {
		const slugs = listArticleSlugsWithRepo(staticRepo);
		expect(slugs).toContain('from-complex-systems-to-simple-outcomes');
		expect(slugs).toContain('detecting-collusion-patterns-in-dpos-consensus');

		const enArticles = listArticlesWithRepo(staticRepo, 'en');
		const idArticles = listArticlesWithRepo(staticRepo, 'id');
		expect(enArticles).toHaveLength(2);
		expect(idArticles).toHaveLength(2);
		expect(enArticles[0].publishedAt >= enArticles[1].publishedAt).toBe(true);

		for (const slug of slugs) {
			expect(getArticleWithRepo(staticRepo, 'en', slug)?.sections.length).toBeGreaterThan(0);
			expect(getArticleWithRepo(staticRepo, 'id', slug)?.sections.length).toBeGreaterThan(0);
		}
	});

	it('supports dependency injection with an in-memory repository', () => {
		const older: Article = {
			...staticArticles[0],
			slug: 'older-note',
			publishedAt: '2026-01-01'
		};
		const newer: Article = {
			...staticArticles[1],
			slug: 'newer-note',
			publishedAt: '2026-12-20'
		};
		const fakeRepo = new InMemoryArticleRepository([older, newer]);

		const listed = listArticlesWithRepo(fakeRepo, 'en');
		expect(listed.map((a) => a.slug)).toEqual(['newer-note', 'older-note']);
		expect(getArticleWithRepo(fakeRepo, 'id', 'newer-note')?.slug).toBe('newer-note');
		expect(getArticleWithRepo(fakeRepo, 'en', 'missing-slug')).toBeUndefined();
	});

	it('flags forbidden client terms and broken related case slugs', () => {
		const tainted: Article = {
			...staticArticles[0],
			relatedCaseSlug: 'non-existent-case',
			excerpt: {
				en: `Notes referencing ${FORBIDDEN_ARTICLE_TERMS[0]}`,
				id: `Catatan menyebut ${FORBIDDEN_ARTICLE_TERMS[0]}`
			}
		};
		const result = validateArticles([tainted], new Set(['automated-software-delivery']));
		expect(result.valid).toBe(false);
		expect(result.issues.some((issue) => issue.code === 'FORBIDDEN_CLIENT_NAME')).toBe(true);
		expect(result.issues.some((issue) => issue.code === 'BROKEN_RELATED_CASE')).toBe(true);
	});
});
