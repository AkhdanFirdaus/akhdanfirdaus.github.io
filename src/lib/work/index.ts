import type { Locale } from '$lib/shared';
import { StaticCaseRepository } from './adapters/static-case-repository';
import {
	validateCaseStudies,
	type CaseStudyLocalized
} from './entities/case-study';
import { getCaseStudyWithRepo } from './use-cases/get-case-study';
import { listCaseSlugsWithRepo, listCaseStudiesWithRepo } from './use-cases/list-case-studies';

const defaultCaseRepository = new StaticCaseRepository();

export function listCaseStudies(lang: Locale): CaseStudyLocalized[] {
	return listCaseStudiesWithRepo(defaultCaseRepository, lang);
}

export function getCaseStudy(lang: Locale, slug: string): CaseStudyLocalized | undefined {
	return getCaseStudyWithRepo(defaultCaseRepository, lang, slug);
}

export function getAllCaseSlugs(): string[] {
	return listCaseSlugsWithRepo(defaultCaseRepository);
}

export { validateCaseStudies };
export { default as CaseViewer } from './ui/CaseViewer.svelte';
export { default as ArchitectureDiagram } from './ui/ArchitectureDiagram.svelte';
export type {
	ArchitectureEdge,
	ArchitectureLayer,
	ArchitectureNode,
	CaseStudy,
	CaseStudyDiagram,
	CaseStudyLabScenarioRef,
	CaseStudyLocalized,
	CaseStudyValidationIssue,
	CaseStudyValidationResult
} from './entities/case-study';
