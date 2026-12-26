import { MdsvexArticleRepository } from '$lib/journal/adapters/mdsvex-article-repository';
import { listArticlesWithRepo } from '$lib/journal/use-cases/list-articles';
import { StaticScenarioRepository } from '$lib/lab/adapters/static-scenario-repository';
import { listScenariosWithRepo } from '$lib/lab/use-cases/run-simulation';
import { StaticProfileRepository } from '$lib/profile/adapters/static-profile-repository';
import { getProfile } from '$lib/profile/use-cases/get-profile';
import type { Locale } from '$lib/shared/i18n';
import { StaticCaseRepository } from '$lib/work/adapters/static-case-repository';
import { listCaseStudiesWithRepo } from '$lib/work/use-cases/list-case-studies';
import type { GuideDocument } from '../entities/guide';

const profileRepo = new StaticProfileRepository();
const caseRepo = new StaticCaseRepository();
const scenarioRepo = new StaticScenarioRepository();
const articleRepo = new MdsvexArticleRepository();

function truncateSnippet(text: string, maxLength = 190): string {
	const cleaned = text.replace(/\s+/g, ' ').trim();
	if (cleaned.length <= maxLength) {
		return cleaned;
	}
	const cut = cleaned.slice(0, maxLength);
	const lastSpace = cut.lastIndexOf(' ');
	return `${(lastSpace > 80 ? cut.slice(0, lastSpace) : cut).trim()}…`;
}

function buildLabels(lang: Locale) {
	if (lang === 'id') {
		return {
			profileCategory: 'Profil & Dampak',
			caseCategory: 'Studi Kasus',
			labCategory: 'Engineering Lab',
			journalCategory: 'Jurnal',
			cvCategory: 'Curriculum Vitae',
			impactTitle: 'Metrik Dampak Terverifikasi BTEKLabs',
			overviewTitle: 'Ringkasan Profil & Kepemimpinan',
			experienceTitle: 'Pengalaman & Riwayat Peran',
			researchTitle: 'Riset Akademik & DPoS ITB',
			skillsTitle: 'Keahlian Teknis & Arsitektur',
			contactTitle: 'Kontak & Ketersediaan',
			labOverviewTitle: 'Engineering Lab — Topologi 3D & Simulator',
			labOverviewSnippet:
				'Topologi sistem 3D interaktif yang tersinkronisasi dua arah dengan simulator pipeline rekayasa untuk rilis, IoT, dan otomasi.',
			cvTitle: 'Curriculum Vitae (Siap Cetak)',
			cvSnippet:
				'Ringkasan pengalaman, pendidikan, pencapaian, keahlian, dan riset dalam format siap cetak.'
		};
	}

	return {
		profileCategory: 'Profile & Impact',
		caseCategory: 'Case Study',
		labCategory: 'Engineering Lab',
		journalCategory: 'Journal',
		cvCategory: 'Curriculum Vitae',
		impactTitle: 'Verified BTEKLabs Impact Metrics',
		overviewTitle: 'Profile Overview & Leadership',
		experienceTitle: 'Experience & Role History',
		researchTitle: 'Academic Research & ITB DPoS',
		skillsTitle: 'Technical Skills & Architecture',
		contactTitle: 'Contact & Availability',
		labOverviewTitle: 'Engineering Lab — 3D Topology & Simulator',
		labOverviewSnippet:
			'Interactive 3D system topology synced two-way with deterministic engineering pipeline simulations for release, IoT, and automation.',
		cvTitle: 'Curriculum Vitae (Printable)',
		cvSnippet:
			'Structured summary of experience, education, achievements, skills, and research in a print-ready view.'
	};
}

