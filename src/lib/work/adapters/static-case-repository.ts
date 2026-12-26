import type { CaseStudy } from '../entities/case-study';
import type { CaseStudyRepository } from '../repositories/case-study-repository';

export const staticCaseStudies: CaseStudy[] = [
	{
		slug: 'real-time-iot-monitoring',
		order: 1,
		year: '2026',
		featured: true,
		category: {
			en: 'IoT Platform · Security',
			id: 'Platform IoT · Keamanan'
		},
		title: {
			en: 'Real-Time IoT Monitoring',
			id: 'Monitoring IoT Real-Time'
		},
		tagline: {
			en: 'End-to-end encrypted telemetry pipeline from field sensors to operational dashboards.',
			id: 'Pipeline telemetri terenkripsi end-to-end dari sensor lapangan hingga dashboard operasional.'
		},
		summary: {
			en: 'I designed an anonymized industrial monitoring architecture connecting remote field sensors over MQTT into Redis and InfluxDB, with privacy engineering and encrypted transmission built in from day one.',
			id: 'Saya merancang arsitektur pemantauan industri anonim yang menghubungkan sensor lapangan melalui MQTT ke Redis dan InfluxDB, dengan privacy engineering dan enkripsi transmisi sejak hari pertama.'
		},
		challenge: {
			en: 'Field devices run on unpredictable networks while streaming sensitive operational telemetry. Without strict validation, encryption, and time-series separation, malformed payloads or weak transport can pollute storage or expose operational signals.',
			id: 'Perangkat lapangan bekerja di jaringan yang tidak selalu stabil sembari mengirim telemetri operasional sensitif. Tanpa validasi ketat, enkripsi, dan pemisahan penyimpanan time-series, payload bermasalah atau transport lemah bisa mencemari data maupun membuka sinyal operasional.'
		},
		role: {
			en: 'Co-Founder & Lead Systems Architect — I owned the end-to-end architecture, security compliance, privacy engineering, and backend data flow design.',
			id: 'Co-Founder & Lead Systems Architect — saya memegang arsitektur end-to-end, kepatuhan keamanan, privacy engineering, dan desain alur data backend.'
		},
		approach: {
			en: [
				'I set up an encrypted MQTT ingestion boundary so sensor payloads stay protected in transit before touching internal services.',
				'I separated hot-path buffering and schema validation in Redis from durable time-series storage in InfluxDB.',
				'I applied privacy engineering controls so analytics dashboards show operational insights without exposing raw device or site identifiers.'
			],
			id: [
				'Saya menetapkan batas ingest MQTT terenkripsi agar payload sensor terlindungi selama transmisi sebelum menyentuh layanan internal.',
				'Saya memisahkan buffering jalur cepat dan validasi skema di Redis dari penyimpanan time-series jangka panjang di InfluxDB.',
				'Saya menerapkan kontrol privacy engineering agar dashboard analitik menampilkan wawasan operasional tanpa mengekspos identitas perangkat atau lokasi mentah.'
			]
		},
		outcome: {
			en: 'We delivered a security-first telemetry architecture ready for continuous field monitoring and structured analytics. I intentionally leave out per-project numbers here because there was no isolated baseline audited for public release.',
			id: 'Kami menghadirkan arsitektur telemetri yang mengutamakan keamanan untuk pemantauan lapangan berkelanjutan dan analitik terstruktur. Saya sengaja tidak mencantumkan angka khusus proyek karena tidak ada baseline terpisah yang diaudit untuk publikasi.'
		},
		metricsNote: {
			en: 'Scope note: No single-project percentage is claimed here. BTEKLabs aggregate metrics are presented separately with explicit scope.',
			id: 'Catatan cakupan: Tidak ada klaim persentase khusus proyek ini. Metrik agregat BTEKLabs ditampilkan terpisah dengan cakupan eksplisit.'
		},
		tags: {
			en: ['MQTT', 'Privacy Engineering', 'Time-Series'],
			id: ['MQTT', 'Privacy Engineering', 'Time-Series']
		},
		stack: ['MQTT', 'Redis', 'InfluxDB', 'TLS Encryption', 'Analytics Dashboard'],
		labScenarioId: 'iot',
		labCtaLabel: {
			en: 'Run the Connect Devices lab',
			id: 'Jalankan lab Hubungkan Perangkat'
		},
		architecture: {
			caption: {
				en: 'Conceptual telemetry architecture — anonymized industrial monitoring flow.',
				id: 'Arsitektur telemetri konseptual — alur pemantauan industri anonim.'
			},
			nodes: [
				{
					id: 'sensor',
					label: { en: 'Field Sensors', id: 'Sensor Lapangan' },
					detail: { en: 'Encrypted telemetry emission', id: 'Pengiriman telemetri terenkripsi' },
					layer: 'edge',
					x: 10,
					y: 50
				},
				{
					id: 'mqtt',
					label: { en: 'MQTT Broker', id: 'Broker MQTT' },
					detail: { en: 'TLS transport & topic isolation', id: 'Transport TLS & isolasi topik' },
					layer: 'security',
					x: 30,
					y: 50
				},
				{
					id: 'redis',
					label: { en: 'Redis Buffer', id: 'Buffer Redis' },
					detail: {
						en: 'Validation & fast ingestion queue',
						id: 'Validasi & antrean ingest cepat'
					},
					layer: 'platform',
					x: 50,
					y: 35
				},
				{
					id: 'influx',
					label: { en: 'InfluxDB', id: 'InfluxDB' },
					detail: { en: 'Time-series persistence', id: 'Penyimpanan time-series' },
					layer: 'data',
					x: 70,
					y: 62
				},
				{
					id: 'dashboard',
					label: { en: 'Analytics UI', id: 'UI Analitik' },
					detail: {
						en: 'Privacy-scoped monitoring views',
						id: 'Tampilan monitoring berbatas privasi'
					},
					layer: 'workflow',
					x: 90,
					y: 45
				}
			],
			edges: [
				{ from: 'sensor', to: 'mqtt', label: { en: 'TLS', id: 'TLS' }, variant: 'solid' },
				{ from: 'mqtt', to: 'redis', label: { en: 'verify', id: 'verifikasi' }, variant: 'solid' },
				{ from: 'redis', to: 'influx', label: { en: 'write', id: 'simpan' }, variant: 'solid' },
				{ from: 'influx', to: 'dashboard', label: { en: 'query', id: 'kueri' }, variant: 'dashed' }
			]
		}
	},
	{
		slug: 'automated-software-delivery',
		order: 2,
		year: '2026',
		featured: true,
		category: {
			en: 'DevOps · AppSec',
			id: 'DevOps · Keamanan Aplikasi'
		},
		title: {
			en: 'Automated Software Delivery',
			id: 'Pengiriman Perangkat Lunak Otomatis'
		},
		tagline: {
			en: 'Standardized CI/CD pipelines with automated security gates for predictable web releases.',
			id: 'Pipeline CI/CD terstandar dengan gerbang keamanan otomatis untuk rilis web yang konsisten.'
		},
		summary: {
			en: 'I helped rebuild an anonymized cross-border recruitment web platform on a containerized Laravel and React stack with fully automated CI/CD, putting tests and security checks in front of every release.',
			id: 'Saya ikut membangun ulang platform web rekrutmen lintas negara (anonim) dengan stack Laravel dan React terkontainerisasi serta CI/CD otomatis penuh, menempatkan pengujian dan cek keamanan sebelum setiap rilis.'
		},
		challenge: {
			en: 'Manual deployments across web backends and frontends slow teams down and let avoidable configuration or security mistakes slip into production.',
			id: 'Deployment manual pada backend dan frontend memperlambat tim serta membuka celah bagi kesalahan konfigurasi maupun keamanan untuk lolos ke produksi.'
		},
		role: {
			en: 'Co-Founder & COO / Platform Lead — I guided the modernization strategy, container architecture, CI/CD pipeline design, and team delivery governance.',
			id: 'Co-Founder & COO / Platform Lead — saya mengarahkan strategi modernisasi, arsitektur kontainer, desain pipeline CI/CD, serta tata kelola pengiriman tim.'
		},
		approach: {
			en: [
				'I standardized build and runtime environments with Docker so local checks match what runs in production.',
				'I wired automated tests and security scanning gates into CI/CD so vulnerable builds stop before release.',
				'I added post-release observability hooks to verify service health right after each automated rollout.'
			],
			id: [
				'Saya menstandardisasi lingkungan build dan runtime dengan Docker agar pengujian lokal sesuai dengan yang berjalan di produksi.',
				'Saya memasang gerbang tes otomatis dan security scanning di CI/CD sehingga build bermasalah berhenti sebelum rilis.',
				'Saya menambahkan kait observabilitas pasca-rilis untuk memverifikasi kesehatan layanan tepat setelah setiap rollout otomatis.'
			]
		},
		outcome: {
			en: 'The team gained a repeatable, auditable delivery workflow that cut down manual deployment toil and kept release quality visible. Aggregate vulnerability and downtime reductions are tracked at the BTEKLabs level.',
			id: 'Tim mendapatkan alur pengiriman yang konsisten dan mudah diaudit sehingga pekerjaan manual berkurang dan kualitas rilis tetap transparan. Penurunan kerentanan dan downtime dicatat secara agregat di tingkat BTEKLabs.'
		},
		metricsNote: {
			en: 'Scope note: BTEKLabs-wide metrics (40% fewer pre-production vulnerabilities, 30% less downtime) are organizational aggregates and are not attributed to this single engagement.',
			id: 'Catatan cakupan: Metrik tingkat BTEKLabs (40% lebih sedikit kerentanan pra-produksi, 30% lebih sedikit downtime) adalah agregat organisasi dan tidak diatribusikan ke satu proyek ini saja.'
		},
		tags: {
			en: ['CI/CD', 'Docker', 'Security Gates'],
			id: ['CI/CD', 'Docker', 'Gerbang Keamanan']
		},
		stack: ['Laravel', 'React', 'Docker', 'Automated CI/CD', 'Security Scanning'],
		labScenarioId: 'release',
		labCtaLabel: {
			en: 'Run the Ship a Release lab',
			id: 'Jalankan lab Rilis Perangkat Lunak'
		},
		architecture: {
			caption: {
				en: 'Conceptual release pipeline — containerized build with automated security gate.',
				id: 'Pipeline rilis konseptual — build terkontainerisasi dengan gerbang keamanan otomatis.'
			},
			nodes: [
				{
					id: 'repo',
					label: { en: 'Source Control', id: 'Kontrol Sumber' },
					detail: { en: 'Protected branch & PR checks', id: 'Branch terlindungi & cek PR' },
					layer: 'edge',
					x: 10,
					y: 50
				},
				{
					id: 'tests',
					label: { en: 'Build & Tests', id: 'Build & Tes' },
					detail: { en: 'Dockerized Laravel + React CI', id: 'CI Laravel + React dalam Docker' },
					layer: 'platform',
					x: 30,
					y: 50
				},
				{
					id: 'secgate',
					label: { en: 'Security Gate', id: 'Gerbang Keamanan' },
					detail: {
						en: 'Automated static & dependency scans',
						id: 'Pemindaian statis & dependensi otomatis'
					},
					layer: 'security',
					x: 50,
					y: 50
				},
				{
					id: 'deploy',
					label: { en: 'Release Target', id: 'Target Rilis' },
					detail: { en: 'Repeatable container rollout', id: 'Rollout kontainer yang konsisten' },
					layer: 'data',
					x: 70,
					y: 50
				},
				{
					id: 'observe',
					label: { en: 'Observe', id: 'Observasi' },
					detail: { en: 'Health & runtime verification', id: 'Verifikasi kesehatan & runtime' },
					layer: 'workflow',
					x: 90,
					y: 50
				}
			],
			edges: [
				{ from: 'repo', to: 'tests', variant: 'solid' },
				{ from: 'tests', to: 'secgate', variant: 'solid' },
				{ from: 'secgate', to: 'deploy', label: { en: 'pass', id: 'lolos' }, variant: 'solid' },
				{ from: 'deploy', to: 'observe', variant: 'dashed' }
			]
		}
	},
	{
		slug: 'grassroots-competition-automation',
		order: 3,
		year: '2026',
		featured: true,
		category: {
			en: 'Workflow Automation · Civic UX',
			id: 'Otomasi Alur Kerja · UX Komunitas'
		},
		title: {
			en: 'Grassroots Competition Automation',
			id: 'Otomasi Kompetisi Komunitas'
		},
		tagline: {
			en: 'Human-centered automation built around how community organizers already communicate.',
			id: 'Otomasi berpusat pada manusia yang mengikuti kebiasaan komunikasi panitia komunitas.'
		},
		summary: {
			en: 'I automated end-to-end administration for an anonymized community competition—from participant registration to real-time score ranking and instant digital certificates—without forcing volunteers into rigid enterprise software.',
			id: 'Saya mengotomasi administrasi end-to-end untuk sebuah kompetisi komunitas anonim—mulai dari pendaftaran peserta hingga peringkat skor real-time dan sertifikat digital instan—tanpa memaksa relawan memakai software yang kaku.'
		},
		challenge: {
			en: 'Organizers were juggling manual spreadsheets and chat threads for registrations, judge scores, and certificates. Heavy admin portals rarely survive event day because volunteers don’t have time to relearn complicated workflows.',
			id: 'Panitia sebelumnya harus bolak-balik mengurus spreadsheet manual dan grup pesan untuk pendaftaran, nilai juri, dan sertifikat. Portal admin yang berat jarang bertahan di hari acara karena relawan tidak punya waktu mempelajari alur baru.'
		},
		role: {
			en: 'Systems Architect & Automation Engineer — I mapped real volunteer communication habits, designed real-time data sync, and automated result and certificate outputs.',
			id: 'Systems Architect & Automation Engineer — saya memetakan kebiasaan komunikasi relawan, merancang sinkronisasi data real-time, serta mengotomasi hasil dan sertifikat.'
		},
		approach: {
			en: [
				'I kept intake lightweight so registrations and updates matched how the community already messaged each other.',
				'I synced participant lists and scores in real time, adding a review checkpoint to catch missing or conflicting records.',
				'I automated live rankings and digital certificates so organizers didn’t have to spend hours recapping after the event.'
			],
			id: [
				'Saya menjaga proses input tetap ringan agar pendaftaran dan pembaruan mengikuti cara komunitas sudah terbiasa berkomunikasi.',
				'Saya menyinkronkan daftar peserta dan nilai secara real-time dengan titik tinjau untuk menangkap data yang belum lengkap atau bentrok.',
				'Saya mengotomasi peringkat langsung dan sertifikat digital agar panitia tidak perlu menghabiskan berjam-jam melakukan rekap pasca-acara.'
			]
		},
		outcome: {
			en: 'Organizers could see rankings immediately, and participants grabbed verified results and certificates without waiting for manual recaps. I treat this as qualitative workflow simplification rather than claiming unverified timing numbers.',
			id: 'Panitia langsung melihat peringkat seketika dan peserta bisa mengakses hasil serta sertifikat terverifikasi tanpa menunggu rekap manual. Saya menuliskannya sebagai penyederhanaan alur kerja kualitatif tanpa mengklaim angka waktu yang belum terverifikasi.'
		},
		metricsNote: {
			en: 'Scope note: Reported as qualitative workflow simplification; no unverified percentage claims are attached to this community engagement.',
			id: 'Catatan cakupan: Disajikan sebagai penyederhanaan alur kerja kualitatif tanpa klaim persentase yang belum terverifikasi.'
		},
		tags: {
			en: ['Real-Time Sync', 'Human-Centered Ops', 'Certificates'],
			id: ['Sinkronisasi Real-Time', 'Operasional Manusiawi', 'Sertifikat']
		},
		stack: [
			'Workflow Automation',
			'Real-Time Sync',
			'Validation Checkpoint',
			'Document Generation'
		],
		labScenarioId: 'competition',
		labCtaLabel: {
			en: 'Run the Automate a Competition lab',
			id: 'Jalankan lab Otomasi Kompetisi'
		},
		architecture: {
			caption: {
				en: 'Conceptual community workflow — intake aligned to volunteer habits with live certificate output.',
				id: 'Alur komunitas konseptual — input selaras kebiasaan relawan hingga sertifikat langsung.'
			},
			nodes: [
				{
					id: 'intake',
					label: { en: 'Submission', id: 'Pendaftaran' },
					detail: { en: 'Low-friction community intake', id: 'Input komunitas berhambatan rendah' },
					layer: 'edge',
					x: 10,
					y: 50
				},
				{
					id: 'sync',
					label: { en: 'Live Sync', id: 'Sinkronisasi' },
					detail: {
						en: 'Real-time roster & score updates',
						id: 'Pembaruan peserta & skor real-time'
					},
					layer: 'platform',
					x: 30,
					y: 50
				},
				{
					id: 'review',
					label: { en: 'Data Review', id: 'Tinjau Data' },
					detail: { en: 'Flag missing participant records', id: 'Tandai data peserta yang kurang' },
					layer: 'security',
					x: 50,
					y: 50
				},
				{
					id: 'results',
					label: { en: 'Live Ranking', id: 'Peringkat' },
					detail: { en: 'Automated scoring publication', id: 'Publikasi skor otomatis' },
					layer: 'data',
					x: 70,
					y: 50
				},
				{
					id: 'cert',
					label: { en: 'Certificate', id: 'Sertifikat' },
					detail: { en: 'Instant digital distribution', id: 'Distribusi digital seketika' },
					layer: 'workflow',
					x: 90,
					y: 50
				}
			],
			edges: [
				{ from: 'intake', to: 'sync', variant: 'solid' },
				{ from: 'sync', to: 'review', variant: 'solid' },
				{ from: 'review', to: 'results', label: { en: 'ready', id: 'siap' }, variant: 'solid' },
				{ from: 'results', to: 'cert', variant: 'dashed' }
			]
		}
	}
];

export class StaticCaseRepository implements CaseStudyRepository {
	constructor(private readonly items: readonly CaseStudy[] = staticCaseStudies) {}

	list(): readonly CaseStudy[] {
		return this.items;
	}

	findBySlug(slug: string): CaseStudy | undefined {
		return this.items.find((item) => item.slug === slug);
	}
}
