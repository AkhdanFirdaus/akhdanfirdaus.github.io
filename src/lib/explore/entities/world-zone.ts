import { FORBIDDEN_CLIENT_TERMS } from '$lib/work/entities/case-study';

export type ZoneId = 'iot' | 'delivery' | 'security' | 'community' | 'journal';

export type ZoneLabScenarioRef = 'iot' | 'release' | 'competition';

export const ZONE_ORDER: readonly ZoneId[] = [
	'iot',
	'delivery',
	'security',
	'community',
	'journal'
] as const;

export const DEFAULT_ACTIVE_ZONE: ZoneId = 'iot';

export interface LocalizedText {
	readonly en: string;
	readonly id: string;
}

export interface LocalizedList {
	readonly en: readonly string[];
	readonly id: readonly string[];
}

export interface ZoneLinkSpec {
	readonly kind: 'case' | 'lab' | 'journal' | 'about' | 'cv';
	readonly path: string;
	readonly query?: string;
	readonly label: LocalizedText;
	readonly variant: 'primary' | 'secondary';
}

export interface WorldZoneSpec {
	readonly id: ZoneId;
	readonly index: number;
	readonly indexLabel: string;
	readonly shortcut: string;
	readonly accentHex: string;
	readonly glowHex: string;
	readonly edgeHex: string;
	readonly slabHex: string;
	readonly emissiveHex: string;
	readonly position3D: readonly [number, number, number];
	readonly cameraPosition: readonly [number, number, number];
	readonly cameraTarget: readonly [number, number, number];
	readonly map2D: {
		readonly x: number;
		readonly y: number;
	};
	readonly relatedCaseSlug?: string;
	readonly relatedLabScenario?: ZoneLabScenarioRef;
	readonly primaryPath?: string;
	readonly secondaryPath?: string;
	readonly shortTitle: LocalizedText;
	readonly title: LocalizedText;
	readonly subtitle: LocalizedText;
	readonly summary: LocalizedText;
	readonly highlights: LocalizedList;
	readonly actionLabel: LocalizedText;
	readonly actionHeadline: LocalizedText;
	readonly actionDetail: LocalizedText;
	readonly actionMetric: LocalizedText;
	readonly links: readonly ZoneLinkSpec[];
}

export interface WorldConnection {
	readonly id: string;
	readonly from: ZoneId;
	readonly to: ZoneId;
	readonly colorHex: string;
	readonly label: LocalizedText;
}

export interface WorldValidationIssue {
	readonly code:
		| 'INVALID_ZONE_COUNT'
		| 'DUPLICATE_ZONE_ID'
		| 'MISSING_ZONE_ID'
		| 'EMPTY_LOCALIZED_TEXT'
		| 'HIGHLIGHT_PARITY_MISMATCH'
		| 'INVALID_HEX_COLOR'
		| 'INVALID_CONNECTION'
		| 'FORBIDDEN_CLIENT_NAME';
	readonly ref: string;
	readonly message: string;
}

export interface WorldValidationResult {
	readonly valid: boolean;
	readonly issues: readonly WorldValidationIssue[];
}

export interface ZoneActionResult {
	readonly zoneId: ZoneId;
	readonly runCount: number;
	readonly synthetic: true;
	readonly headline: string;
	readonly detail: string;
	readonly metric: string;
}

