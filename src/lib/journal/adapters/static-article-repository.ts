import type { Article } from '../entities/article';
import type { ArticleRepository } from '../repositories/article-repository';

export const staticArticles: Article[] = [
	{
		slug: 'from-complex-systems-to-simple-outcomes',
		publishedAt: '2026-11-28',
		readingTimeMinutes: 4,
		topic: {
			en: 'Platform Philosophy',
			id: 'Filosofi Platform'
		},
		title: {
			en: 'From Complex Systems to Simple Outcomes',
			id: 'Dari Sistem Kompleks ke Hasil yang Sederhana'
		},
		excerpt: {
			en: 'My opening notes for Nodes & Narratives on why reliable infrastructure, security-by-design, and human-centered automation belong together.',
			id: 'Catatan pembuka saya di Nodes & Narratives tentang mengapa infrastruktur andal, keamanan sejak awal, dan otomasi yang manusiawi harus berjalan beriringan.'
		},
		tags: {
			en: ['Platform Engineering', 'Security', 'Automation'],
			id: ['Platform Engineering', 'Keamanan', 'Otomasi']
		},
		relatedCaseSlug: 'automated-software-delivery',
		sections: [
			{
				heading: {
					en: 'Why Nodes & Narratives exists',
					id: 'Mengapa Nodes & Narratives hadir'
				},
				paragraphs: {
					en: [
						'Modern software work rarely fails because engineers cannot draw a diagram. It fails when we build technical systems that ignore how operators actually deploy, verify, and coordinate under pressure.',
						'I started Nodes & Narratives to share honest, concise notes from both sides of that boundary: the systems underneath (pipelines, telemetry, security gates, consensus protocols) and the human workflows that rely on them.'
					],
					id: [
						'Pekerjaan perangkat lunak modern jarang gagal karena tim tidak mampu menggambar diagram. Kegagalan muncul ketika kita membangun sistem teknis yang mengabaikan cara operator benar-benar melakukan rilis, verifikasi, dan koordinasi di bawah tekanan.',
						'Saya memulai Nodes & Narratives untuk berbagi catatan jujur dan ringkas dari dua sisi batas tersebut: sistem di baliknya (pipeline, telemetri, gerbang keamanan, protokol konsensus) serta alur kerja manusia yang bergantung padanya.'
					]
				}
			},
			{
				heading: {
					en: 'Three habits that keep systems calm',
					id: 'Tiga kebiasaan yang menjaga sistem tetap tenang'
				},
				paragraphs: {
					en: [
						'Across production work since 2019 and leading our team at BTEKLabs, I keep coming back to the same three practical habits that prevent avoidable incidents.'
					],
					id: [
						'Dari berbagai sistem produksi sejak 2019 dan memimpin tim di BTEKLabs, saya selalu kembali ke tiga kebiasaan praktis yang sama untuk mencegah insiden yang sebenarnya bisa dihindari.'
					]
				},
				bullets: {
					en: [
						'Automate verification before release: tests and security scanning should stop risky artifacts automatically rather than relying on late-night checklists.',
						'Design for imperfect inputs: whether telemetry comes from a remote sensor or a community volunteer, validation belongs at the boundary.',
						'Fit the workflow people already trust: the cleanest automation disappears into existing communication habits instead of adding a new manual burden.'
					],
					id: [
						'Otomasi verifikasi sebelum rilis: pengujian dan security scanning harus menghentikan artefak berisiko secara otomatis, bukan bergantung pada daftar periksa tengah malam.',
						'Rancang untuk input yang tidak sempurna: baik telemetri dari sensor lapangan maupun data dari relawan komunitas, validasi wajib berada di batas masuk.',
						'Sesuaikan dengan alur yang sudah dipercaya pengguna: otomasi terbaik menyatu dengan kebiasaan komunikasi yang ada, bukan menambah beban manual baru.'
					]
				},
				callout: {
					en: 'Complexity is acceptable inside the platform when it earns simplicity, safety, and clarity for the people using it.',
					id: 'Kompleksitas di dalam platform dapat diterima selama ia menghasilkan kesederhanaan, keamanan, dan kejelasan bagi penggunanya.'
				}
			}
		]
	},
	{
		slug: 'detecting-collusion-patterns-in-dpos-consensus',
		publishedAt: '2026-12-10',
		readingTimeMinutes: 5,
		topic: {
			en: 'Cybersecurity Research',
			id: 'Riset Cybersecurity'
		},
		title: {
			en: 'Detecting Collusion Patterns in DPoS Consensus',
			id: 'Mendeteksi Pola Kolusi pada Konsensus DPoS'
		},
		excerpt: {
			en: 'A public summary of my graduate cybersecurity research at ITB on voter coordination, cartel formation, and resilient validator committee selection.',
			id: 'Ringkasan publik riset Magister Cybersecurity saya di ITB mengenai koordinasi pemilih, pembentukan kartel, serta pemilihan komite validator yang tangguh.'
		},
		tags: {
			en: ['DPoS', 'Consensus Security', 'Governance'],
			id: ['DPoS', 'Keamanan Konsensus', 'Tata Kelola']
		},
		relatedCaseSlug: 'real-time-iot-monitoring',
		sections: [
			{
				heading: {
					en: 'The core problem in delegated governance',
					id: 'Masalah inti pada tata kelola delegasi'
				},
				paragraphs: {
					en: [
						'Delegated Proof of Stake (DPoS) trades massive validator sets for higher throughput by letting token holders elect a smaller committee of block producers.',
						'That efficiency introduces a familiar governance tension: when voting power concentrates or participants coordinate off-protocol, a coalition can dominate committee seats and weaken the decentralization guarantees the network promises.'
					],
					id: [
						'Delegated Proof of Stake (DPoS) menukar jumlah validator yang sangat besar demi throughput lebih tinggi dengan membiarkan pemegang token memilih komite kecil produsen blok.',
						'Efisiensi ini memunculkan ketegangan tata kelola: ketika kekuatan suara terkonsentrasi atau peserta berkoordinasi di luar protokol, sebuah koalisi dapat mendominasi kursi komite dan melemahkan jaminan desentralisasi jaringan.'
					]
				}
			},
			{
				heading: {
					en: 'Research focus at ITB (2024–2026)',
					id: 'Fokus riset di ITB (2024–2026)'
				},
				paragraphs: {
					en: [
						'I did this research as part of my Master of Informatics — Cybersecurity program at Institut Teknologi Bandung (completed September 2026, graduated October 2026). In it, I examine how collusion patterns emerge and how selection mechanisms can push back.'
					],
					id: [
						'Saya mengerjakan riset ini sebagai bagian dari program Magister Informatika — Cybersecurity di Institut Teknologi Bandung (selesai September 2026, wisuda Oktober 2026). Di dalamnya, saya menelaah bagaimana pola kolusi muncul dan bagaimana mekanisme pemilihan dapat meresponsnya.'
					]
				},
				bullets: {
					en: [
						'Collusion and cartel formation modeling: understanding how coordinated voting clusters behave across governance rounds.',
						'Validator committee selection optimization: evaluating committee selection rules that reduce single-coalition dominance.',
						'Governance security evaluation: balancing decentralization resilience with practical protocol assumptions.'
					],
					id: [
						'Pemodelan kolusi dan pembentukan kartel: memahami perilaku klaster pemungutan suara terkoordinasi di berbagai putaran tata kelola.',
						'Optimasi pemilihan komite validator: mengevaluasi aturan seleksi komite yang menekan dominasi satu koalisi.',
						'Evaluasi keamanan tata kelola: menyeimbangkan ketahanan desentralisasi dengan asumsi operasional protokol.'
					]
				},
				callout: {
					en: 'This post is a high-level public summary of my thesis. I plan to pursue formal publication steps as follow-up research work.',
					id: 'Tulisan ini adalah ringkasan publik tingkat tinggi dari tesis saya. Saya berencana melanjutkan langkah publikasi formal sebagai tindak lanjut riset.'
				}
			}
		]
	}
];

export class StaticArticleRepository implements ArticleRepository {
	constructor(private readonly items: readonly Article[] = staticArticles) {}

	list(): readonly Article[] {
		return this.items;
	}

	findBySlug(slug: string): Article | undefined {
		return this.items.find((item) => item.slug === slug);
	}
}
