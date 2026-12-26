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
		en: 'I build secure, reliable systems that make work simpler.',
		id: 'Saya membangun sistem yang aman dan andal agar pekerjaan lebih sederhana.'
	},
	heroSubheadline: {
		en: 'I focus on platform engineering, application security, and practical automation—shaped by running real systems in production since 2019.',
		id: 'Fokus saya ada di platform engineering, keamanan aplikasi, dan otomasi praktis—ditempa dari pengalaman menjalankan sistem produksi sejak 2019.'
	},
	shortBio: {
		en: "Hi, I'm Akhdan—Co-Founder & COO at BTEKLabs and a Cybersecurity Master graduate from Institut Teknologi Bandung (Oct 2026). I've been building backend, mobile, cloud, and IoT systems since 2019, and since 2024 I've led cross-functional teams of 10+ developers to ship reliable software.",
		id: 'Halo, saya Akhdan—Co-Founder & COO di BTEKLabs sekaligus lulusan Magister Informatika bidang Cybersecurity dari Institut Teknologi Bandung (Okt 2026). Sejak 2019 saya membangun sistem backend, mobile, cloud, dan IoT, dan sejak 2024 saya memimpin tim engineering lintas fungsi berisi 10+ developer.'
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
				en: 'Started full-time engineering',
				id: 'Mulai berkarier penuh waktu'
			},
			description: {
				en: 'I started full-time in August 2019 building cross-platform Flutter apps and tuning backend APIs.',
				id: 'Saya mulai bekerja penuh waktu pada Agustus 2019 membangun aplikasi Flutter lintas platform dan mengoptimalkan API backend.'
			}
		},
		{
			id: 'cofounder-2022',
			year: '2022',
			title: {
				en: 'Co-founded BTEKLabs',
				id: 'Ikut mendirikan BTEKLabs'
			},
			description: {
				en: 'Co-founded PT Bandung Semesta Teknologi (BTEKLabs) in September 2022 to build dependable enterprise systems.',
				id: 'Saya ikut mendirikan PT Bandung Semesta Teknologi (BTEKLabs) pada September 2022 untuk membangun sistem enterprise yang andal.'
			}
		},
		{
			id: 'leadership-2024',
			year: '2024',
			title: {
				en: 'Led teams of 10+ developers',
				id: 'Memimpin tim 10+ developer'
			},
			description: {
				en: 'I stepped into formal engineering leadership, guiding cross-functional teams, delivery governance, and cloud security.',
				id: 'Saya mengambil peran kepemimpinan engineering secara formal, membimbing tim lintas fungsi, tata kelola pengiriman, dan keamanan cloud.'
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
				en: 'Finished my Master’s at ITB in September 2026 (graduated Oct 2026), researching collusion patterns in DPoS consensus.',
				id: 'Saya menyelesaikan studi Magister di ITB pada September 2026 (wisuda Okt 2026) dengan riset pola kolusi pada konsensus DPoS.'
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
				en: 'I run engineering operations, delivery reliability, cloud infrastructure, and automated security across our client engagements.',
				id: 'Saya menjalankan operasional engineering, keandalan pengiriman, infrastruktur cloud, serta keamanan otomatis di berbagai proyek klien kami.'
			},
			highlights: {
				en: [
					'Managed cross-functional teams of 10+ developers (formal engineering leadership milestone since 2024).',
					'Led 5+ enterprise-scale projects with 100% on-time completion (BTEKLabs aggregate).',
					'Designed and standardized cloud infrastructure that cut downtime by 30%.',
					'Integrated CI/CD pipelines with automated security scanning, cutting pre-production code vulnerabilities by 40%.'
				],
				id: [
					'Mengelola tim lintas fungsi berisi 10+ developer (tonggak kepemimpinan engineering formal sejak 2024).',
					'Memimpin 5+ proyek skala enterprise dengan penyelesaian tepat waktu 100% (agregat BTEKLabs).',
					'Merancang dan menstandardisasi infrastruktur cloud yang memangkas downtime sebesar 30%.',
					'Mengintegrasikan pipeline CI/CD dengan automated security scanning, menekan kerentanan kode pra-produksi sebesar 40%.'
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
				en: 'Internship',
				id: 'Magang (IT & Riset)'
			},
			organization: {
				en: 'Direktorat Jenderal Pendidikan Islam, Kementerian Agama RI',
				id: 'Direktorat Jenderal Pendidikan Islam, Kementerian Agama RI'
			},
			location: {
				en: 'Jakarta, Indonesia',
				id: 'Jakarta, Indonesia'
			},
			summary: {
				en: 'I handled day-to-day IT support for internal workflows while building my undergraduate thesis chatbot to help prioritize vehicle maintenance.',
				id: 'Saya menangani dukungan IT harian untuk alur kerja internal sekaligus membangun chatbot skripsi untuk membantu memprioritaskan perawatan kendaraan dinas.'
			},
			highlights: {
				en: [
					'Provided day-to-day IT support for hardware and software workflows across the office.',
					'Built my undergraduate thesis ML/NLP chatbot for classifying state-owned vehicle (BMN) damage urgency from inspection reports and maintenance logs.'
				],
				id: [
					'Memberikan dukungan IT harian untuk alur kerja perangkat keras dan lunak di lingkungan kantor.',
					'Membangun chatbot ML/NLP untuk tugas akhir yang mengklasifikasikan urgensi kerusakan kendaraan BMN dari laporan inspeksi dan riwayat perawatan.'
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
				en: 'Full Stack Developer (Full-time)',
				id: 'Full Stack Developer (Penuh Waktu)'
			},
			organization: {
				en: 'PT Gilang Joseph Financial Studio',
				id: 'PT Gilang Joseph Financial Studio'
			},
			location: {
				en: 'Bandung, Indonesia',
				id: 'Bandung, Indonesia'
			},
			summary: {
				en: 'I built real-time IoT backend services and automated heavy manual survey reporting workflows.',
				id: 'Saya membangun layanan backend IoT real-time dan mengotomasi alur pelaporan survei yang sebelumnya serba manual.'
			},
			highlights: {
				en: [
					'Built real-time IoT backend architecture sustaining <200ms latency.',
					'Automated master survey report generation, cutting manual data processing time by 70%.'
				],
				id: [
					'Membangun arsitektur backend IoT real-time dengan latensi <200ms.',
					'Mengotomasi pembuatan laporan survei master hingga memangkas waktu pengolahan data manual sebesar 70%.'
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
				en: 'Mobile Developer (Full-time)',
				id: 'Mobile Developer (Penuh Waktu)'
			},
			organization: {
				en: 'PT Kerja Keren Indonesia',
				id: 'PT Kerja Keren Indonesia'
			},
			location: {
				en: 'Jakarta, Indonesia',
				id: 'Jakarta, Indonesia'
			},
			summary: {
				en: 'My first full-time engineering role, where I focused on cross-platform Flutter apps and backend API performance.',
				id: 'Peran engineering penuh waktu pertama saya, tempat saya fokus pada aplikasi Flutter lintas platform dan performa API backend.'
			},
			highlights: {
				en: [
					'Redesigned and optimized Flutter apps for Android & iOS to improve user engagement and runtime performance.',
					'Maintained and optimized 20+ API endpoints, improving response speed by 25%.'
				],
				id: [
					'Merancang ulang dan mengoptimalkan aplikasi Flutter untuk Android & iOS guna meningkatkan kenyamanan pengguna dan performa.',
					'Memelihara dan mengoptimalkan 20+ endpoint API sehingga meningkatkan kecepatan respons sebesar 25%.'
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
				en: 'Internship (Software Engineering)',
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
				en: 'My earliest industry experience—learning team collaboration, reporting automation, CMS architecture, and web mapping.',
				id: 'Pengalaman industri pertama saya—belajar kolaborasi tim, otomasi pelaporan, arsitektur CMS, dan pemetaan web.'
			},
			highlights: {
				en: [
					'Applied advanced Excel formulas to speed up asset reporting.',
					'Learned CMS architecture for company websites and adopted Git version control for team collaboration.',
					'Implemented interactive web GIS features using JavaScript.'
				],
				id: [
					'Menerapkan rumus Excel lanjutan untuk mempercepat pelaporan aset.',
					'Mempelajari arsitektur CMS untuk situs perusahaan dan mulai menggunakan Git untuk kolaborasi tim.',
					'Mengimplementasikan fitur GIS web interaktif menggunakan JavaScript.'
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
				en: 'For my thesis, I analyzed and mitigated collusion patterns in Delegated Proof of Stake (DPoS) consensus, alongside validator committee optimization and governance security evaluation.',
				id: 'Untuk tesis, saya menganalisis dan memitigasi pola kolusi pada konsensus Delegated Proof of Stake (DPoS), sekaligus mengkaji optimasi komite validator dan evaluasi keamanan tata kelola.'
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
				en: 'For my undergraduate thesis, I built an NLP/BERT chatbot to classify state-owned vehicle (BMN) damage urgency from inspection reports and maintenance history.',
				id: 'Untuk skripsi, saya membangun chatbot NLP/BERT untuk mengklasifikasikan urgensi kerusakan kendaraan Barang Milik Negara (BMN) dari laporan kondisi fisik dan riwayat perawatan.'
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
				en: 'I was recognized as Best Competency Exam Participant in Software Engineering (2019).',
				id: 'Saya terpilih sebagai Peserta Terbaik Uji Kompetensi RPL SMKN 1 Katapang (2019).'
			}
		}
	],
	organizations: [
		{
			id: 'himatif',
			period: { en: 'Mar 2022 – May 2023', id: 'Mar 2022 – Mei 2023' },
			role: {
				en: 'Chief of Nalar dan Intelektual Division',
				id: 'Ketua Divisi Nalar dan Intelektual'
			},
			organization: 'HIMATIF — UIN Sunan Gunung Djati Bandung',
			summary: {
				en: 'I planned R&D initiatives, ran the IT FAIR event, and coordinated with BSO Teknik Informatika.',
				id: 'Saya merencanakan inisiatif R&D, menyelenggarakan acara IT FAIR, dan berkoordinasi dengan BSO Teknik Informatika.'
			}
		},
		{
			id: 'robotika',
			period: { en: 'May 2022 – Mar 2023', id: 'Mei 2022 – Mar 2023' },
			role: { en: 'Member', id: 'Anggota' },
			organization: 'Robotika — UIN Sunan Gunung Djati Bandung',
			summary: {
				en: 'I joined basic robotics training, contributed to research division training modules, and helped run info sessions and online workshops.',
				id: 'Saya mengikuti pelatihan dasar robotika, berkontribusi menyusun modul pelatihan divisi riset, serta membantu sesi informasi dan workshop online.'
			}
		},
		{
			id: 'gdsc',
			period: { en: 'Aug 2021 – Oct 2022', id: 'Agu 2021 – Okt 2022' },
			role: {
				en: 'Chief of Developer and Speakers',
				id: 'Ketua Developer dan Speakers'
			},
			organization: 'Google Developer Student Club — Chapter UIN Sunan Gunung Djati Bandung',
			summary: {
				en: 'I organized technical info sessions and workshops, and supported R&D for the Solution Challenge.',
				id: 'Saya mengorganisasi sesi informasi teknis dan workshop, serta mendukung R&D untuk Solution Challenge.'
			}
		},
		{
			id: 'bso-android',
			period: { en: 'Jul 2021 – Jul 2022', id: 'Jul 2021 – Jul 2022' },
			role: {
				en: 'Leader',
				id: 'Ketua'
			},
			organization: 'BSO Android — Teknik Informatika UIN Sunan Gunung Djati Bandung',
			summary: {
				en: 'I planned and ran 5 workshop programs, shipped 5 mobile products with the team, and hosted info sessions.',
				id: 'Saya merencanakan dan menjalankan 5 program workshop, merilis 5 produk mobile bersama tim, serta memandu sesi informasi.'
			}
		},
		{
			id: 'kir-smkn1',
			period: { en: 'Oct 2017 – Oct 2018', id: 'Okt 2017 – Okt 2018' },
			role: {
				en: 'Chief of Extracurricular',
				id: 'Ketua Ekstrakurikuler'
			},
			organization: 'Kelompok Ilmiah Remaja (KIR) — SMKN 1 Katapang',
			summary: {
				en: 'I researched and built robotics and IoT prototypes, documented our R&D in scientific papers, and competed in robotics competitions.',
				id: 'Saya meneliti dan merakit prototipe robotika serta IoT, mendokumentasikan R&D dalam karya ilmiah, dan mengikuti berbagai kompetisi robotika.'
			}
		},
		{
			id: 'osis-smkn1',
			period: { en: 'Sep 2017 – Sep 2018', id: 'Sep 2017 – Sep 2018' },
			role: {
				en: 'Chief of Leadership Division',
				id: 'Ketua Divisi Kepemimpinan'
			},
			organization: 'OSIS — SMKN 1 Katapang',
			summary: {
				en: 'I organized leadership camps and school events, supervised student leadership programs, and facilitated student discussion forums.',
				id: 'Saya mengorganisasi latihan kepemimpinan dan acara sekolah, mengawasi program kepemimpinan siswa, serta memfasilitasi forum diskusi siswa.'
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
			items: [
				'Docker',
				'CI/CD Pipelines',
				'Linux Server Ops',
				'Cloud Infrastructure',
				'Observability',
				'GitOps Practices'
			]
		},
		{
			id: 'security-research',
			label: {
				en: 'Security & Governance',
				id: 'Keamanan & Tata Kelola'
			},
			items: [
				'Automated Security Scanning',
				'Privacy Engineering',
				'Sensor Payload Encryption',
				'DPoS Consensus Analysis',
				'Mutation Testing',
				'Risk Mitigation'
			]
		},
		{
			id: 'data-iot',
			label: {
				en: 'Data & Real-Time IoT',
				id: 'Data & IoT Real-Time'
			},
			items: [
				'MQTT',
				'Redis',
				'InfluxDB',
				'PostgreSQL',
				'Time-Series Analytics',
				'ERP & Warehouse Workflows'
			]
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
			en: 'I investigated how coordinated voting and cartel formation weaken decentralization in Delegated Proof of Stake (DPoS) networks, focusing on validator committee selection strategies and governance security evaluation.',
			id: 'Saya meneliti bagaimana pemungutan suara terkoordinasi dan pembentukan kartel melemahkan desentralisasi pada jaringan Delegated Proof of Stake (DPoS), dengan fokus pada strategi pemilihan komite validator dan evaluasi keamanan tata kelola.'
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
			en: 'My thesis is complete—you can read a public summary in Nodes & Narratives.',
			id: 'Tesis saya sudah selesai—ringkasan publiknya bisa Anda baca di Nodes & Narratives.'
		}
	}
};

export class StaticProfileRepository implements ProfileRepository {
	constructor(private readonly profile: PublicProfile = staticProfileData) {}

	getPublicProfile(): PublicProfile {
		return this.profile;
	}
}
