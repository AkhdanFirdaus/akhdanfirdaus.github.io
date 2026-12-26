export { default as PortfolioGuideModal } from './ui/PortfolioGuideModal.svelte';
export { getAudiencePaths, queryPortfolioGuide } from './use-cases/query-guide';
export { SUGGESTED_QUESTIONS } from './entities/guide';
export type {
	AudienceId,
	AudienceLink,
	AudiencePath,
	GuideAnswer,
	GuideCitation,
	GuideDocument
} from './entities/guide';