export function buildPublicCorpus(lang: Locale): GuideDocument[] {
	const profile = getProfile(profileRepo);
	const cases = listCaseStudiesWithRepo(caseRepo, lang);
	const scenarios = listScenariosWithRepo(scenarioRepo);
	const articles = listArticlesWithRepo(articleRepo, lang);
	const labels = buildLabels(lang);

	const docs: GuideDocument[] = [];

	// 1. Profile overview & leadership
	docs.push({
		id: 'profile-overview',
		title: `${profile.fullName} — ${labels.overviewTitle}`,
		category: labels.profileCategory,
		href: `/${lang}/about`,
		snippet: truncateSnippet(profile.shortBio[lang]),
		body: [
			profile.name,
			profile.fullName,
			profile.roleHeadline[lang],
			profile.heroHeadline[lang],
			profile.heroSubheadline[lang],
			profile.shortBio[lang],
			`Co-founder since ${profile.coFounderSince}`,
			`Leadership since ${profile.leadershipSinceYear}`,
			`Latest team size ${profile.latestTeamSize}`,
			...profile.milestones.map((m) => `${m.year} ${m.title[lang]} ${m.description[lang]}`),
			...profile.organizations.map((o) => `${o.role[lang]} ${o.organization} ${o.summary[lang]}`),
			...profile.achievements.map((a) => `${a.year} ${a.title[lang]} ${a.detail[lang]}`)
		].join(' '),
		tags: ['profile', 'leadership', 'about', 'bteklabs', 'founder', 'team', 'milestones']
	});

	// 2. Verified BTEKLabs aggregate impact metrics
	const metricsSummary = profile.impactMetrics
		.map((m) => `${m.value} ${m.label[lang]} (${m.scope[lang]})`)
		.join(' · ');
	docs.push({
		id: 'profile-impact',
		title: labels.impactTitle,
		category: labels.profileCategory,
		href: `/${lang}#impact`,
		snippet: truncateSnippet(metricsSummary),
		body: [
			'BTEKLabs verified impact metrics',
			...profile.impactMetrics.map(
				(m) => `${m.value} ${m.label[lang]} ${m.scope[lang]} ${m.context[lang]}`
			)
		].join(' '),
		tags: ['impact', 'metrics', 'bteklabs', 'downtime', 'delivery', 'results', 'outcomes']
	});

	// 3. Experience & role history
	docs.push({
		id: 'profile-experience',
		title: labels.experienceTitle,
		category: labels.profileCategory,
		href: `/${lang}/about`,
		snippet: truncateSnippet(
			profile.experience
				.map((item) => `${item.role[lang]} at ${item.organization[lang]}`)
				.join('; ')
		),
		body: profile.experience
			.map((item) =>
				[
					item.period[lang],
					item.role[lang],
					item.organization[lang],
					item.location[lang],
					item.summary[lang],
					...item.highlights[lang]
				].join(' ')
			)
			.join(' '),
		tags: ['experience', 'career', 'roles', 'leadership', 'engineering', 'work history']
	});

	// 4. Research summary (ITB / DPoS)
	const research = profile.researchSummary;
	docs.push({
		id: 'profile-research',
		title: `${labels.researchTitle}: ${research.title[lang]}`,
		category: labels.profileCategory,
		href: `/${lang}/about#research`,
		snippet: truncateSnippet(research.overview[lang]),
		body: [
			research.title[lang],
			research.period[lang],
			research.institution,
			research.overview[lang],
			research.status[lang],
			...research.focusAreas[lang],
			...profile.education.map(
				(e) => `${e.degree[lang]} ${e.institution} ${e.focus[lang]} ${e.details[lang]}`
			)
		].join(' '),
		tags: ['research', 'dpos', 'itb', 'consensus', 'security', 'education', 'blockchain']
	});

	// 5. Skills & technical capabilities
	docs.push({
		id: 'profile-skills',
		title: labels.skillsTitle,
		category: labels.profileCategory,
		href: `/${lang}/about`,
		snippet: truncateSnippet(
			profile.skillGroups
				.map((group) => `${group.label[lang]}: ${group.items.join(', ')}`)
				.join(' · ')
		),
		body: profile.skillGroups
			.map((group) => `${group.label[lang]} ${group.items.join(' ')}`)
			.join(' '),
		tags: ['skills', 'stack', 'architecture', 'devops', 'iot', 'security', 'automation']
	});

	// 6. Contact & links
	docs.push({
		id: 'profile-contact',
		title: labels.contactTitle,
		category: labels.profileCategory,
		href: `/${lang}#contact`,
		snippet: `${profile.contact.location[lang]} · ${profile.contact.email}`,
		body: [
			'contact email linkedin github location collaborate reach out',
			profile.contact.email,
			profile.contact.location[lang],
			profile.contact.linkedin,
			profile.contact.github
		].join(' '),
		tags: ['contact', 'email', 'linkedin', 'github', 'location']
	});

	// 7. Case studies
	for (const study of cases) {
		docs.push({
			id: `case-${study.slug}`,
			title: study.title,
			category: `${labels.caseCategory} · ${study.category}`,
			href: `/${lang}/work/${study.slug}`,
			snippet: truncateSnippet(`${study.tagline} ${study.outcome}`),
			body: [
				study.title,
				study.tagline,
				study.category,
				study.summary,
				study.challenge,
				study.role,
				...study.approach,
				study.outcome,
				study.metricsNote,
				...study.tags,
				...study.stack,
				study.architecture.caption,
				...study.architecture.nodes.map((n) => `${n.label} ${n.detail}`)
			].join(' '),
			tags: [...study.tags, ...study.stack, study.slug, study.labScenarioId]
		});
	}

	// 8. Engineering Lab scenarios
	for (const scenario of scenarios) {
		docs.push({
			id: `lab-${scenario.id}`,
			title: `${scenario.title[lang]} — ${labels.labCategory}`,
			category: labels.labCategory,
			href: `/${lang}/lab?scenario=${scenario.id}`,
			snippet: truncateSnippet(scenario.subtitle[lang]),
			body: [
				scenario.id,
				scenario.title[lang],
				scenario.subtitle[lang],
				scenario.disclaimer[lang],
				...scenario.stages.map(
					(stage) => `${stage.label[lang]} ${stage.description[lang]} ${stage.passDetail[lang]}`
				),
				...scenario.conditions.map(
					(cond) => `${cond.label[lang]} ${cond.summary[lang]} ${cond.resultTitle[lang]}`
				)
			].join(' '),
			tags: ['lab', 'simulation', 'interactive', scenario.id, scenario.relatedCaseSlug]
		});
	}

	// 9. Journal articles
	for (const article of articles) {
		docs.push({
			id: `journal-${article.slug}`,
			title: article.title,
			category: `${labels.journalCategory} · ${article.topic}`,
			href: `/${lang}/journal/${article.slug}`,
			snippet: truncateSnippet(article.excerpt),
			body: [
				article.title,
				article.topic,
				article.excerpt,
				...article.tags,
				article.relatedCaseSlug ?? ''
			].join(' '),
			tags: [...article.tags, article.topic, article.slug]
		});
	}

	// 10. Static entry: Unified Interactive Engineering Lab (3D Topology + Simulator)
	docs.push({
		id: 'page-lab',
		title: labels.labOverviewTitle,
		category: labels.labCategory,
		href: `/${lang}/lab`,
		snippet: labels.labOverviewSnippet,
		body: [
			labels.labOverviewTitle,
			labels.labOverviewSnippet,
			'3d interactive spatial topology simulator engineering lab pipeline security validation gate'
		].join(' '),
		tags: ['lab', '3d', 'topology', 'interactive', 'spatial', 'simulator', 'simulation']
	});

	// 11. Static entry: Printable CV
	docs.push({
		id: 'page-cv',
		title: labels.cvTitle,
		category: labels.cvCategory,
		href: `/${lang}/cv`,
		snippet: labels.cvSnippet,
		body: [
			labels.cvTitle,
			labels.cvSnippet,
			'cv resume printable pdf experience education skills achievements research',
			profile.fullName
		].join(' '),
		tags: ['cv', 'resume', 'printable', 'pdf', 'career']
	});

	return docs;
}
