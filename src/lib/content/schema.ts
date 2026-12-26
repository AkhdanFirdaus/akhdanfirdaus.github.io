export type Locale = 'en' | 'id';

export type LocalizedText = Record<Locale, string>;

export type LocalizedList = Record<Locale, string[]>;

export type LabScenarioId = 'release' | 'iot' | 'competition';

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
	labScenarioId: LabScenarioId;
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
	labScenarioId: LabScenarioId;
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

export interface JournalSection {
	heading: LocalizedText;
	paragraphs: LocalizedList;
	bullets?: LocalizedList;
	callout?: LocalizedText;
}

export interface JournalPost {
	slug: string;
	publishedAt: string;
	updatedAt?: string;
	readingTimeMinutes: number;
	topic: LocalizedText;
	title: LocalizedText;
	excerpt: LocalizedText;
	tags: LocalizedList;
	sections: JournalSection[];
	relatedCaseSlug?: string;
}

export interface JournalPostLocalized {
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
	researchSummary: {
		title: LocalizedText;
		period: LocalizedText;
		institution: string;
		overview: LocalizedText;
		focusAreas: LocalizedList;
		status: LocalizedText;
	};
}

export interface ValidationIssue {
	code: string;
	message: string;
	entity?: string;
}

export interface ValidationResult {
	valid: boolean;
	issues: ValidationIssue[];
}
