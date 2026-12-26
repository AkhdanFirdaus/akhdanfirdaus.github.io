import { LOCALES, type LocalizedList, type LocalizedText } from '$lib/shared/i18n';

export interface ImpactMetric {
	id: string;
	value: string;
	label: LocalizedText;
	scope: LocalizedText;
	context: LocalizedText;
}

export interface MilestoneItem {
	id: string;
	year: string;
	title: LocalizedText;
	description: LocalizedText;
}

export interface ExperienceItem {
	id: string;
	period: LocalizedText;
	role: LocalizedText;
	organization: LocalizedText;
	location: LocalizedText;
	summary: LocalizedText;
	highlights: LocalizedList;
}

export interface EducationItem {
	id: string;
	period: LocalizedText;
	degree: LocalizedText;
	institution: string;
	gpa?: string;
	focus: LocalizedText;
	details: LocalizedText;
}

export interface OrganizationItem {
	id: string;
	period: LocalizedText;
	role: LocalizedText;
	organization: string;
	summary: LocalizedText;
}

export interface AchievementItem {
	id: string;
	year: string;
	title: LocalizedText;
	detail: LocalizedText;
}

export interface SkillGroup {
	id: string;
	label: LocalizedText;
	items: string[];
}

export interface PublicContact {
	email: string;
	linkedin: string;
	github: string;
	location: LocalizedText;
}

export interface ResearchSummary {
	title: LocalizedText;
	period: LocalizedText;
	institution: string;
	overview: LocalizedText;
	focusAreas: LocalizedList;
	status: LocalizedText;
}

export interface PublicProfile {
	name: string;
	fullName: string;
	wordmark: string;
	journalName: string;
	roleHeadline: LocalizedText;
	heroHeadline: LocalizedText;
	heroSubheadline: LocalizedText;
	shortBio: LocalizedText;
	careerStartYear: number;
	coFounderSince: string;
	leadershipSinceYear: number;
	latestTeamSize: string;
	contact: PublicContact;
	cvPdfPath?: string;
	portraitPath?: string;
	impactMetrics: ImpactMetric[];
	milestones: MilestoneItem[];
	experience: ExperienceItem[];
	education: EducationItem[];
	organizations: OrganizationItem[];
	achievements: AchievementItem[];
	skillGroups: SkillGroup[];
	researchSummary: ResearchSummary;
}

export interface ProfileValidationIssue {
	code: string;
	message: string;
	entity?: string;
}

export interface ProfileValidationResult {
	valid: boolean;
	issues: ProfileValidationIssue[];
}

const EXPECTED_IMPACT_METRIC_COUNT = 4;

/** Forbidden internal/client/project identifiers that must never appear in the public profile. */
const FORBIDDEN_PUBLIC_TERMS: readonly string[] = [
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

function hasNonEmptyText(value: unknown): value is string {
	return typeof value === 'string' && value.trim().length > 0;
}

function escapeRegExp(value: string): string {
	return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function checkLocalizedText(
	issues: ProfileValidationIssue[],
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

function checkImpactMetric(issues: ProfileValidationIssue[], metric: ImpactMetric): void {
	const ref = `metric:${metric.id}`;
	if (!hasNonEmptyText(metric.value)) {
		issues.push({ code: 'EMPTY_FIELD', entity: ref, message: `${ref}.value is empty` });
	}
	checkLocalizedText(issues, ref, 'label', metric.label);
	checkLocalizedText(issues, ref, 'scope', metric.scope);
	checkLocalizedText(issues, ref, 'context', metric.context);
}

function scanForForbiddenTerms(issues: ProfileValidationIssue[], serialized: string): void {
	for (const term of FORBIDDEN_PUBLIC_TERMS) {
		const pattern = new RegExp(`\\b${escapeRegExp(term)}\\b`, 'i');
		if (!pattern.test(serialized)) continue;
		issues.push({
			code: 'FORBIDDEN_CLIENT_NAME',
			entity: 'profile',
			message: `profile contains restricted term "${term}"`
		});
	}
}

export function validateProfile(profile: PublicProfile): ProfileValidationResult {
	const issues: ProfileValidationIssue[] = [];

	checkLocalizedText(issues, 'profile', 'roleHeadline', profile.roleHeadline);
	checkLocalizedText(issues, 'profile', 'heroHeadline', profile.heroHeadline);
	checkLocalizedText(issues, 'profile', 'heroSubheadline', profile.heroSubheadline);
	checkLocalizedText(issues, 'profile', 'shortBio', profile.shortBio);

	if (profile.impactMetrics.length !== EXPECTED_IMPACT_METRIC_COUNT) {
		issues.push({
			code: 'IMPACT_METRIC_COUNT',
			entity: 'profile.impactMetrics',
			message: `Expected ${EXPECTED_IMPACT_METRIC_COUNT} verified BTEKLabs aggregate metrics, got ${profile.impactMetrics.length}`
		});
	}

	for (const metric of profile.impactMetrics) {
		checkImpactMetric(issues, metric);
	}

	scanForForbiddenTerms(issues, JSON.stringify(profile));

	return {
		valid: issues.length === 0,
		issues
	};
}
