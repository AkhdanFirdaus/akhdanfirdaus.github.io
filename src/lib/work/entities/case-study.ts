import { LOCALES, type Locale, type LocalizedList, type LocalizedText } from '$lib/shared/i18n';

export type CaseStudyLabScenarioRef = 'release' | 'iot' | 'competition';

export type ArchitectureLayer = 'edge' | 'platform' | 'security' | 'data' | 'workflow';

export interface ArchitectureNode {
	id: string;
	label: LocalizedText;
	detail: LocalizedText;
	layer: ArchitectureLayer;
	/** Normalized SVG coordinate (0-100) for conceptual diagram rendering. */
	x: number;
	/** Normalized SVG coordinate (0-100) for conceptual diagram rendering. */
	y: number;
}

export interface ArchitectureEdge {
	from: string;
	to: string;
	label?: LocalizedText;
	variant?: 'solid' | 'dashed';
}

export interface CaseStudyDiagram {
	caption: LocalizedText;
	nodes: ArchitectureNode[];
	edges: ArchitectureEdge[];
}

export interface CaseStudy {
	slug: string;
	order: number;
	year: string;
	featured: boolean;
	category: LocalizedText;
	title: LocalizedText;
	tagline: LocalizedText;
	summary: LocalizedText;
	challenge: LocalizedText;
	role: LocalizedText;
	approach: LocalizedList;
	outcome: LocalizedText;
	metricsNote: LocalizedText;
	tags: LocalizedList;
	stack: string[];
	labScenarioId: CaseStudyLabScenarioRef;
	labCtaLabel: LocalizedText;
	architecture: CaseStudyDiagram;
}

export interface CaseStudyLocalized {
	slug: string;
	order: number;
	year: string;
	featured: boolean;
	category: string;
	title: string;
	tagline: string;
	summary: string;
	challenge: string;
	role: string;
	approach: string[];
	outcome: string;
	metricsNote: string;
	tags: string[];
	stack: string[];
	labScenarioId: CaseStudyLabScenarioRef;
	labCtaLabel: string;
	architecture: {
		caption: string;
		nodes: Array<{
			id: string;
			label: string;
			detail: string;
			layer: ArchitectureLayer;
			x: number;
			y: number;
		}>;
		edges: Array<{
			from: string;
			to: string;
			label?: string;
			variant: 'solid' | 'dashed';
		}>;
	};
}

export interface CaseStudyValidationIssue {
	code: string;
	message: string;
	entity?: string;
}

export interface CaseStudyValidationResult {
	valid: boolean;
	issues: CaseStudyValidationIssue[];
}

/** Forbidden internal/client/project identifiers that must never appear in public case studies. */
export const FORBIDDEN_CLIENT_TERMS: readonly string[] = [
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

export function localizeCaseStudy(item: CaseStudy, lang: Locale): CaseStudyLocalized {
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

function hasNonEmptyText(value: unknown): value is string {
	return typeof value === 'string' && value.trim().length > 0;
}

function escapeRegExp(value: string): string {
	return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function checkLocalizedText(
	issues: CaseStudyValidationIssue[],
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
	issues: CaseStudyValidationIssue[],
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
	issues: CaseStudyValidationIssue[],
	entity: string,
	serialized: string
): void {
	for (const term of FORBIDDEN_CLIENT_TERMS) {
		const pattern = new RegExp(`\\b${escapeRegExp(term)}\\b`, 'i');
		if (!pattern.test(serialized)) continue;
		issues.push({
			code: 'FORBIDDEN_CLIENT_NAME',
			entity,
			message: `${entity} contains restricted term "${term}"`
		});
	}
}

function checkDiagram(
	issues: CaseStudyValidationIssue[],
	ref: string,
	diagram: CaseStudyDiagram
): void {
	checkLocalizedText(issues, ref, 'architecture.caption', diagram.caption);

	const nodeIds = new Set(diagram.nodes.map((node) => node.id));
	if (diagram.nodes.length < 3) {
		issues.push({
			code: 'INVALID_DIAGRAM',
			entity: ref,
			message: `${ref} architecture diagram needs at least 3 nodes`
		});
	}

	for (const node of diagram.nodes) {
		checkLocalizedText(issues, `${ref}.node:${node.id}`, 'label', node.label);
		checkLocalizedText(issues, `${ref}.node:${node.id}`, 'detail', node.detail);
	}

	for (const edge of diagram.edges) {
		if (nodeIds.has(edge.from) && nodeIds.has(edge.to)) continue;
		issues.push({
			code: 'BROKEN_DIAGRAM_EDGE',
			entity: ref,
			message: `${ref} edge references missing node (${edge.from} -> ${edge.to})`
		});
	}
}

function validateSingleCaseStudy(
	issues: CaseStudyValidationIssue[],
	study: CaseStudy,
	seenSlugs: Set<string>
): void {
	const ref = `case:${study.slug}`;
	if (!hasNonEmptyText(study.slug)) {
		issues.push({ code: 'EMPTY_SLUG', entity: ref, message: 'Case study slug is empty' });
	} else if (seenSlugs.has(study.slug)) {
		issues.push({
			code: 'DUPLICATE_SLUG',
			entity: ref,
			message: `Duplicate case slug: ${study.slug}`
		});
	}
	seenSlugs.add(study.slug);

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
	checkDiagram(issues, ref, study.architecture);
	scanForForbiddenTerms(issues, ref, JSON.stringify(study));
}

export function validateCaseStudies(studies: readonly CaseStudy[]): CaseStudyValidationResult {
	const issues: CaseStudyValidationIssue[] = [];
	const seenSlugs = new Set<string>();

	for (const study of studies) {
		validateSingleCaseStudy(issues, study, seenSlugs);
	}

	return {
		valid: issues.length === 0,
		issues
	};
}
