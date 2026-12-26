import type { Locale } from '$lib/shared/i18n';
import { buildPublicCorpus } from '../adapters/public-corpus-builder';
import type { AudiencePath, GuideAnswer, GuideDocument } from '../entities/guide';

const STOP_WORDS = new Set([
	'a',
	'an',
	'the',
	'and',
	'or',
	'of',
	'to',
	'in',
	'on',
	'for',
	'with',
	'about',
	'is',
	'are',
	'was',
	'what',
	'how',
	'where',
	'who',
	'can',
	'me',
	'tell',
	'show',
	'from',
	'your',
	'you',
	'i',
	'do',
	'did',
	'any',
	'that',
	'this',
	'yang',
	'dan',
	'atau',
	'di',
	'ke',
	'dari',
	'untuk',
	'dengan',
	'tentang',
	'apa',
	'bagaimana',
	'mana',
	'siapa',
	'bisa',
	'saya',
	'anda',
	'ini',
	'itu',
	'ada',
	'pada',
	'sebagai',
	'ceritakan'
]);

/** Bidirectional EN/ID domain synonym groups for deterministic query expansion. */
const SYNONYM_GROUPS: readonly (readonly string[])[] = [
	[
		'security',
		'keamanan',
		'secure',
		'aman',
		'tls',
		'encryption',
		'enkripsi',
		'collusion',
		'kolusi'
	],
	['automation', 'otomasi', 'automated', 'otomatis', 'workflow', 'pipeline'],
	['leadership', 'kepemimpinan', 'lead', 'leader', 'founder', 'cofounder', 'tim', 'team'],
	['research', 'riset', 'penelitian', 'academic', 'akademik', 'thesis', 'skripsi', 'itb'],
	[
		'competition',
		'lomba',
		'kompetisi',
		'grassroots',
		'komunitas',
		'community',
		'certificate',
		'sertifikat'
	],
	['experience', 'pengalaman', 'career', 'karier', 'karir', 'work', 'pekerjaan', 'role', 'peran'],
	[
		'contact',
		'kontak',
		'email',
		'reach',
		'hubungi',
		'collaborate',
		'kolaborasi',
		'linkedin',
		'github'
	],
	['dpos', 'consensus', 'konsensus', 'blockchain', 'collusion'],
	['iot', 'sensor', 'telemetry', 'telemetri', 'mqtt', 'influxdb', 'device', 'perangkat'],
	['cicd', 'ci/cd', 'release', 'rilis', 'deploy', 'deployment', 'devops', 'docker', 'container'],
	[
		'downtime',
		'uptime',
		'reliability',
		'keandalan',
		'availability',
		'impact',
		'dampak',
		'metrics',
		'metrik'
	],
	['cv', 'resume', 'pdf', 'printable', 'cetak', 'curriculum', 'vitae'],
	[
		'lab',
		'simulation',
		'simulasi',
		'interactive',
		'interaktif',
		'sandbox',
		'3d',
		'spatial',
		'spasial',
		'topology',
		'topologi',
		'simulator'
	],
	['journal', 'jurnal', 'article', 'artikel', 'writing', 'tulisan'],
	['education', 'pendidikan', 'university', 'universitas', 'degree', 'gelar', 'itb'],
	['skills', 'keahlian', 'stack', 'tech', 'teknologi', 'architecture', 'arsitektur']
];

const SYNONYM_MAP = new Map<string, Set<string>>();
for (const group of SYNONYM_GROUPS) {
	for (const term of group) {
		const existing = SYNONYM_MAP.get(term) ?? new Set<string>();
		for (const peer of group) {
			if (peer !== term) {
				existing.add(peer);
			}
		}
		SYNONYM_MAP.set(term, existing);
	}
}

const MIN_MATCH_SCORE = 3.5;

function tokenize(text: string): string[] {
	const normalized = text
		.toLowerCase()
		.replace(/ci\/cd/g, 'cicd')
		.replace(/co-founder/g, 'cofounder')
		.replace(/[^a-z0-9\s-]/g, ' ')
		.replace(/\s+/g, ' ')
		.trim();

	if (!normalized) {
		return [];
	}

	const rawTokens = normalized.split(' ').flatMap((token) => {
		if (token.includes('-')) {
			return [token, ...token.split('-')];
		}
		return [token];
	});

	return rawTokens.filter((token) => token.length >= 2 && !STOP_WORDS.has(token));
}

function expandTokens(tokens: string[]): Map<string, { weight: number; canonical: string }> {
	const expanded = new Map<string, { weight: number; canonical: string }>();

	for (const token of tokens) {
		expanded.set(token, { weight: 1, canonical: token });

		const synonyms = SYNONYM_MAP.get(token);
		if (!synonyms) continue;

		for (const synonym of synonyms) {
			if (!expanded.has(synonym)) {
				expanded.set(synonym, { weight: 0.72, canonical: token });
			}
		}
	}

	return expanded;
}

function normalizeForSubstring(text: string): string {
	return text
		.toLowerCase()
		.replace(/ci\/cd/g, 'cicd')
		.replace(/co-founder/g, 'cofounder');
}

