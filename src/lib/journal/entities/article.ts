import type { Component } from 'svelte';
import { LOCALES, type Locale, type LocalizedList, type LocalizedText } from '$lib/shared/i18n';

export interface ArticleFrontmatter {
	slug: string;
	publishedAt: string;
	updatedAt?: string;
	readingTimeMinutes: number;
	topic: string;
	title: string;
	excerpt: string;
	tags: string[];
	relatedCaseSlug?: string;
}

export interface Article {
	slug: string;
	publishedAt: string;
	updatedAt?: string;
	readingTimeMinutes: number;
	topic: LocalizedText;
	title: LocalizedText;
	excerpt: LocalizedText;
	tags: LocalizedList;
	rawContent: LocalizedText;
	relatedCaseSlug?: string;
}

export interface ArticleLocalized {
	slug: string;
	publishedAt: string;
	updatedAt?: string;
	readingTimeMinutes: number;
	topic: string;
	title: string;
	excerpt: string;
	tags: string[];
	relatedCaseSlug?: string;
}

export interface MdsvexArticleModule {
	default: Component;
	metadata?: Record<string, unknown>;
}

export interface ArticleValidationIssue {
	code: string;
	message: string;
	entity?: string;
}

export interface ArticleValidationResult {
	valid: boolean;
	issues: ArticleValidationIssue[];
}

/** Forbidden internal/client/project identifiers that must never appear in public journal articles. */
export const FORBIDDEN_ARTICLE_TERMS: readonly string[] = [
	'GHM',
	'Chiyoda',
	'TOMATO',
	'Hairnerds',
	'Rooftop',
	'Daisho',
	'FASI',
	'Hellowork',
	'BTN',
	'SiMei',
	'PHE',
	'Gilang Joseph',
	'Kerja Keren',
	'Hanoman',
	'SIIX',
	'Maha-job',
	'ILC Logistics',
	'NG WMS',
	'SMART WMS',
	'Korwil Margahayu',
	'Festival Anak Soleh'
];

export function localizeArticle(article: Article, lang: Locale): ArticleLocalized {
	return {
		slug: article.slug,
		publishedAt: article.publishedAt,
		updatedAt: article.updatedAt,
		readingTimeMinutes: article.readingTimeMinutes,
		topic: article.topic[lang],
		title: article.title[lang],
		excerpt: article.excerpt[lang],
		tags: [...article.tags[lang]],
		relatedCaseSlug: article.relatedCaseSlug
	};
}

function hasNonEmptyText(value: unknown): value is string {
	return typeof value === 'string' && value.trim().length > 0;
}

function escapeRegExp(value: string): string {
	return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function checkLocalizedText(
	issues: ArticleValidationIssue[],
	entity: string,
	field: string,
	value: LocalizedText,
	code = 'MISSING_LOCALIZED_TEXT'
): void {
	for (const lang of LOCALES) {
		if (hasNonEmptyText(value?.[lang])) continue;
		issues.push({
			code,
			entity,
			message: `${entity}.${field}.${lang} must be a non-empty string`
		});
	}
}

function checkLocalizedList(
	issues: ArticleValidationIssue[],
	entity: string,
	field: string,
	value: LocalizedList
): void {
	for (const lang of LOCALES) {
		const list = value?.[lang];
		if (
			!Array.isArray(list) ||
			list.length === 0 ||
			list.some((entry) => !hasNonEmptyText(entry))
		) {
			issues.push({
				code: 'MISSING_LOCALIZED_LIST',
				entity,
				message: `${entity}.${field}.${lang} must be a non-empty list of strings`
			});
		}
	}
	if (Array.isArray(value?.en) && Array.isArray(value?.id) && value.en.length !== value.id.length) {
		issues.push({
			code: 'LIST_PARITY_MISMATCH',
			entity,
			message: `${entity}.${field} has ${value.en.length} EN items vs ${value.id.length} ID items`
		});
	}
}

function scanForForbiddenTerms(
	issues: ArticleValidationIssue[],
	entity: string,
	serialized: string
): void {
	for (const term of FORBIDDEN_ARTICLE_TERMS) {
		const pattern = new RegExp(`\\b${escapeRegExp(term)}\\b`, 'i');
		if (!pattern.test(serialized)) continue;
		issues.push({
			code: 'FORBIDDEN_CLIENT_NAME',
			entity,
			message: `${entity} contains restricted term "${term}"`
		});
	}
}

function isValidIsoDate(value: string): boolean {
	return /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(`${value}T00:00:00Z`));
}

function validateSingleArticle(
	issues: ArticleValidationIssue[],
	article: Article,
	seenSlugs: Set<string>,
	knownCaseSlugs?: ReadonlySet<string>
): void {
	const ref = `journal:${article.slug}`;
	if (!hasNonEmptyText(article.slug)) {
		issues.push({ code: 'EMPTY_SLUG', entity: ref, message: 'Journal article slug is empty' });
	} else if (seenSlugs.has(article.slug)) {
		issues.push({
			code: 'DUPLICATE_SLUG',
			entity: ref,
			message: `Duplicate journal slug: ${article.slug}`
		});
	}
	seenSlugs.add(article.slug);

	if (!hasNonEmptyText(article.publishedAt) || !isValidIsoDate(article.publishedAt)) {
		issues.push({
			code: 'INVALID_PUBLISHED_AT',
			entity: ref,
			message: `${ref}.publishedAt must be a valid YYYY-MM-DD date`
		});
	}

	if (article.updatedAt !== undefined && !isValidIsoDate(article.updatedAt)) {
		issues.push({
			code: 'INVALID_UPDATED_AT',
			entity: ref,
			message: `${ref}.updatedAt must be a valid YYYY-MM-DD date`
		});
	}

	if (
		typeof article.readingTimeMinutes !== 'number' ||
		!Number.isFinite(article.readingTimeMinutes) ||
		article.readingTimeMinutes <= 0
	) {
		issues.push({
			code: 'INVALID_READING_TIME',
			entity: ref,
			message: `${ref}.readingTimeMinutes must be a positive number`
		});
	}

	checkLocalizedText(issues, ref, 'topic', article.topic);
	checkLocalizedText(issues, ref, 'title', article.title);
	checkLocalizedText(issues, ref, 'excerpt', article.excerpt);
	checkLocalizedList(issues, ref, 'tags', article.tags);
	checkLocalizedText(issues, ref, 'rawContent', article.rawContent, 'EMPTY_CONTENT');

	if (knownCaseSlugs && article.relatedCaseSlug && !knownCaseSlugs.has(article.relatedCaseSlug)) {
		issues.push({
			code: 'BROKEN_RELATED_CASE',
			entity: ref,
			message: `${ref} references unknown case slug "${article.relatedCaseSlug}"`
		});
	}

	const scanPayload = JSON.stringify({
		slug: article.slug,
		publishedAt: article.publishedAt,
		updatedAt: article.updatedAt,
		topic: article.topic,
		title: article.title,
		excerpt: article.excerpt,
		tags: article.tags,
		relatedCaseSlug: article.relatedCaseSlug,
		rawContent: article.rawContent
	});

	scanForForbiddenTerms(issues, ref, scanPayload);
}

export function validateArticles(
	articles: readonly Article[],
	knownCaseSlugs?: ReadonlySet<string>
): ArticleValidationResult {
	const issues: ArticleValidationIssue[] = [];
	const seenSlugs = new Set<string>();

	for (const article of articles) {
		validateSingleArticle(issues, article, seenSlugs, knownCaseSlugs);
	}

	return {
		valid: issues.length === 0,
		issues
	};
}
