import { StaticProfileRepository } from './adapters/static-profile-repository';
import type { PublicProfile } from './entities/profile';
import { getProfile, validateProfile } from './use-cases/get-profile';

const defaultProfileRepository = new StaticProfileRepository();

export function getPublicProfile(): PublicProfile {
	return getProfile(defaultProfileRepository);
}

export { validateProfile };
export { default as ImpactSection } from './ui/ImpactSection.svelte';
export { default as ApproachSection } from './ui/ApproachSection.svelte';
export { default as AboutPreviewSection } from './ui/AboutPreviewSection.svelte';
export { default as ContactSection } from './ui/ContactSection.svelte';
export type {
	AchievementItem,
	EducationItem,
	ExperienceItem,
	ImpactMetric,
	MilestoneItem,
	OrganizationItem,
	ProfileValidationIssue,
	ProfileValidationResult,
	PublicContact,
	PublicProfile,
	ResearchSummary,
	SkillGroup
} from './entities/profile';
