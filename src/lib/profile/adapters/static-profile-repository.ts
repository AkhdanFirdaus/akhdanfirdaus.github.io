import type { PublicProfile } from '../entities/profile';
import type { ProfileRepository } from '../repositories/profile-repository';

export const staticProfileData: PublicProfile = {
	name: 'Akhdan Firdaus',
	fullName: 'Akhdan Musyaffa Firdaus',
	wordmark: 'Akhdan Firdaus',
	journalName: 'Nodes & Narratives',
	roleHeadline: {
		en: 'Co-Founder & COO · Software Engineer',
		id: 'Co-Founder & COO · Software Engineer'
	},
	heroHeadline: {
		en: 'Building secure, reliable systems that simplify work.',
		id: 'Membangun sistem yang aman dan andal untuk menyederhanakan pekerjaan.'
	},
	heroSubheadline: {
		en: 'Platform engineering, application security, and workflow automation—grounded in production operations since 2019.',
		id: 'Platform engineering, keamanan aplikasi, dan otomasi alur kerja—berangkat dari operasional produksi sejak 2019.'
	},
	shortBio: {
		en: 'Akhdan Musyaffa Firdaus is Co-Founder & COO at BTEKLabs and a Cybersecurity Master graduate from Institut Teknologi Bandung (Oct 2026). Since 2019 he has built backend, mobile, cloud, and IoT systems, and since 2024 he has led cross-functional engineering teams of 10+ developers.',
		id: 'Akhdan Musyaffa Firdaus adalah Co-Founder & COO di BTEKLabs dan lulusan Magister Informatika bidang Cybersecurity dari Institut Teknologi Bandung (Okt 2026). Sejak 2019 ia membangun sistem backend, mobile, cloud, dan IoT, serta memimpin tim engineering lintas fungsi berisi 10+ developer sejak 2024.'
	},
	careerStartYear: 2019,
	coFounderSince: '2022-09',
	leadershipSinceYear: 2024,
	latestTeamSize: '10+',
	contact: {
		email: 'akhdan.musyaffa.firdaus@gmail.com',
		linkedin: 'https://www.linkedin.com/in/akhdanfirdaus',
		github: 'https://github.com/AkhdanFirdaus',
		location: {
			en: 'Bandung, Indonesia',
			id: 'Bandung, Indonesia'
		}
	},
	impactMetrics: [
		{
			id: 'enterprise-projects',
			value: '5+',
			label: {
				en: 'Enterprise projects led',
				id: 'Proyek enterprise dipimpin'
			},
			scope: {
				en: 'BTEKLabs aggregate · 2022–present',
				id: 'Agregat BTEKLabs · 2022–sekarang'
			},
			context: {
				en: 'Cross-functional delivery across warehouse automation, enterprise integrations, and secure cloud workloads.',
				id: 'Pengiriman lintas fungsi pada otomasi gudang, integrasi enterprise, dan beban kerja cloud yang aman.'
			}
		},
		{
			id: 'on-time-completion',
			value: '100%',
			label: {
				en: 'On-time completion',
				id: 'Penyelesaian tepat waktu'
			},
			scope: {
				en: 'BTEKLabs aggregate · 5+ led projects',
				id: 'Agregat BTEKLabs · 5+ proyek yang dipimpin'
			},
			context: {
				en: 'Measured across the enterprise projects led under BTEKLabs delivery governance.',
				id: 'Diukur pada seluruh proyek enterprise yang dipimpin di bawah tata kelola pengiriman BTEKLabs.'
			}
		},
		{
			id: 'downtime-reduction',
			value: '30%',
			label: {
				en: 'Reduction in downtime',
				id: 'Penurunan downtime'
			},
			scope: {
				en: 'BTEKLabs cloud infrastructure',
				id: 'Infrastruktur cloud BTEKLabs'
			},
			context: {
				en: 'Achieved through cloud architecture standardization, observability, and structured release practices.',
				id: 'Dicapai melalui standardisasi arsitektur cloud, observabilitas, dan praktik rilis yang terstruktur.'
			}
		},
		{
			id: 'fewer-vulnerabilities',
			value: '40%',
			label: {
				en: 'Fewer code vulnerabilities',
				id: 'Lebih sedikit kerentanan kode'
			},
			scope: {
				en: 'BTEKLabs CI/CD · pre-production',
				id: 'CI/CD BTEKLabs · pra-produksi'
			},
			context: {
				en: 'Reduced before reaching production by embedding automated security scanning directly into CI/CD pipelines.',
				id: 'Berhasil ditekan sebelum masuk produksi dengan menyematkan automated security scanning langsung ke pipeline CI/CD.'
			}
		}
	],
	milestones: [
		{
			id: 'start-2019',
			year: '2019',
			title: {
				en: 'Software engineering began',
				id: 'Awal karier rekayasa perangkat lunak'
			},
			description: {
				en: 'Started full-time in August 2019 building cross-platform mobile applications and backend APIs.',
				id: 'Mulai bekerja penuh waktu pada Agustus 2019 membangun aplikasi mobile lintas platform dan API backend.'
			}
		},
		{
			id: 'cofounder-2022',
			year: '2022',
			title: {
				en: 'Co-Founder & COO, BTEKLabs',
				id: 'Co-Founder & COO, BTEKLabs'
			},
			description: {
				en: 'Co-founded PT Bandung Semesta Teknologi (BTEKLabs) in September 2022 to deliver reliable enterprise systems.',
				id: 'Mendirikan bersama PT Bandung Semesta Teknologi (BTEKLabs) pada September 2022 untuk menghadirkan sistem enterprise yang andal.'
			}
		},
		{
			id: 'leadership-2024',
			year: '2024',
			title: {
				en: 'Engineering leadership (10+ developers)',
				id: 'Kepemimpinan tim engineering (10+ developer)'
			},
			description: {
				en: 'Stepped into formal engineering leadership guiding cross-functional teams, delivery governance, and cloud security.',
				id: 'Memimpin tim engineering lintas fungsi, tata kelola pengiriman proyek, serta keamanan infrastruktur cloud.'
			}
		},
		{
			id: 'itb-2026',
			year: '2026',
			title: {
				en: 'Master of Informatics — Cybersecurity',
				id: 'Magister Informatika — Cybersecurity'
			},
			description: {
				en: 'Completed studies at ITB in September 2026 and graduated in October 2026 with research on collusion patterns in DPoS consensus.',
				id: 'Menyelesaikan studi di ITB pada September 2026 dan wisuda Oktober 2026 dengan riset pola kolusi pada konsensus DPoS.'
			}
		}
	],
	experience: [
		{
			id: 'bteklabs',
			period: {
				en: 'Sep 2022 – Present',
				id: 'Sep 2022 – Sekarang'
			},
			role: {
				en: 'Co-Founder & Chief Operational Officer (COO)',
				id: 'Co-Founder & Chief Operational Officer (COO)'
			},
			organization: {
				en: 'PT Bandung Semesta Teknologi (BTEKLabs)',
				id: 'PT Bandung Semesta Teknologi (BTEKLabs)'
			},
			location: {
				en: 'Bandung, Indonesia',
				id: 'Bandung, Indonesia'
			},
			summary: {
				en: 'Directing engineering operations, delivery reliability, cloud infrastructure, and automated security across client engagements.',
				id: 'Mengarahkan operasional engineering, keandalan pengiriman, infrastruktur cloud, serta keamanan otomatis di berbagai proyek klien.'
			},
			highlights: {
				en: [
					'Led 5+ enterprise-scale projects with 100% on-time completion (BTEKLabs aggregate).',
					'Standardized cloud infrastructure and observability, contributing to a 30% reduction in downtime.',
					'Integrated automated security scanning into CI/CD pipelines, yielding 40% fewer code vulnerabilities before production.',
					'Leading cross-functional teams of 10+ developers (formal engineering leadership milestone since 2024).'
				],
				id: [
					'Memimpin 5+ proyek skala enterprise dengan tingkat penyelesaian tepat waktu 100% (agregat BTEKLabs).',
					'Menstandardisasi infrastruktur cloud dan observabilitas yang berkontribusi pada penurunan downtime sebesar 30%.',
					'Mengintegrasikan automated security scanning pada pipeline CI/CD sehingga mengurangi kerentanan kode sebelum produksi sebesar 40%.',
					'Memimpin tim lintas fungsi berisi 10+ developer (tonggak kepemimpinan engineering formal sejak 2024).'
				]
			}
		},
		{
			id: 'kemenag-intern',
			period: {
				en: 'Nov 2022 – Apr 2023',
				id: 'Nov 2022 – Apr 2023'
			},
			role: {
				en: 'IT & Research Intern',
				id: 'Magang IT & Riset'
			},
			organization: {
				en: 'Directorate General of Islamic Education, Ministry of Religious Affairs',
				id: 'Direktorat Jenderal Pendidikan Islam, Kementerian Agama RI'
			},
			location: {
				en: 'Jakarta, Indonesia',
				id: 'Jakarta, Indonesia'
			},
			summary: {
				en: 'Supported operational hardware/software reliability alongside undergraduate NLP research on state asset maintenance.',
				id: 'Mendukung keandalan perangkat keras/lunak operasional sekaligus melaksanakan riset NLP tugas akhir terkait pemeliharaan aset negara.'
			},
			highlights: {
				en: [
					'Provided day-to-day IT support for hardware and software operations.',
					'Developed an NLP/ML chatbot prototype classifying state vehicle damage urgency from condition reports and maintenance logs.'
				],
				id: [
					'Memberikan dukungan IT harian untuk operasional perangkat keras dan lunak.',
					'Mengembangkan prototipe chatbot NLP/ML untuk klasifikasi urgensi kerusakan kendaraan BMN dari laporan kondisi dan riwayat perawatan.'
				]
			}
		},
		{
			id: 'fullstack-2020',
			period: {
				en: 'Sep 2020 – Sep 2022',
				id: 'Sep 2020 – Sep 2022'
			},
			role: {
				en: 'Full Stack Developer',
				id: 'Full Stack Developer'
			},
			organization: {
				en: 'Independent Software & Consulting Studio (Anonymized)',
				id: 'Studio Konsultan & Perangkat Lunak (Anonim)'
			},
			location: {
				en: 'Bandung, Indonesia',
				id: 'Bandung, Indonesia'
			},
			summary: {
				en: 'Designed real-time backend services for IoT telemetry and automated structured survey reporting workflows.',
				id: 'Merancang layanan backend real-time untuk telemetri IoT dan mengotomasi alur pelaporan survei terstruktur.'
			},
			highlights: {
				en: [
					'Built real-time IoT backend ingestion and processing pipelines.',
					'Automated master survey report generation and optimized data processing workflows.'
				],
				id: [
					'Membangun pipeline ingest dan pemrosesan backend IoT secara real-time.',
					'Mengotomasi pembuatan laporan survei master dan mengoptimalkan alur pemrosesan data.'
				]
			}
		},
		{
			id: 'mobile-2019',
			period: {
				en: 'Aug 2019 – Aug 2020',
				id: 'Agu 2019 – Agu 2020'
			},
			role: {
				en: 'Mobile Developer',
				id: 'Mobile Developer'
			},
			organization: {
				en: 'Recruitment & Career Platform Company (Anonymized)',
				id: 'Perusahaan Platform Rekrutmen & Karier (Anonim)'
			},
			location: {
				en: 'Jakarta, Indonesia',
				id: 'Jakarta, Indonesia'
			},
			summary: {
				en: 'Started full-time software engineering by redesigning cross-platform Flutter apps and optimizing backend APIs.',
				id: 'Memulai karier rekayasa perangkat lunak penuh waktu dengan merancang ulang aplikasi Flutter lintas platform dan mengoptimalkan API backend.'
			},
			highlights: {
				en: [
					'Redesigned and optimized Android/iOS Flutter applications for smoother user flows.',
					'Maintained and tuned REST API endpoints supporting mobile reliability.'
				],
				id: [
					'Merancang ulang dan mengoptimalkan aplikasi Flutter Android/iOS agar alur pengguna lebih lancar.',
					'Memelihara dan mengoptimalkan endpoint REST API pendukung keandalan aplikasi mobile.'
				]
			}
		},
		{
			id: 'intern-2018',
			period: {
				en: 'Jan 2018 – Mar 2018',
				id: 'Jan 2018 – Mar 2018'
			},
			role: {
				en: 'Software Engineering Intern',
				id: 'Praktek Kerja Lapangan (RPL)'
			},
			organization: {
				en: 'PT Aegis Ultima Teknologi',
				id: 'PT Aegis Ultima Teknologi'
			},
			location: {
				en: 'Bandung, Indonesia',
				id: 'Bandung, Indonesia'
			},
			summary: {
				en: 'Early industry exposure covering version control, CMS workflows, advanced spreadsheets, and JavaScript GIS features.',
				id: 'Pengalaman industri awal mencakup version control, alur CMS, spreadsheet lanjutan, dan implementasi GIS dengan JavaScript.'
			},
			highlights: {
				en: [
					'Implemented web-based GIS mapping components using JavaScript.',
					'Adopted Git collaboration workflows and CMS administration practices.'
				],
				id: [
					'Mengimplementasikan komponen pemetaan GIS berbasis web menggunakan JavaScript.',
					'Mengadopsi alur kolaborasi Git dan praktik administrasi CMS.'
				]
			}
		}
	],
	education: [
		{
			id: 'itb-master',
			period: {
				en: 'Aug 2024 – Sep 2026 (Graduated Oct 2026)',
				id: 'Agu 2024 – Sep 2026 (Lulus Okt 2026)'
			},
			degree: {
				en: 'Master of Informatics — Cybersecurity',
				id: 'Magister Informatika — Cybersecurity'
			},
			institution: 'Institut Teknologi Bandung (ITB)',
			gpa: '3.49 / 4.00',
			focus: {
				en: 'Consensus security, collusion detection, and governance resilience',
				id: 'Keamanan konsensus, deteksi kolusi, dan ketahanan tata kelola'
			},
			details: {
				en: 'Thesis focused on analyzing and mitigating collusion patterns in Delegated Proof of Stake (DPoS) consensus, alongside validator committee optimization and governance security evaluation.',
				id: 'Tesis berfokus pada analisis dan mitigasi pola kolusi pada konsensus Delegated Proof of Stake (DPoS), optimasi pemilihan komite validator, serta evaluasi keamanan tata kelola.'
			}
		},
		{
			id: 'uin-bachelor',
			period: {
				en: 'Aug 2019 – Aug 2023',
				id: 'Agu 2019 – Agu 2023'
			},
			degree: {
				en: 'Bachelor of Informatics Engineering',
				id: 'Sarjana Teknik Informatika'
			},
			institution: 'UIN Sunan Gunung Djati Bandung',
			gpa: '3.79 / 4.00',
			focus: {
				en: 'Natural Language Processing & decision-support systems',
				id: 'Natural Language Processing & sistem pendukung keputusan'
			},
			details: {
				en: 'Undergraduate thesis built an NLP/BERT chatbot to classify state-owned vehicle (BMN) damage urgency from inspection reports and maintenance history.',
				id: 'Skripsi membangun chatbot NLP/BERT untuk klasifikasi urgensi kerusakan kendaraan Barang Milik Negara (BMN) dari laporan kondisi fisik dan riwayat perawatan.'
			}
		},
		{
			id: 'smk-rpl',
			period: {
				en: 'Jul 2016 – Jul 2019',
				id: 'Jul 2016 – Jul 2019'
			},
			degree: {
				en: 'Software Engineering (RPL)',
				id: 'Rekayasa Perangkat Lunak (RPL)'
			},
			institution: 'SMKN 1 Katapang, Bandung',
			focus: {
				en: 'Foundational software development, web design, and robotics/IoT clubs',
				id: 'Dasar pengembangan perangkat lunak, desain web, dan klub robotika/IoT'
			},
			details: {
				en: 'Recognized as Best Competency Exam Participant in Software Engineering (2019).',
				id: 'Terpilih sebagai Peserta Terbaik Uji Kompetensi RPL SMKN 1 Katapang (2019).'
			}
		}
	],
	organizations: [
		{
			id: 'himatif',
			period: { en: 'Mar 2022 – May 2023', id: 'Mar 2022 – Mei 2023' },
			role: {
				en: 'Chief of Research & Intellectual Division',
				id: 'Ketua Divisi Nalar dan Intelektual'
			},
			organization: 'HIMATIF UIN SGD',
			summary: {
				en: 'Led R&D planning, academic programming (IT FAIR), and coordination across student technical units.',
				id: 'Memimpin perencanaan R&D, program akademik (IT FAIR), serta koordinasi unit teknis mahasiswa.'
			}
		},
		{
			id: 'gdsc',
			period: { en: 'Aug 2021 – Oct 2022', id: 'Agu 2021 – Okt 2022' },
			role: {
				en: 'Chief of Developer and Speakers',
				id: 'Ketua Developer dan Speakers'
			},
			organization: 'Google Developer Student Club UIN SGD',
			summary: {
				en: 'Organized technical info sessions, hands-on workshops, and Solution Challenge R&D mentoring.',
				id: 'Menyelenggarakan sesi informasi teknis, workshop praktik, dan pendampingan R&D Solution Challenge.'
			}
		},
		{
			id: 'bso-android',
			period: { en: 'Jul 2021 – Jul 2022', id: 'Jul 2021 – Jul 2022' },
			role: {
				en: 'Leader',
				id: 'Ketua'
			},
			organization: 'BSO Android UIN SGD',
			summary: {
				en: 'Directed five workshop series culminating in five student-built mobile products.',
				id: 'Mengarahkan lima rangkaian workshop yang menghasilkan lima produk mobile karya mahasiswa.'
			}
		},
		{
			id: 'robotika',
			period: { en: 'May 2022 – Mar 2023', id: 'Mei 2022 – Mar 2023' },
			role: { en: 'Member', id: 'Anggota' },
			organization: 'Robotika UIN SGD',
			summary: {
				en: 'Participated in robotics training, learning module development, and workshop facilitation.',
				id: 'Berpartisipasi dalam pelatihan robotika, penyusunan modul belajar, dan fasilitasi workshop.'
			}
		}
	],
	achievements: [
		{
			id: 'iicyms-2022',
			year: '2022',
			title: {
				en: 'Gold Medal — IICYMS (Computer Science)',
				id: 'Medali Emas — IICYMS (Computer Science)'
			},
			detail: {
				en: 'International Invention Competition for Young Moslem Scientists.',
				id: 'International Invention Competition for Young Moslem Scientists.'
			}
		},
		{
			id: 'myso-2022',
			year: '2022',
			title: {
				en: 'Special Award for Best Team — MYSO',
				id: 'Special Award for Best Team — MYSO'
			},
			detail: {
				en: 'Malaysia Young Scientist Organization recognition for collaborative R&D.',
				id: 'Penghargaan Malaysia Young Scientist Organization untuk kolaborasi riset dan pengembangan.'
			}
		},
		{
			id: 'toefl-2024',
			year: '2024',
			title: {
				en: 'TOEFL ITP Score: 505',
				id: 'Skor TOEFL ITP: 505'
			},
			detail: {
				en: 'Standardized English proficiency assessment.',
				id: 'Penilaian kemahiran bahasa Inggris terstandar.'
			}
		},
		{
			id: 'lks-2019',
			year: '2019',
			title: {
				en: '2nd Place — Regency Web Design Competition (LKS)',
				id: 'Juara 2 — LKS Web Design Tingkat Kabupaten'
			},
			detail: {
				en: 'Vocational student competency competition in web design and frontend engineering.',
				id: 'Lomba Kompetensi Siswa SMK bidang desain web dan rekayasa frontend.'
			}
		}
	],
	skillGroups: [
		{
			id: 'platform-devops',
			label: {
				en: 'Platform & Delivery',
				id: 'Platform & Pengiriman'
			},
			items: ['Docker', 'CI/CD Pipelines', 'Linux Server Ops', 'Cloud Infrastructure', 'Observability', 'GitOps Practices']
		},
		{
			id: 'security-research',
			label: {
				en: 'Security & Governance',
				id: 'Keamanan & Tata Kelola'
			},
			items: ['Automated Security Scanning', 'Privacy Engineering', 'Sensor Payload Encryption', 'DPoS Consensus Analysis', 'Mutation Testing', 'Risk Mitigation']
		},
		{
			id: 'data-iot',
			label: {
				en: 'Data & Real-Time IoT',
				id: 'Data & IoT Real-Time'
			},
			items: ['MQTT', 'Redis', 'InfluxDB', 'PostgreSQL', 'Time-Series Analytics', 'ERP & Warehouse Workflows']
		},
		{
			id: 'application-engineering',
			label: {
				en: 'Application Engineering',
				id: 'Rekayasa Aplikasi'
			},
			items: ['TypeScript', 'SvelteKit', 'React', 'Laravel', 'Python / Flask', 'Flutter']
		}
	],
	researchSummary: {
		title: {
			en: 'Mitigating Collusion Patterns in DPoS Consensus',
			id: 'Mitigasi Pola Kolusi pada Konsensus DPoS'
		},
		period: {
			en: 'Aug 2024 – Sep 2026 (Graduated Oct 2026)',
			id: 'Agu 2024 – Sep 2026 (Lulus Okt 2026)'
		},
		institution: 'Institut Teknologi Bandung (ITB)',
		overview: {
			en: 'Investigated how coordinated voting and cartel formation weaken decentralization in Delegated Proof of Stake (DPoS) networks, focusing on validator committee selection strategies and governance security evaluation.',
			id: 'Meneliti bagaimana pemungutan suara terkoordinasi dan pembentukan kartel melemahkan desentralisasi pada jaringan Delegated Proof of Stake (DPoS), dengan fokus pada strategi pemilihan komite validator dan evaluasi keamanan tata kelola.'
		},
		focusAreas: {
			en: [
				'Collusion and cartel pattern modeling in delegated voting graphs',
				'Validator committee selection optimization for resilience',
				'Governance security evaluation and follow-up publication planning'
			],
			id: [
				'Pemodelan pola kolusi dan kartel pada graf pemungutan suara delegasi',
				'Optimasi pemilihan komite validator untuk meningkatkan ketahanan jaringan',
				'Evaluasi keamanan tata kelola serta rencana publikasi lanjutan'
			]
		},
		status: {
			en: 'Graduate thesis completed; public summary available in Nodes & Narratives.',
			id: 'Tesis Magister selesai; ringkasan publik tersedia di Nodes & Narratives.'
		}
	}
};

export class StaticProfileRepository implements ProfileRepository {
	constructor(private readonly profile: PublicProfile = staticProfileData) {}

	getPublicProfile(): PublicProfile {
		return this.profile;
	}
}
