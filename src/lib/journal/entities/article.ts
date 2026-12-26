import { LOCALES, type Locale, type LocalizedList, type LocalizedText } from '$lib/shared/i18n';

export interface ArticleSection {
	heading: LocalizedText;
	paragraphs: LocalizedList;
	bullets?: LocalizedList;
	callout?: LocalizedText;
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
	sections: ArticleSection[];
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
	sections: Array<{
		heading: string;
		paragraphs: string[];
		bullets?: string[];
		callout?: string;
	}>;
	relatedCaseSlug?: string;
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
		relatedCaseSlug: article.relatedCaseSlug,
		sections: article.sections.map((section) => ({
			heading: section.heading[lang],
			paragraphs: [...section.paragraphs[lang]],
			bullets: section.bullets ? [...section.bullets[lang]] : undefined,
			callout: section.callout ? section.callout[lang] : undefined
		}))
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
	value: LocalizedText
): void {
	for (const lang of LOCALES) {
		if (hasNonEmptyText(value?.[lang])) continue;
		issues.push({
			code: 'MISSING_LOCALIZED_TEXT',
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
	if (value.en.length !== value.id.length) {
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

function validateSection(
	issues: ArticleValidationIssue[],
	articleRef: string,
	section: ArticleSection,
	index: number
): void {
	const secRef = `${articleRef}.section[${index}]`;
	checkLocalizedText(issues, secRef, 'heading', section.heading);
	checkLocalizedList(issues, secRef, 'paragraphs', section.paragraphs);
	if (section.bullets) {
		checkLocalizedList(issues, secRef, 'bullets', section.bullets);
	}
	if (section.callout) {
		checkLocalizedText(issues, secRef, 'callout', section.callout);
	}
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

	checkLocalizedText(issues, ref, 'topic', article.topic);
	checkLocalizedText(issues, ref, 'title', article.title);
	checkLocalizedText(issues, ref, 'excerpt', article.excerpt);
	checkLocalizedList(issues, ref, 'tags', article.tags);

	if (article.sections.length === 0) {
		issues.push({
			code: 'EMPTY_SECTIONS',
			entity: ref,
			message: `${ref} must contain at least one section`
		});
	}

	article.sections.forEach((section, index) => validateSection(issues, ref, section, index));

	if (knownCaseSlugs && article.relatedCaseSlug && !knownCaseSlugs.has(article.relatedCaseSlug)) {
		issues.push({
			code: 'BROKEN_RELATED_CASE',
			entity: ref,
			message: `${ref} references unknown case slug "${article.relatedCaseSlug}"`
		});
	}

	scanForForbiddenTerms(issues, ref, JSON.stringify(article));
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
