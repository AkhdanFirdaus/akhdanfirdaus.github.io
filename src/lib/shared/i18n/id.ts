import type { Dictionary } from './en';

export const id = {
	meta: {
		siteTitle: 'Akhdan Firdaus — Co-Founder & COO · Software Engineer',
		siteDescription:
			'Membangun sistem yang aman, andal, dan menyederhanakan pekerjaan. Portofolio, studi kasus arsitektur, lab rekayasa interaktif, dan Nodes & Narratives oleh Akhdan Firdaus.',
		brandName: 'Akhdan Firdaus',
		journalName: 'Nodes & Narratives',
		ogLocale: 'id_ID'
	},
	a11y: {
		skipToContent: 'Lompat ke konten utama',
		mainNav: 'Navigasi utama',
		mobileNavToggle: 'Buka atau tutup menu navigasi',
		languageSwitcher: 'Ganti bahasa',
		readingThemeToggleLight: 'Ubah bagian baca ke mode gelap',
		readingThemeToggleDark: 'Ubah bagian baca ke mode terang',
		readingThemeLabel: 'Tema baca'
	},
	nav: {
		work: 'Karya',
		lab: 'Lab',
		about: 'Tentang',
		journal: 'Jurnal',
		cv: 'CV',
		contact: 'Diskusi',
		homeAria: 'Beranda Akhdan Firdaus'
	},
	hero: {
		eyebrow: 'Co-Founder & COO · Software Engineer',
		headline: 'Membangun sistem yang aman, andal, dan menyederhanakan pekerjaan.',
		subheadline:
			'Saya memimpin rekayasa perangkat lunak, keandalan platform, dan otomasi praktis—mengubah alur kerja teknis yang kompleks menjadi hasil yang jelas dan dapat diandalkan.',
		primaryCta: 'Lihat karya pilihan',
		secondaryCta: 'Coba lab rekayasa',
		architectureLabel: 'Arsitektur Hidup',
		assemble: 'Rakit',
		expand: 'Bentangkan',
		layers: {
			platform: {
				name: 'Platform',
				caption: 'API tangguh, pipeline event, dan infrastruktur teramati yang dirancang untuk uptime.'
			},
			security: {
				name: 'Keamanan',
				caption: 'Pemeriksaan otomatis, batas privasi, dan gerbang security-by-design sebelum rilis.'
			},
			workflow: {
				name: 'Alur Kerja',
				caption: 'Otomasi berpusat pada manusia yang mengikuti cara tim dan komunitas bekerja.'
			}
		},
		fallbackNote: 'Mode skematik interaktif 2.5D'
	},
	impact: {
		eyebrow: 'Rekam Jejak',
		title: 'Hasil terukur di BTEKLabs',
		scopeNote:
			'Metrik agregat pengiriman proyek di BTEKLabs (bukan diklaim sebagai hasil satu studi kasus anonim tertentu).',
		timelineTitle: 'Ringkasan perjalanan',
		sinceLabel: 'Sejak'
	},
	work: {
		eyebrow: 'Karya Pilihan',
		title: 'Sistem yang dibangun untuk keandalan dan kejelasan',
		subtitle:
			'Studi kasus anonim yang menyoroti keputusan arsitektur, batas keamanan, dan hasil praktis.',
		viewAll: 'Lihat semua studi kasus',
		readCaseStudy: 'Baca studi kasus',
		openInLab: 'Simulasikan di Lab',
		backToWork: 'Kembali ke semua karya',
		sections: {
			challenge: 'Tantangan',
			role: 'Peran & Ruang Lingkup',
			approach: 'Arsitektur & Pendekatan',
			outcome: 'Hasil',
			diagram: 'Arsitektur Konseptual',
			stack: 'Teknologi Utama'
		},
		anonymizedBadge: 'Proyek Anonim'
	},
	lab: {
		eyebrow: 'Lab Rekayasa Interaktif',
		title: 'Lihat bagaimana sistem tetap andal di bawah tekanan',
		subtitle:
			'Telusuri pipeline rekayasa deterministik untuk melihat bagaimana validasi, gerbang keamanan, dan pemeriksaan alur kerja mencegah kegagalan sebelum sampai ke pengguna.',
		syntheticBadge: 'Demo ilustratif / sintetis',
		previewCta: 'Buka Lab Rekayasa penuh',
		conditionLabel: 'Kondisi input',
		runButton: 'Jalankan simulasi',
		rerunButton: 'Ulangi',
		resetButton: 'Reset',
		statusIdle: 'Siap disimulasikan',
		statusRunning: 'Menjalankan pipeline…',
		statusPassed: 'Semua gerbang lolos',
		statusBlocked: 'Berhenti di gerbang keamanan',
		stagesHeading: 'Tahapan pipeline',
		resultHeading: 'Hasil simulasi',
		relatedCase: 'Studi kasus terkait'
	},
	approach: {
		eyebrow: 'Cara Kerja',
		title: 'Rekayasa praktis, dari awal hingga tuntas',
		steps: [
			{
				id: 'understand',
				number: '01',
				title: 'Pahami',
				description:
					'Petakan batasan operasional nyata, kebutuhan kepatuhan, dan cara orang berkomunikasi sebelum memilih teknologi.'
			},
			{
				id: 'design',
				number: '02',
				title: 'Rancang',
				description:
					'Susun batas arsitektur yang jelas, skenario kegagalan, dan kontrol security-by-design agar sistem mudah dipelihara.'
			},
			{
				id: 'deliver',
				number: '03',
				title: 'Kirim',
				description:
					'Rilis secara bertahap dengan CI/CD otomatis, pemeriksaan berulang, dan komunikasi transparan ke pemangku kepentingan.'
			},
			{
				id: 'improve',
				number: '04',
				title: 'Sempurnakan',
				description:
					'Amati perilaku produksi, kurangi hambatan, dan tingkatkan keandalan berdasarkan umpan balik operasional nyata.'
			}
		]
	},
	about: {
		eyebrow: 'Tentang',
		title: 'Kepemimpinan rekayasa yang berakar pada sistem dan keamanan',
		intro:
			'Dari membangun perangkat lunak sejak 2019 hingga ikut mendirikan BTEKLabs dan memimpin tim engineering, fokus saya berada di persimpangan sistem backend yang andal, keamanan siber, dan otomasi yang ramah pengguna.',
		viewProfile: 'Baca profil lengkap',
		viewCv: 'Lihat CV siap cetak',
		sections: {
			career: 'Linimasa Karier',
			education: 'Pendidikan',
			research: 'Fokus Riset',
			leadership: 'Kepemimpinan & Komunitas'
		},
		researchBadge: 'Tesis Magister ITB · Keamanan Siber',
		highlights: {
			title: 'Sekilas'
		}
	},
	cv: {
		eyebrow: 'Curriculum Vitae',
		title: 'CV Publik',
		subtitle:
			'Ringkasan publik terbaru selaras dengan kelulusan ITB (Okt 2026) dan proyek klien yang dianonimkan.',
		printButton: 'Cetak / Simpan sebagai PDF',
		backToAbout: 'Kembali ke Tentang',
		sections: {
			summary: 'Ringkasan',
			experience: 'Pengalaman',
			education: 'Pendidikan',
			impact: 'Dampak Agregat BTEKLabs',
			skills: 'Area Utama',
			research: 'Riset',
			contact: 'Kontak'
		},
		printNote: 'Gunakan dialog cetak browser lalu pilih "Simpan sebagai PDF" dengan ukuran kertas A4.'
	},
	journal: {
		eyebrow: 'Nodes & Narratives',
		title: 'Tulisan seputar sistem, keamanan, dan riset',
		subtitle:
			'Catatan baru dari pembangunan platform produksi, otomasi alur kerja, dan riset keamanan konsensus.',
		viewAll: 'Baca semua catatan',
		readArticle: 'Baca artikel',
		backToJournal: 'Kembali ke Jurnal',
		readingTimeSuffix: 'menit baca',
		publishedLabel: 'Diterbitkan',
		rssLabel: 'Feed RSS',
		tagsLabel: 'Topik'
	},
	contact: {
		eyebrow: 'Kontak',
		title: 'Mari membangun sesuatu yang andal bersama',
		subtitle:
			'Terbuka untuk diskusi kepemimpinan engineering, tinjauan arsitektur sistem, kolaborasi riset, dan advisory terpilih.',
		emailLabel: 'Email',
		copyEmail: 'Salin email',
		copiedEmail: 'Tersalin!',
		sendEmail: 'Kirim email',
		linkedinLabel: 'LinkedIn',
		githubLabel: 'GitHub',
		locationLabel: 'Berbasis di Indonesia · Ramah remote'
	},
	footer: {
		tagline: 'Co-Founder & COO · Software Engineer. Membangun sistem yang aman, andal, dan menyederhanakan pekerjaan.',
		navigationHeading: 'Jelajahi',
		connectHeading: 'Terhubung',
		readingThemeLabel: 'Permukaan baca',
		lightMode: 'Terang',
		darkMode: 'Gelap',
		copyright: 'Akhdan Firdaus. Dibangun dengan SvelteKit, Threlte, dan Bun.',
		privacyNote: 'Proyek klien dianonimkan untuk menghormati kerahasiaan.'
	}
} satisfies Dictionary;
