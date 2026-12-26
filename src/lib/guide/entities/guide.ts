import type { LocalizedList } from '$lib/shared/i18n';

export type AudienceId = 'client' | 'recruiter' | 'engineer';

export interface AudienceLink {
	label: string;
	href: string;
	detail: string;
}

export interface AudiencePath {
	id: AudienceId;
	label: string;
	tagline: string;
	rationale: string;
	links: AudienceLink[];
}

export interface GuideCitation {
	title: string;
	category: string;
	href: string;
	snippet: string;
}

export interface GuideDocument {
	id: string;
	title: string;
	category: string;
	href: string;
	snippet: string;
	body: string;
	tags: string[];
}

export interface GuideAnswer {
	matched: boolean;
	summary: string;
	citations: GuideCitation[];
	suggestedAction?: {
		label: string;
		href: string;
	};
}

export const SUGGESTED_QUESTIONS: LocalizedList = {
	en: [
		'What verified impact and metrics came from BTEKLabs?',
		'How is IoT telemetry and security architected?',
		'Tell me about leadership and ITB DPoS research.',
		'Where can I try the Engineering Lab or 3D Explore?'
	],
	id: [
		'Apa dampak dan metrik terverifikasi dari BTEKLabs?',
		'Bagaimana arsitektur telemetri IoT dan keamanannya?',
		'Ceritakan kepemimpinan dan riset DPoS di ITB.',
		'Di mana mencoba Engineering Lab atau Eksplorasi 3D?'
	]
};