export const WORLD_ZONES: readonly WorldZoneSpec[] = [
	{
		id: 'iot',
		index: 0,
		indexLabel: '01',
		shortcut: '1',
		accentHex: '#8CE1BC',
		glowHex: '#8CE1BC',
		edgeHex: '#59B997',
		slabHex: '#173B34',
		emissiveHex: '#0B4B3F',
		position3D: [-3.4, 0.0, 1.35],
		cameraPosition: [-0.35, 4.1, 6.25],
		cameraTarget: [-2.85, 0.3, 1.1],
		map2D: { x: 162, y: 238 },
		relatedCaseSlug: 'real-time-iot-monitoring',
		relatedLabScenario: 'iot',
		shortTitle: {
			en: 'Field Monitoring',
			id: 'Pemantauan Lapangan'
		},
		title: {
			en: 'Field Monitoring',
			id: 'Pemantauan Lapangan'
		},
		subtitle: {
			en: 'Real-Time IoT Monitoring',
			id: 'Pemantauan IoT Real-Time'
		},
		summary: {
			en: 'Encrypted MQTT sensor streams buffered through Redis and stored in InfluxDB so remote industrial assets stay observable even across intermittent field networks.',
			id: 'Aliran sensor MQTT terenkripsi disangga melalui Redis dan disimpan di InfluxDB agar aset industri jarak jauh tetap terpantau meski jaringan lapangan tidak stabil.'
		},
		highlights: {
			en: [
				'Privacy-by-design ingress boundary with encrypted device transport',
				'Redis stream buffering absorbs bursty telemetry without silent drops',
				'InfluxDB retention policy supports sub-minute operational trend views'
			],
			id: [
				'Batas ingress berbasis privasi dengan transmisi perangkat terenkripsi',
				'Penyangga Redis menyerap lonjakan telemetri tanpa kehilangan data diam-diam',
				'Kebijakan retensi InfluxDB mendukung grafik tren operasional per menit'
			]
		},
		actionLabel: {
			en: 'Inject telemetry burst',
			id: 'Kirim lonjakan telemetri'
		},
		actionHeadline: {
			en: 'Telemetry burst absorbed cleanly',
			id: 'Lonjakan telemetri terserap dengan aman'
		},
		actionDetail: {
			en: 'Simulated 240 encrypted MQTT payloads queued via Redis buffer and flushed to InfluxDB with zero dropped frames.',
			id: 'Simulasi 240 payload MQTT terenkripsi masuk antrean Redis dan tersimpan ke InfluxDB tanpa satu pun frame hilang.'
		},
		actionMetric: {
			en: '0 dropped · 38ms p95',
			id: '0 hilang · 38ms p95'
		},
		links: [
			{
				kind: 'case',
				path: 'work/real-time-iot-monitoring',
				label: {
					en: 'Read case study',
					id: 'Baca studi kasus'
				},
				variant: 'primary'
			},
			{
				kind: 'lab',
				path: 'lab',
				query: '?scenario=iot',
				label: {
					en: 'Open IoT Lab',
					id: 'Buka Lab IoT'
				},
				variant: 'secondary'
			}
		]
	},
	{
		id: 'delivery',
		index: 1,
		indexLabel: '02',
		shortcut: '2',
		accentHex: '#00685B',
		glowHex: '#35B49F',
		edgeHex: '#00A691',
		slabHex: '#10443D',
		emissiveHex: '#00685B',
		position3D: [0.0, 0.25, 0.0],
		cameraPosition: [3.15, 4.75, 5.95],
		cameraTarget: [0.0, 0.5, 0.0],
		map2D: { x: 380, y: 175 },
		relatedCaseSlug: 'automated-software-delivery',
		relatedLabScenario: 'release',
		shortTitle: {
			en: 'Delivery Hub',
			id: 'Pusat Rilis'
		},
		title: {
			en: 'Delivery Hub',
			id: 'Pusat Rilis'
		},
		subtitle: {
			en: 'Automated Software Delivery',
			id: 'Otomasi Pengiriman Perangkat Lunak'
		},
		summary: {
			en: 'Containerized CI/CD pipelines place automated tests, security checks, and reproducible builds ahead of every release so teams ship calmly with predictable rollbacks.',
			id: 'Pipeline CI/CD terkontainerisasi menempatkan pengujian otomatis, pemeriksaan keamanan, dan build yang konsisten sebelum setiap rilis agar tim merilis dengan tenang.'
		},
		highlights: {
			en: [
				'Reproducible Docker builds across staging and production targets',
				'Automated verification gates block broken migrations before rollout',
				'Clean handover metrics connecting commits directly to deployed state'
			],
			id: [
				'Build Docker yang konsisten antara lingkungan staging dan produksi',
				'Gerbang verifikasi otomatis menahan migrasi bermasalah sebelum rilis',
				'Jejak rilis jelas yang menghubungkan commit langsung ke versi aktif'
			]
		},
		actionLabel: {
			en: 'Simulate safe release',
			id: 'Simulasikan rilis aman'
		},
		actionHeadline: {
			en: 'Release gates passed with zero downtime',
			id: 'Gerbang rilis lulus tanpa downtime'
		},
		actionDetail: {
			en: 'Simulated build, unit tests, and container policy check passed in sequence before shifting traffic to the new release slot.',
			id: 'Simulasi build, uji unit, dan pemeriksaan kebijakan kontainer lulus berurutan sebelum lalu lintas dialihkan ke slot rilis baru.'
		},
		actionMetric: {
			en: '3/3 gates · 0s downtime',
			id: '3/3 gerbang · 0d downtime'
		},
		links: [
			{
				kind: 'case',
				path: 'work/automated-software-delivery',
				label: {
					en: 'Read case study',
					id: 'Baca studi kasus'
				},
				variant: 'primary'
			},
			{
				kind: 'lab',
				path: 'lab',
				query: '?scenario=release',
				label: {
					en: 'Open Release Lab',
					id: 'Buka Lab Rilis'
				},
				variant: 'secondary'
			}
		]
	},
	{
		id: 'security',
		index: 2,
		indexLabel: '03',
		shortcut: '3',
		accentHex: '#8CE1BC',
		glowHex: '#8CE1BC',
		edgeHex: '#43C5A3',
		slabHex: '#133E39',
		emissiveHex: '#00685B',
		position3D: [-1.85, 0.55, -2.5],
		cameraPosition: [1.4, 4.95, 2.65],
		cameraTarget: [-1.55, 0.72, -2.1],
		map2D: { x: 256, y: 84 },
		primaryPath: 'journal/detecting-collusion-patterns-in-dpos-consensus',
		relatedLabScenario: 'release',
		shortTitle: {
			en: 'Security & DPoS',
			id: 'Keamanan & DPoS'
		},
		title: {
			en: 'Security & DPoS Perimeter',
			id: 'Perimeter Keamanan & DPoS'
		},
		subtitle: {
			en: 'Application Security & ITB DPoS Research',
			id: 'Keamanan Aplikasi & Riset DPoS ITB'
		},
		summary: {
			en: 'Practical application security fused with master’s research at ITB on detecting voter and validator collusion patterns inside Delegated Proof-of-Stake consensus.',
			id: 'Praktik keamanan aplikasi dipadukan dengan riset magister di ITB mengenai deteksi pola kolusi pemilih dan validator pada konsensus Delegated Proof-of-Stake.'
		},
		highlights: {
			en: [
				'Graph-based heuristics flag synchronized voting coalitions early',
				'Threat modeling embedded into API design and CI/CD review gates',
				'Security controls designed to stay transparent for operators'
			],
			id: [
				'Heuristik berbasis graf menandai koalisi voting tersinkronisasi lebih awal',
				'Threat modeling tertanam dalam desain API dan gerbang tinjauan CI/CD',
				'Kontrol keamanan dirancang tetap transparan bagi operator sistem'
			]
		},
		actionLabel: {
			en: 'Run collusion probe',
			id: 'Jalankan uji kolusi'
		},
		actionHeadline: {
			en: 'Perimeter scan completed',
			id: 'Pemindaian perimeter selesai'
		},
		actionDetail: {
			en: 'Simulated validator vote-graph sweep isolated 1 anomalous cluster and verified zero unauthorized policy escalations.',
			id: 'Simulasi pemindaian graf voting validator mengisolasi 1 klaster anomali dan memverifikasi tidak ada eskalasi kebijakan tanpa izin.'
		},
		actionMetric: {
			en: '1 cluster flagged · safe',
			id: '1 klaster ditandai · aman'
		},
		links: [
			{
				kind: 'journal',
				path: 'journal/detecting-collusion-patterns-in-dpos-consensus',
				label: {
					en: 'Read DPoS article',
					id: 'Baca artikel DPoS'
				},
				variant: 'primary'
			},
			{
				kind: 'lab',
				path: 'lab',
				query: '?scenario=release',
				label: {
					en: 'Open Security Lab',
					id: 'Buka Lab Keamanan'
				},
				variant: 'secondary'
			}
		]
	},
	{
		id: 'community',
		index: 3,
		indexLabel: '04',
		shortcut: '4',
		accentHex: '#CD955C',
		glowHex: '#E0A96E',
		edgeHex: '#E0A96E',
		slabHex: '#2C332B',
		emissiveHex: '#5E4020',
		position3D: [3.25, 0.12, 1.55],
		cameraPosition: [5.85, 4.35, 6.25],
		cameraTarget: [2.65, 0.35, 1.2],
		map2D: { x: 586, y: 244 },
		relatedCaseSlug: 'grassroots-competition-automation',
		relatedLabScenario: 'competition',
		shortTitle: {
			en: 'Community Ops',
			id: 'Otomasi Komunitas'
		},
		title: {
			en: 'Community Automation',
			id: 'Otomasi Komunitas'
		},
		subtitle: {
			en: 'Grassroots Competition Automation',
			id: 'Otomasi Kompetisi Komunitas'
		},
		summary: {
			en: 'Human-friendly workflows turning chaotic event spreadsheets into smooth registration, live score calculation, and instant digital certificates for volunteer committees.',
			id: 'Alur kerja ramah pengguna yang mengubah spreadsheet lomba yang rumit menjadi registrasi rapi, perhitungan skor langsung, dan sertifikat digital instan bagi panitia.'
		},
		highlights: {
			en: [
				'Guided participant registration cuts manual reconciliation hours',
				'Live score aggregation keeps rankings transparent for judges',
				'One-click certificate generation removes post-event backlogs'
			],
			id: [
				'Registrasi peserta terpandu memangkas waktu rekonsiliasi manual',
				'Agregasi skor langsung menjaga peringkat tetap transparan bagi juri',
				'Pembuatan sertifikat sekali klik menghilangkan tunggakan pasca-acara'
			]
		},
		actionLabel: {
			en: 'Trigger batch scoring',
			id: 'Jalankan penilaian batch'
		},
		actionHeadline: {
			en: 'Live rankings & certificates refreshed',
			id: 'Peringkat langsung & sertifikat diperbarui'
		},
		actionDetail: {
			en: 'Simulated scoring pass processed 48 event entries, resolved tie-break order deterministically, and queued ready-to-share certificates.',
			id: 'Simulasi penilaian memproses 48 entri lomba, menentukan peringkat seri secara deterministik, dan menyiapkan sertifikat siap bagikan.'
		},
		actionMetric: {
			en: '48 entries · 0 conflicts',
			id: '48 entri · 0 konflik'
		},
		links: [
			{
				kind: 'case',
				path: 'work/grassroots-competition-automation',
				label: {
					en: 'Read case study',
					id: 'Baca studi kasus'
				},
				variant: 'primary'
			},
			{
				kind: 'lab',
				path: 'lab',
				query: '?scenario=competition',
				label: {
					en: 'Open Competition Lab',
					id: 'Buka Lab Kompetisi'
				},
				variant: 'secondary'
			}
		]
	},
	{
		id: 'journal',
		index: 4,
		indexLabel: '05',
		shortcut: '5',
		accentHex: '#CD955C',
		glowHex: '#E0A96E',
		edgeHex: '#D8A571',
		slabHex: '#2A332D',
		emissiveHex: '#4E3924',
		position3D: [2.1, 0.48, -2.35],
		cameraPosition: [5.2, 4.9, 2.75],
		cameraTarget: [1.75, 0.65, -1.95],
		map2D: { x: 514, y: 90 },
		primaryPath: 'about',
		secondaryPath: 'journal',
		shortTitle: {
			en: 'Profile & Nodes',
			id: 'Profil & Catatan'
		},
		title: {
			en: 'Profile & Nodes',
			id: 'Profil & Catatan'
		},
		subtitle: {
			en: 'About, CV & Nodes & Narratives',
			id: 'Tentang, CV & Nodes & Narratives'
		},
		summary: {
			en: 'Where operational leadership meets reflective writing: explore my background as Co-Founder & COO, print-ready CV, and bilingual essays under Nodes & Narratives.',
			id: 'Tempat kepemimpinan operasional bertemu catatan reflektif: jelajahi latar belakang saya sebagai Co-Founder & COO, CV siap cetak, dan esai dwibahasa di Nodes & Narratives.'
		},
		highlights: {
			en: [
				'Leadership timeline spanning operations, software delivery, and research',
				'Printable bilingual CV generated directly from verified public profile data',
				'Markdown-backed essays connecting engineering rigor to human clarity'
			],
			id: [
				'Linimasa kepemimpinan mencakup operasi, pengiriman sistem, dan riset',
				'CV dwibahasa siap cetak bersumber langsung dari data profil publik terverifikasi',
				'Esai berbasis Markdown yang menghubungkan ketelitian teknik dengan kejelasan manusia'
			]
		},
		actionLabel: {
			en: 'Sync archive index',
			id: 'Sinkronkan indeks arsip'
		},
		actionHeadline: {
			en: 'Public knowledge graph synced',
			id: 'Graf pengetahuan publik tersinkron'
		},
		actionDetail: {
			en: 'Simulated index check connected profile milestones, printable CV routes, and bilingual journal essays with zero broken cross-links.',
			id: 'Simulasi pemeriksaan indeks menghubungkan pencapaian profil, rute CV siap cetak, dan esai dwibahasa tanpa tautan rusak.'
		},
		actionMetric: {
			en: 'EN/ID parity · 100%',
			id: 'Paritas EN/ID · 100%'
		},
		links: [
			{
				kind: 'about',
				path: 'about',
				label: {
					en: 'About profile',
					id: 'Profil lengkap'
				},
				variant: 'primary'
			},
			{
				kind: 'journal',
				path: 'journal',
				label: {
					en: 'Nodes & Narratives',
					id: 'Nodes & Narratives'
				},
				variant: 'secondary'
			},
			{
				kind: 'cv',
				path: 'cv',
				label: {
					en: 'Printable CV',
					id: 'CV Siap Cetak'
				},
				variant: 'secondary'
			}
		]
	}
] as const;