function scoreDocument(
	doc: GuideDocument,
	expandedTerms: Map<string, { weight: number; canonical: string }>
): number {
	const titleNorm = normalizeForSubstring(doc.title);
	const categoryNorm = normalizeForSubstring(doc.category);
	const snippetNorm = normalizeForSubstring(doc.snippet);
	const tagsNorm = doc.tags.map((tag) => normalizeForSubstring(tag));
	const bodyNorm = normalizeForSubstring(doc.body);

	const titleTokens = new Set(tokenize(doc.title));
	const tagTokens = new Set(doc.tags.flatMap((tag) => tokenize(tag)));
	const bodyTokens = new Set(tokenize(doc.body));

	const matchedCanonicals = new Set<string>();
	let score = 0;

	for (const [term, meta] of expandedTerms.entries()) {
		let termScore = 0;

		if (titleTokens.has(term)) {
			termScore = 4.5;
		} else if (titleNorm.includes(term) && term.length >= 4) {
			termScore = 3.2;
		} else if (tagTokens.has(term) || tagsNorm.some((t) => t === term)) {
			termScore = 3.6;
		} else if (categoryNorm.includes(term) && term.length >= 3) {
			termScore = 2.4;
		} else if (bodyTokens.has(term)) {
			termScore = snippetNorm.includes(term) ? 2.2 : 1.5;
		} else if (bodyNorm.includes(term) && term.length >= 5) {
			termScore = 1.0;
		}

		if (termScore > 0) {
			score += termScore * meta.weight;
			matchedCanonicals.add(meta.canonical);
		}
	}

	// Small bonus for matching multiple distinct query concepts
	if (matchedCanonicals.size > 1) {
		score += (matchedCanonicals.size - 1) * 1.4;
	}

	return score;
}

export function getAudiencePaths(lang: Locale): AudiencePath[] {
	if (lang === 'id') {
		return [
			{
				id: 'client',
				label: 'Klien & Mitra',
				tagline: 'Dampak nyata, pengiriman andal, hasil terukur',
				rationale:
					'Mulai dari metrik terverifikasi BTEKLabs, studi kasus produksi, hingga simulasi cara rilis aman bekerja.',
				links: [
					{
						label: 'Metrik Dampak BTEKLabs',
						href: `/${lang}#impact`,
						detail: 'Empat metrik agregat terverifikasi dari operasional BTEKLabs.'
					},
					{
						label: 'Studi Kasus IoT Real-Time',
						href: `/${lang}/work/real-time-iot-monitoring`,
						detail: 'Arsitektur telemetri terenkripsi dan pemantauan berbatas privasi.'
					},
					{
						label: 'Hubungi & Diskusi Proyek',
						href: `/${lang}#contact`,
						detail: 'Jalur langsung via email, LinkedIn, atau GitHub.'
					}
				]
			},
			{
				id: 'recruiter',
				label: 'Perekrut & Hiring',
				tagline: 'Kepemimpinan, riwayat peran, dan CV siap cetak',
				rationale:
					'Lihat ringkasan pengalaman lintas peran, fondasi akademik di ITB, dan unduh versi cetak CV.',
				links: [
					{
						label: 'Profil & Pengalaman Lengkap',
						href: `/${lang}/about`,
						detail: 'Perjalanan karier, kepemimpinan tim, organisasi, dan pencapaian.'
					},
					{
						label: 'Curriculum Vitae (Siap Cetak)',
						href: `/${lang}/cv`,
						detail: 'Ringkasan terstruktur pengalaman, pendidikan, dan keahlian.'
					},
					{
						label: 'Riset Konsensus DPoS ITB',
						href: `/${lang}/about#research`,
						detail: 'Fokus penelitian deteksi pola kolusi pada konsensus DPoS.'
					}
				]
			},
			{
				id: 'engineer',
				label: 'Engineer & Peneliti',
				tagline: 'Arsitektur, topologi 3D, dan simulasi pipeline',
				rationale:
					'Telusuri topologi sistem 3D interaktif serta simulasi CI/CD dan IoT di Lab, studi kasus rilis, dan tulisan teknis di jurnal.',
				links: [
					{
						label: 'Engineering Lab (Topologi 3D & Simulator)',
						href: `/${lang}/lab`,
						detail: 'Jalankan skenario rilis, validasi IoT, dan otomasi kompetisi.'
					},
					{
						label: 'Studi Kasus Tata Kelola Rilis CI/CD',
						href: `/${lang}/work/ci-cd-release-governance`,
						detail: 'Arsitektur gerbang rilis otomatis dan verifikasi keamanan.'
					},
					{
						label: 'Jurnal: Kolusi di DPoS',
						href: `/${lang}/journal/detecting-collusion-patterns-in-dpos-consensus`,
						detail: 'Catatan teknis tentang ketahanan dan keamanan konsensus.'
					}
				]
			}
		];
	}

	return [
		{
			id: 'client',
			label: 'Client & Partner',
			tagline: 'Real outcomes, reliable delivery, measurable impact',
			rationale:
				'Start with verified BTEKLabs aggregate metrics, anonymized production case studies, and direct contact.',
			links: [
				{
					label: 'Verified BTEKLabs Impact',
					href: `/${lang}#impact`,
					detail: 'Four verified aggregate metrics from BTEKLabs operations.'
				},
				{
					label: 'Real-Time IoT Case Study',
					href: `/${lang}/work/real-time-iot-monitoring`,
					detail: 'Encrypted telemetry architecture and privacy-bounded monitoring.'
				},
				{
					label: 'Contact & Project Inquiry',
					href: `/${lang}#contact`,
					detail: 'Direct channels via email, LinkedIn, or GitHub.'
				}
			]
		},
		{
			id: 'recruiter',
			label: 'Recruiter & Hiring',
			tagline: 'Leadership scope, experience timeline, and printable CV',
			rationale:
				'Review role history, team leadership milestones, ITB research background, and print-ready CV.',
			links: [
				{
					label: 'Full Profile & Experience',
					href: `/${lang}/about`,
					detail: 'Career path, leadership scope, organizations, and achievements.'
				},
				{
					label: 'Curriculum Vitae (Printable)',
					href: `/${lang}/cv`,
					detail: 'Structured summary of experience, education, and skills.'
				},
				{
					label: 'ITB DPoS Research Summary',
					href: `/${lang}/about#research`,
					detail: 'Academic work on detecting collusion patterns in DPoS consensus.'
				}
			]
		},
		{
			id: 'engineer',
			label: 'Engineer & Researcher',
			tagline: 'Architecture, 3D topology, and interactive pipelines',
			rationale:
				'Dive into the interactive 3D topology and simulated CI/CD and IoT pipelines in the Lab, release case studies, and technical journal essays.',
			links: [
				{
					label: 'Engineering Lab (3D Topology & Simulator)',
					href: `/${lang}/lab`,
					detail: 'Run release, IoT validation, and competition automation scenarios.'
				},
				{
					label: 'CI/CD Release Governance Case Study',
					href: `/${lang}/work/ci-cd-release-governance`,
					detail: 'Automated release gates and security verification architecture.'
				},
				{
					label: 'Journal: Collusion in DPoS',
					href: `/${lang}/journal/detecting-collusion-patterns-in-dpos-consensus`,
					detail: 'Technical notes on consensus security and resilience.'
				}
			]
		}
	];
}

