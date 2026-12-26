import { journalPosts } from './journal';
import { publicProfile } from './profile';
import type {
	CaseStudy,
	CaseStudyLocalized,
	JournalPost,
	JournalPostLocalized,
	Locale,
	ValidationIssue,
	ValidationResult
} from './schema';
import { caseStudies } from './work';

const LOCALES: Locale[] = ['en', 'id'];

/** Forbidden internal/client/project identifiers that must never appear in public case studies or journal posts. */
export const FORBIDDEN_PUBLIC_TERMS: readonly string[] = [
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

function localizeCaseStudy(item: CaseStudy, lang: Locale): CaseStudyLocalized {
	return {
		slug: item.slug,
		order: item.order,
		year: item.year,
		featured: item.featured,
		category: item.category[lang],
		title: item.title[lang],
		tagline: item.tagline[lang],
		summary: item.summary[lang],
		challenge: item.challenge[lang],
		role: item.role[lang],
		approach: [...item.approach[lang]],
		outcome: item.outcome[lang],
		metricsNote: item.metricsNote[lang],
		tags: [...item.tags[lang]],
		stack: [...item.stack],
		labScenarioId: item.labScenarioId,
		labCtaLabel: item.labCtaLabel[lang],
		architecture: {
			caption: item.architecture.caption[lang],
			nodes: item.architecture.nodes.map((node) => ({
				id: node.id,
				label: node.label[lang],
				detail: node.detail[lang],
				layer: node.layer,
				x: node.x,
				y: node.y
			})),
			edges: item.architecture.edges.map((edge) => ({
				from: edge.from,
				to: edge.to,
				label: edge.label ? edge.label[lang] : undefined,
				variant: edge.variant ?? 'solid'
			}))
		}
	};
}

function localizeJournalPost(post: JournalPost, lang: Locale): JournalPostLocalized {
	return {
		slug: post.slug,
		publishedAt: post.publishedAt,
		updatedAt: post.updatedAt,
		readingTimeMinutes: post.readingTimeMinutes,
		topic: post.topic[lang],
		title: post.title[lang],
		excerpt: post.excerpt[lang],
		tags: [...post.tags[lang]],
		relatedCaseSlug: post.relatedCaseSlug,
		sections: post.sections.map((section) => ({
			heading: section.heading[lang],
			paragraphs: [...section.paragraphs[lang]],
			bullets: section.bullets ? [...section.bullets[lang]] : undefined,
			callout: section.callout ? section.callout[lang] : undefined
		}))
	};
}

export function getPublicProfile() {
	return publicProfile;
}

export function getCaseStudies(lang: Locale): CaseStudyLocalized[] {
	return [...caseStudies]
		.sort((a, b) => a.order - b.order)
		.map((item) => localizeCaseStudy(item, lang));
}

export function getCaseStudy(lang: Locale, slug: string): CaseStudyLocalized | undefined {
	const found = caseStudies.find((item) => item.slug === slug);
	return found ? localizeCaseStudy(found, lang) : undefined;
}

export function getAllCaseSlugs(): string[] {
	return caseStudies.map((item) => item.slug);
}

export function getJournalPosts(lang: Locale): JournalPostLocalized[] {
	return [...journalPosts]
		.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
		.map((post) => localizeJournalPost(post, lang));
}

export function getJournalPost(lang: Locale, slug: string): JournalPostLocalized | undefined {
	const found = journalPosts.find((post) => post.slug === slug);
	return found ? localizeJournalPost(found, lang) : undefined;
}

export function getAllJournalSlugs(): string[] {
	return journalPosts.map((post) => post.slug);
}

function hasNonEmptyText(value: unknown): value is string {
	return typeof value === 'string' && value.trim().length > 0;
}

function checkLocalizedText(
	issues: ValidationIssue[],
	entity: string,
	field: string,
	value: Record<Locale, string>
) {
	for (const lang of LOCALES) {
		if (!hasNonEmptyText(value?.[lang])) {
			issues.push({
				code: 'MISSING_LOCALIZED_TEXT',
				entity,
				message: `${entity}.${field}.${lang} must be a non-empty string`
			});
		}
	}
}

function checkLocalizedList(
	issues: ValidationIssue[],
	entity: string,
	field: string,
	value: Record<Locale, string[]>
) {
	for (const lang of LOCALES) {
		const list = value?.[lang];
		if (!Array.isArray(list) || list.length === 0 || list.some((entry) => !hasNonEmptyText(entry))) {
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

function escapeRegExp(value: string): string {
	return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function scanForForbiddenTerms(issues: ValidationIssue[], entity: string, serialized: string) {
	for (const term of FORBIDDEN_PUBLIC_TERMS) {
		const pattern = new RegExp(`\\b${escapeRegExp(term)}\\b`, 'i');
		if (pattern.test(serialized)) {
			issues.push({
				code: 'FORBIDDEN_CLIENT_NAME',
				entity,
				message: `${entity} contains restricted term "${term}"`
			});
		}
	}
}

export function validateRegistry(): ValidationResult {
	const issues: ValidationIssue[] = [];

	// Validate profile core fields & contact
	checkLocalizedText(issues, 'profile', 'roleHeadline', publicProfile.roleHeadline);
	checkLocalizedText(issues, 'profile', 'heroHeadline', publicProfile.heroHeadline);
	checkLocalizedText(issues, 'profile', 'heroSubheadline', publicProfile.heroSubheadline);
	checkLocalizedText(issues, 'profile', 'shortBio', publicProfile.shortBio);

	if (publicProfile.impactMetrics.length !== 4) {
		issues.push({
			code: 'IMPACT_METRIC_COUNT',
			entity: 'profile.impactMetrics',
			message: `Expected 4 verified BTEKLabs aggregate metrics, got ${publicProfile.impactMetrics.length}`
		});
	}

	for (const metric of publicProfile.impactMetrics) {
		const ref = `metric:${metric.id}`;
		if (!hasNonEmptyText(metric.value)) {
			issues.push({ code: 'EMPTY_FIELD', entity: ref, message: `${ref}.value is empty` });
		}
		checkLocalizedText(issues, ref, 'label', metric.label);
		checkLocalizedText(issues, ref, 'scope', metric.scope);
		checkLocalizedText(issues, ref, 'context', metric.context);
	}

	scanForForbiddenTerms(issues, 'profile', JSON.stringify(publicProfile));

	// Validate case studies
	const caseSlugs = new Set<string>();
	for (const study of caseStudies) {
		const ref = `case:${study.slug}`;
		if (!hasNonEmptyText(study.slug)) {
			issues.push({ code: 'EMPTY_SLUG', entity: ref, message: 'Case study slug is empty' });
		} else if (caseSlugs.has(study.slug)) {
			issues.push({ code: 'DUPLICATE_SLUG', entity: ref, message: `Duplicate case slug: ${study.slug}` });
		}
		caseSlugs.add(study.slug);

		checkLocalizedText(issues, ref, 'category', study.category);
		checkLocalizedText(issues, ref, 'title', study.title);
		checkLocalizedText(issues, ref, 'tagline', study.tagline);
		checkLocalizedText(issues, ref, 'summary', study.summary);
		checkLocalizedText(issues, ref, 'challenge', study.challenge);
		checkLocalizedText(issues, ref, 'role', study.role);
		checkLocalizedList(issues, ref, 'approach', study.approach);
		checkLocalizedText(issues, ref, 'outcome', study.outcome);
		checkLocalizedText(issues, ref, 'metricsNote', study.metricsNote);
		checkLocalizedList(issues, ref, 'tags', study.tags);
		checkLocalizedText(issues, ref, 'labCtaLabel', study.labCtaLabel);
		checkLocalizedText(issues, ref, 'architecture.caption', study.architecture.caption);

		const nodeIds = new Set(study.architecture.nodes.map((n) => n.id));
		if (study.architecture.nodes.length < 3) {
			issues.push({
				code: 'INVALID_DIAGRAM',
				entity: ref,
				message: `${ref} architecture diagram needs at least 3 nodes`
			});
		}
		for (const node of study.architecture.nodes) {
			checkLocalizedText(issues, `${ref}.node:${node.id}`, 'label', node.label);
			checkLocalizedText(issues, `${ref}.node:${node.id}`, 'detail', node.detail);
		}
		for (const edge of study.architecture.edges) {
			if (!nodeIds.has(edge.from) || !nodeIds.has(edge.to)) {
				issues.push({
					code: 'BROKEN_DIAGRAM_EDGE',
					entity: ref,
					message: `${ref} edge references missing node (${edge.from} -> ${edge.to})`
				});
			}
		}

		scanForForbiddenTerms(issues, ref, JSON.stringify(study));
	}

	// Validate journal posts
	const journalSlugs = new Set<string>();
	for (const post of journalPosts) {
		const ref = `journal:${post.slug}`;
		if (!hasNonEmptyText(post.slug)) {
			issues.push({ code: 'EMPTY_SLUG', entity: ref, message: 'Journal post slug is empty' });
		} else if (journalSlugs.has(post.slug)) {
			issues.push({ code: 'DUPLICATE_SLUG', entity: ref, message: `Duplicate journal slug: ${post.slug}` });
		}
		journalSlugs.add(post.slug);

		checkLocalizedText(issues, ref, 'topic', post.topic);
		checkLocalizedText(issues, ref, 'title', post.title);
		checkLocalizedText(issues, ref, 'excerpt', post.excerpt);
		checkLocalizedList(issues, ref, 'tags', post.tags);

		if (post.sections.length === 0) {
			issues.push({
				code: 'EMPTY_SECTIONS',
				entity: ref,
				message: `${ref} must contain at least one section`
			});
		}

		for (let i = 0; i < post.sections.length; i++) {
			const section = post.sections[i];
			const secRef = `${ref}.section[${i}]`;
			checkLocalizedText(issues, secRef, 'heading', section.heading);
			checkLocalizedList(issues, secRef, 'paragraphs', section.paragraphs);
			if (section.bullets) {
				checkLocalizedList(issues, secRef, 'bullets', section.bullets);
			}
			if (section.callout) {
				checkLocalizedText(issues, secRef, 'callout', section.callout);
			}
		}

		if (post.relatedCaseSlug && !caseSlugs.has(post.relatedCaseSlug)) {
			issues.push({
				code: 'BROKEN_RELATED_CASE',
				entity: ref,
				message: `${ref} references unknown case slug "${post.relatedCaseSlug}"`
			});
		}

		scanForForbiddenTerms(issues, ref, JSON.stringify(post));
	}

	return {
		valid: issues.length === 0,
		issues
	};
}