export const WORLD_CONNECTIONS: readonly WorldConnection[] = [
	{
		id: 'iot-delivery',
		from: 'iot',
		to: 'delivery',
		colorHex: '#8CE1BC',
		label: {
			en: 'Telemetry informs release health',
			id: 'Telemetri memantau kesehatan rilis'
		}
	},
	{
		id: 'security-iot',
		from: 'security',
		to: 'iot',
		colorHex: '#43C5A3',
		label: {
			en: 'Encrypted transport policy',
			id: 'Kebijakan transmisi terenkripsi'
		}
	},
	{
		id: 'security-delivery',
		from: 'security',
		to: 'delivery',
		colorHex: '#8CE1BC',
		label: {
			en: 'Verification gates ahead of deploy',
			id: 'Gerbang verifikasi sebelum rilis'
		}
	},
	{
		id: 'delivery-community',
		from: 'delivery',
		to: 'community',
		colorHex: '#CD955C',
		label: {
			en: 'Reusable delivery blueprints',
			id: 'Cetak biru rilis yang dapat dipakai ulang'
		}
	},
	{
		id: 'delivery-journal',
		from: 'delivery',
		to: 'journal',
		colorHex: '#35B49F',
		label: {
			en: 'Operational lessons captured',
			id: 'Pelajaran operasional didokumentasikan'
		}
	},
	{
		id: 'community-journal',
		from: 'community',
		to: 'journal',
		colorHex: '#E0A96E',
		label: {
			en: 'Community stories & outcomes',
			id: 'Kisah & dampak komunitas'
		}
	},
	{
		id: 'security-journal',
		from: 'security',
		to: 'journal',
		colorHex: '#8CE1BC',
		label: {
			en: 'ITB DPoS research notes',
			id: 'Catatan riset DPoS ITB'
		}
	}
] as const;