export function queryPortfolioGuide(lang: Locale, query: string): GuideAnswer {
	const tokens = tokenize(query);

	if (tokens.length === 0) {
		return {
			matched: false,
			summary:
				lang === 'id'
					? 'Masukkan kata kunci seperti BTEKLabs, IoT, keamanan, DPoS, Engineering Lab, atau CV untuk mencari jawaban dari portofolio publik.'
					: 'Enter keywords like BTEKLabs, IoT, security, DPoS, Engineering Lab, or CV to search the public portfolio.',
			citations: [],
			suggestedAction: {
				label: lang === 'id' ? 'Hubungi via Kontak' : 'Reach out via Contact',
				href: `/${lang}#contact`
			}
		};
	}

	const expanded = expandTokens(tokens);
	const corpus = buildPublicCorpus(lang);

	const ranked = corpus
		.map((doc) => ({ doc, score: scoreDocument(doc, expanded) }))
		.filter((entry) => entry.score >= MIN_MATCH_SCORE)
		.sort((a, b) => b.score - a.score)
		.slice(0, 3);

	if (ranked.length === 0) {
		return {
			matched: false,
			summary:
				lang === 'id'
					? `Maaf, informasi tentang "${query.trim()}" tidak ditemukan di data portofolio publik ini. Anda dapat menghubungi langsung melalui halaman Kontak jika ingin menanyakan detail lebih lanjut.`
					: `Sorry, "${query.trim()}" is not covered in this public portfolio. You can reach out directly via Contact if you would like to ask further.`,
			citations: [],
			suggestedAction: {
				label: lang === 'id' ? 'Buka bagian Kontak' : 'Go to Contact section',
				href: `/${lang}#contact`
			}
		};
	}

	const top = ranked[0].doc;
	const otherTitles = ranked.slice(1).map((entry) => entry.doc.title);

	const summary =
		lang === 'id'
			? otherTitles.length > 0
				? `Sumber paling relevan: ${top.title}. ${top.snippet} Sumber terkait lainnya: ${otherTitles.join(', ')}.`
				: `Sumber paling relevan: ${top.title}. ${top.snippet}`
			: otherTitles.length > 0
				? `Best match: ${top.title}. ${top.snippet} Related sources: ${otherTitles.join(', ')}.`
				: `Best match: ${top.title}. ${top.snippet}`;

	return {
		matched: true,
		summary,
		citations: ranked.map(({ doc }) => ({
			title: doc.title,
			category: doc.category,
			href: doc.href,
			snippet: doc.snippet
		}))
	};
}
