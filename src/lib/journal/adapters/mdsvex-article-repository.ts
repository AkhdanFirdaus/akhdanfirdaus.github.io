import type { Component } from 'svelte';
import { isLocale, type Locale } from '$lib/shared/i18n';
import type { Article, ArticleFrontmatter, MdsvexArticleModule } from '../entities/article';
import type { ArticleRepository } from '../repositories/article-repository';

const ENTRY_PATH_PATTERN = /\.\.\/entries\/([^/]+)\/([^/]+)\.md$/;

const articleModules = import.meta.glob<MdsvexArticleModule>('../entries/*/*.md', {
	eager: true
});

const rawArticleModules = import.meta.glob<string>('../entries/*/*.md', {
	query: '?raw',
	import: 'default',
	eager: true
});

interface LoadedLocaleEntry {
	dirSlug: string;
	lang: Locale;
	frontmatter: Partial<ArticleFrontmatter>;
	rawContent: string;
	component: Component;
}

function stripFrontmatter(raw: string): string {
	return raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '').trim();
}

function normalizeDate(value: unknown): string | undefined {
	if (typeof value === 'string') return value.trim();
	if (value instanceof Date && !Number.isNaN(value.getTime())) {
		return value.toISOString().slice(0, 10);
	}
	return undefined;
}

function parseFrontmatter(
	metadata: Record<string, unknown> | undefined
): Partial<ArticleFrontmatter> {
	if (!metadata) return {};

	const tags = Array.isArray(metadata.tags)
		? metadata.tags.filter((item): item is string => typeof item === 'string')
		: undefined;

	const readingTime =
		typeof metadata.readingTimeMinutes === 'number'
			? metadata.readingTimeMinutes
			: typeof metadata.readingTimeMinutes === 'string'
				? Number(metadata.readingTimeMinutes)
				: undefined;

	return {
		slug: typeof metadata.slug === 'string' ? metadata.slug.trim() : undefined,
		publishedAt: normalizeDate(metadata.publishedAt),
		updatedAt: normalizeDate(metadata.updatedAt),
		readingTimeMinutes: readingTime,
		topic: typeof metadata.topic === 'string' ? metadata.topic.trim() : undefined,
		title: typeof metadata.title === 'string' ? metadata.title.trim() : undefined,
		excerpt: typeof metadata.excerpt === 'string' ? metadata.excerpt.trim() : undefined,
		tags,
		relatedCaseSlug:
			typeof metadata.relatedCaseSlug === 'string' && metadata.relatedCaseSlug.trim().length > 0
				? metadata.relatedCaseSlug.trim()
				: undefined
	};
}

function loadEntries(): {
	articles: Article[];
	components: Map<string, Partial<Record<Locale, Component>>>;
} {
	const grouped = new Map<string, Partial<Record<Locale, LoadedLocaleEntry>>>();

	for (const [path, mod] of Object.entries(articleModules)) {
		const match = ENTRY_PATH_PATTERN.exec(path);
		if (!match) continue;

		const [, dirSlug, maybeLang] = match;
		if (!isLocale(maybeLang)) continue;

		const frontmatter = parseFrontmatter(mod.metadata);
		const slug = frontmatter.slug || dirSlug;
		const rawFile = rawArticleModules[path] ?? '';

		const existing = grouped.get(slug) ?? {};
		existing[maybeLang] = {
			dirSlug,
			lang: maybeLang,
			frontmatter,
			rawContent: stripFrontmatter(rawFile),
			component: mod.default
		};
		grouped.set(slug, existing);
	}

	const articles: Article[] = [];
	const components = new Map<string, Partial<Record<Locale, Component>>>();

	for (const [slug, locales] of grouped.entries()) {
		const en = locales.en;
		const id = locales.id;
		const primary = en ?? id;
		if (!primary) continue;

		articles.push({
			slug,
			publishedAt: primary.frontmatter.publishedAt ?? '',
			updatedAt: primary.frontmatter.updatedAt,
			readingTimeMinutes: primary.frontmatter.readingTimeMinutes ?? 0,
			topic: {
				en: en?.frontmatter.topic ?? '',
				id: id?.frontmatter.topic ?? ''
			},
			title: {
				en: en?.frontmatter.title ?? '',
				id: id?.frontmatter.title ?? ''
			},
			excerpt: {
				en: en?.frontmatter.excerpt ?? '',
				id: id?.frontmatter.excerpt ?? ''
			},
			tags: {
				en: en?.frontmatter.tags ?? [],
				id: id?.frontmatter.tags ?? []
			},
			rawContent: {
				en: en?.rawContent ?? '',
				id: id?.rawContent ?? ''
			},
			relatedCaseSlug: primary.frontmatter.relatedCaseSlug
		});

		components.set(slug, {
			en: en?.component,
			id: id?.component
		});
	}

	articles.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

	return { articles, components };
}

export class MdsvexArticleRepository implements ArticleRepository {
	private readonly items: readonly Article[];
	private readonly components: ReadonlyMap<string, Partial<Record<Locale, Component>>>;

	constructor() {
		const loaded = loadEntries();
		this.items = loaded.articles;
		this.components = loaded.components;
	}

	list(): readonly Article[] {
		return this.items;
	}

	findBySlug(slug: string): Article | undefined {
		return this.items.find((item) => item.slug === slug);
	}

	findComponent(lang: Locale, slug: string): Component | undefined {
		return this.components.get(slug)?.[lang];
	}
}