export const OVERVIEW_CAMERA_POSE = {
	position: [0.4, 7.6, 10.2] as readonly [number, number, number],
	target: [0.0, 0.2, -0.35] as readonly [number, number, number]
};

const HEX_COLOR_RE = /^#[0-9a-fA-F]{6}$/;

function escapeRegex(value: string): string {
	return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function checkLocalizedText(
	issues: WorldValidationIssue[],
	ref: string,
	field: string,
	text: LocalizedText
) {
	if (!text.en.trim()) {
		issues.push({
			code: 'EMPTY_LOCALIZED_TEXT',
			ref: `${ref}.${field}.en`,
			message: `Missing EN copy for ${ref}.${field}`
		});
	}
	if (!text.id.trim()) {
		issues.push({
			code: 'EMPTY_LOCALIZED_TEXT',
			ref: `${ref}.${field}.id`,
			message: `Missing ID copy for ${ref}.${field}`
		});
	}
}

function scanForForbiddenTerms(
	issues: WorldValidationIssue[],
	ref: string,
	serialized: string
): void {
	for (const term of FORBIDDEN_CLIENT_TERMS) {
		const pattern = new RegExp(`\\b${escapeRegex(term)}\\b`, 'i');
		if (pattern.test(serialized)) {
			issues.push({
				code: 'FORBIDDEN_CLIENT_NAME',
				ref,
				message: `Public explore zone "${ref}" contains forbidden internal/client identifier "${term}"`
			});
		}
	}
}

export function validateWorldZones(
	zones: readonly WorldZoneSpec[] = WORLD_ZONES,
	connections: readonly WorldConnection[] = WORLD_CONNECTIONS
): WorldValidationResult {
	const issues: WorldValidationIssue[] = [];

	if (zones.length !== ZONE_ORDER.length) {
		issues.push({
			code: 'INVALID_ZONE_COUNT',
			ref: 'WORLD_ZONES',
			message: `Expected exactly ${ZONE_ORDER.length} world zones, received ${zones.length}`
		});
	}

	const seenIds = new Set<string>();
	for (const zone of zones) {
		if (seenIds.has(zone.id)) {
			issues.push({
				code: 'DUPLICATE_ZONE_ID',
				ref: zone.id,
				message: `Duplicate zone id "${zone.id}"`
			});
		}
		seenIds.add(zone.id);

		checkLocalizedText(issues, zone.id, 'shortTitle', zone.shortTitle);
		checkLocalizedText(issues, zone.id, 'title', zone.title);
		checkLocalizedText(issues, zone.id, 'subtitle', zone.subtitle);
		checkLocalizedText(issues, zone.id, 'summary', zone.summary);
		checkLocalizedText(issues, zone.id, 'actionLabel', zone.actionLabel);
		checkLocalizedText(issues, zone.id, 'actionHeadline', zone.actionHeadline);
		checkLocalizedText(issues, zone.id, 'actionDetail', zone.actionDetail);
		checkLocalizedText(issues, zone.id, 'actionMetric', zone.actionMetric);

		if (
			zone.highlights.en.length === 0 ||
			zone.highlights.en.length !== zone.highlights.id.length
		) {
			issues.push({
				code: 'HIGHLIGHT_PARITY_MISMATCH',
				ref: `${zone.id}.highlights`,
				message: `Zone "${zone.id}" must have matching non-empty EN/ID highlights`
			});
		}

		for (const hexField of ['accentHex', 'glowHex', 'edgeHex', 'slabHex', 'emissiveHex'] as const) {
			if (!HEX_COLOR_RE.test(zone[hexField])) {
				issues.push({
					code: 'INVALID_HEX_COLOR',
					ref: `${zone.id}.${hexField}`,
					message: `Invalid hex color "${zone[hexField]}"`
				});
			}
		}

		for (let i = 0; i < zone.links.length; i++) {
			checkLocalizedText(issues, `${zone.id}.links[${i}]`, 'label', zone.links[i].label);
		}

		scanForForbiddenTerms(issues, zone.id, JSON.stringify(zone));
	}

	for (const expectedId of ZONE_ORDER) {
		if (!seenIds.has(expectedId)) {
			issues.push({
				code: 'MISSING_ZONE_ID',
				ref: expectedId,
				message: `Missing required zone "${expectedId}"`
			});
		}
	}

	for (const edge of connections) {
		if (edge.from === edge.to || !seenIds.has(edge.from) || !seenIds.has(edge.to)) {
			issues.push({
				code: 'INVALID_CONNECTION',
				ref: edge.id,
				message: `Connection "${edge.id}" has invalid endpoints (${edge.from} -> ${edge.to})`
			});
		}
		checkLocalizedText(issues, `connection.${edge.id}`, 'label', edge.label);
		scanForForbiddenTerms(issues, `connection.${edge.id}`, JSON.stringify(edge));
	}

	return {
		valid: issues.length === 0,
		issues
	};
}
