# Akhdan Firdaus — Website Concept & Design Direction

Dokumen draft konsep untuk website personal branding Akhdan Musyaffa Firdaus. Mengacu pada inventaris GitHub internal (`docs/internal/Personal Branding - GitHub Inventory.md`, gitignored), wawancara, dan hasil crosscheck resume (`docs/internal/Resume Crosscheck.md`, gitignored). Revisi kedua pada 25 Desember 2026 menggabungkan temuan resume dengan tren desain web kreatif dan interaktif 2026 menuju 2027. Akhdan menyatakan ketertarikan pada kombinasi **Systems in Motion × Interactive Engineering Lab** dan meminta eksplorasi visual serta interaksi lebih detail. Bagian 11 mengembangkan pilihan tersebut menjadi experience blueprint. Rancangan final dan implementasi menunggu keputusan desain berikutnya.

## 1. Konsep utama

### Systems in Motion — engineering with purpose

Website berfungsi sebagai **portofolio engineering interaktif yang berorientasi pada kepercayaan klien**. Pengunjung dapat mengalami secara visual bagaimana sebuah sistem dirancang, diamankan, diotomasi, dan dioperasikan, sambil mendapatkan akses cepat ke profil, bukti hasil, dan case studies.

**Nama brand publik:** Akhdan Firdaus  
**Identitas profesional yang diusulkan:** Co-Founder & COO · Software Engineer  
**Jabatan resmi:** Co-Founder & COO, BTEKLabs (sejak September 2022)  
**Fokus:** Platform Engineering · DevOps · Application Security  
**Headline:** Building secure, reliable systems that simplify work.

Gagasan visualnya menggunakan arsitektur sistem yang hidup sebagai elemen identitas. Bentuk 3D/2.5D berupa lapisan yang dapat dieksplorasi menggambarkan infrastruktur, security, data/integrasi, dan pengalaman pengguna. Saat pengunjung memilih lapisan atau mengikuti narasi scrolling, lapisan terhubung menjadi satu sistem dan membuka bukti proyek yang sesuai. Interaksi kreatif berakar pada kompetensi Akhdan, termasuk pengembangan end-to-end, platform engineering, automated delivery, privacy engineering, dan human-centered automation.

Crosscheck resume menguatkan kebutuhan menampilkan hasil konkret lebih awal: pengalaman profesional sejak 2019, Co-Founder & COO sejak 2022, kepemimpinan sejak 2024, 10+ anggota tim, 5+ proyek enterprise, 100% on-time completion untuk proyek tersebut, 30% penurunan downtime dan 40% penurunan kerentanan kode sebelum produksi. Metrik hasil ini telah dikonfirmasi Akhdan dan dapat dipublikasikan secara anonim dalam konteks BTEKLabs. Hal tersebut menjadi dasar penataan ulang home agar efek visual mengantarkan pengunjung ke bukti yang relevan.

Nama **Nodes & Narratives** layak dipertahankan sebagai identitas kanal tulisan. Nama Akhdan Firdaus menjadi identitas utama portfolio dan menjadi rujukan pada halaman kerja serta kontak. Nodes & Narratives menampung eksplorasi teknologi, riset, pembelajaran, dan refleksi personal yang relevan dengan karakter penulis.

## 2. Audiens, tujuan, dan perjalanan pengunjung

| Audiens | Informasi yang dicari | Jalur yang disarankan |
| --- | --- | --- |
| Calon klien dan mitra bisnis (utama) | Fokus bisnis, pengalaman, kualitas solusi, keamanan, kemampuan delivery dan kontak | Home → Trust & impact → Selected Work → Case Study → Contact; opsional Explore/Lab |
| Recruiter dan hiring manager | Keahlian, kontribusi individual, karier, kepemimpinan, pendidikan dan CV | Home → About → Experience/CV → Selected Work → Contact |
| Komunitas engineer, pembaca dan akademisi | Keputusan teknis, pembelajaran dan perspektif riset | Home → Engineering Lab → Journal → Artikel/Riset → About |

**CTA utama** — `Discuss a project`  
**CTA eksplorasi** — `Explore selected work` atau `Explore the system` untuk pengalaman interaktif.  
**CTA profesional pendukung** — `View profile` dan `Download CV` saat CV terkini tersedia.

Satu identitas dan satu navigasi melayani tiga audiens. Home memprioritaskan nilai, bukti, dan kontak. About dan halaman studi kasus menyediakan detail yang dibutuhkan recruiter, sementara Journal menjadi ruang tulisan yang mudah ditemukan.

Bahasa awal yang direkomendasikan adalah English-first untuk narasi profesional dan studi kasus, dengan tulisan berbahasa Indonesia tetap dapat diterbitkan pada Journal. Versi Indonesia lengkap dapat ditambahkan jika menjadi prioritas audiens lokal. Ini merupakan usulan editorial karena preferensi bahasa utama website belum ditetapkan.

## 3. Struktur informasi website

| Halaman | URL yang diusulkan | Isi utama | Navigasi |
| --- | --- | --- | --- |
| Home | `/` | Positioning, interactive signature, bukti pengalaman dan outcome, tiga featured projects, kompetensi, cara kerja, pengantar About dan Journal, kontak | Nama/logo |
| Work | `/work` | Portofolio terkurasi dengan deskripsi industri anonim, tantangan dan dampak | Work |
| Case study | `/work/[slug]` | Latar masalah, peran, pendekatan, keputusan teknis, hasil, learning dan kontak | Dari Work/Home |
| About | `/about` | Bio lengkap, pengalaman profesional, kepemimpinan, pendidikan, teknologi, riset tesis, penghargaan, CV | About |
| Journal | `/journal` | Nodes & Narratives, daftar artikel teknis, research notes, dan refleksi | Journal |
| Article | `/journal/[slug]` | Tulisan lengkap, tanggal, kategori, dan tautan terkait | Dari Journal/Home |
| Engineering Lab | `/lab` | Eksperimen interaktif dengan data sintetis yang menunjukkan ulang konsep seperti CI/CD, security checks, IoT dan workflow automation. | Explore, atau navigasi sekunder |
| Spatial experience (opsional) | `/explore` | Dunia 3D atau peta yang menghubungkan fokus engineering dan case studies. | Link `Explore the system` |
| Contact | `/#contact` | CTA kontak, LinkedIn dan kanal profesional yang telah diverifikasi | Contact |

Navigasi utama cukup **Work · About · Journal · Let's talk** dengan tombol Explore/Lab sebagai jalur interaktif opsional. Pendekatan engineering ditampilkan di Home dan diperkuat pada studi kasus sehingga pengunjung dapat menilai cara kerja melalui bukti konkret. Struktur HTML pada halaman Work, About dan case study tetap menjadi sumber konten yang cepat diakses, dapat dibagikan, dibaca melalui keyboard dan mobile, serta dapat diindeks. Jika nantinya jumlah studi kasus atau publikasi DPoS berkembang, halaman Research tersendiri dapat ditambahkan.

## 4. Struktur homepage dan rancangan isi

| Urutan | Section | Tujuan dan isi |
| --- | --- | --- |
| 1 | Header | Wordmark Akhdan Firdaus, navigasi sederhana, dan link `Let's talk`. |
| 2 | Hero: Systems in Motion | Jabatan resmi, headline, deskripsi singkat, CTA `Discuss a project` dan `Explore the system`. Signature model 3D berlapis (platform, security, data/integrasi, dan workflow pengguna). Tetap ada akses langsung ke karya. |
| 3 | Trust & impact | Pengalaman sejak 2019, Co-Founder & COO, serta penekanan visual pada hasil 5+ enterprise projects, 100% on-time completion, 30% less downtime, 40% fewer pre-production code vulnerabilities. Sebutkan konteks BTEKLabs pada kelompok metrik. |
| 4 | Selected work | Studi kasus IoT monitoring, automated delivery, community workflow automation, dengan animasi preview yang mengantarkan ke halaman kasus. |
| 5 | Engineering Lab preview | Satu eksperimen yang dapat dicoba, misalnya simulasi alur CI/CD dan security checks dengan status sintetis. CTA ke `/lab` untuk versi mendalam. |
| 6 | Expertise & approach | Platform Engineering & DevOps, Application Security, Automation & System Integration, Engineering Leadership. Tunjukkan empat langkah dari kebutuhan, desain aman, automation hingga feedback. Model/lapisan hero dapat digunakan kembali pada bagian ini sebagai visual brand. |
| 7 | About & credibility | Foto autentik, ringkasan karier dan jabatan resmi, pendidikan ITB, kepemimpinan 10+ orang, penghargaan, dan CV bila sudah diperbarui. |
| 8 | Research & Journal | Cuplikan riset DPoS dan artikel Nodes & Narratives. |
| 9 | Contact + footer | CTA konsultasi atau kolaborasi, LinkedIn, GitHub, email saat dikonfirmasi, dan navigasi pendukung. |

### Hero — draft copy publik

`Co-Founder & COO · Software Engineer`

> Building secure, reliable systems that simplify work.

> I'm Akhdan Firdaus, software engineer and Co-Founder & COO of BTEKLabs. I architect secure platforms, automate software delivery, and integrate systems that simplify the way businesses, teams, and communities work.

`Discuss a project` · `Explore the system` · shortcut `View work`

### Proof of experience

- **Since 2019** — Professional software engineering.
- **10+ people** — Most recent team led, with leadership experience since 2024.
- **Master's in Informatics** — Cybersecurity specialization, Institut Teknologi Bandung, October 2026.

Setelah hero tampilkan satu impact strip atau panel editorial dengan judul `Impact at BTEKLabs`: **5+ enterprise projects led · 100% on-time completion · 30% less downtime · 40% fewer pre-production code vulnerabilities**. Tambahkan label singkat yang membedakan konteks metrik; 100% berlaku pada proyek enterprise yang dipimpin, penurunan downtime berasal dari peningkatan cloud infrastructure, dan penurunan vulnerabilities dari automated security scanning pada CI/CD. Seluruh metrik tersebut telah disetujui Akhdan untuk publikasi anonim. Pengalaman 10+ orang dan pendidikan ITB dapat tampil pada bagian About/credibility agar impact strip tidak terlalu padat.

### Selected work — copy awal

| Studi kasus publik | Copy draft | Fokus yang diperlihatkan |
| --- | --- | --- |
| **Real-Time IoT Monitoring** | Connected field devices to a real-time monitoring platform, pairing an event-driven architecture with encrypted data transmission, privacy engineering, and operational reliability. | End-to-end architecture, MQTT, Redis, InfluxDB, real-time services, deployment, privacy engineering dan security compliance. |
| **Automated Software Delivery** | Established repeatable CI/CD workflows across projects, enabling consistent releases and delivery that exceeded client SLA expectations. | Platform engineering, automated release, deployment, observability, reliability dan developer enablement. |
| **Grassroots Competition Automation** | Automated participant-data synchronization, immediate access to results, and certificate distribution within a community competition's familiar communication workflow. | Human-centered engineering, automation, integrasi data dan efisiensi administrasi. |

Semua nama organisasi dan proyek klien dianonimkan. Metrik BTEKLabs yang telah dikonfirmasi dapat digunakan pada konteks agregat pengalaman profesional. Metrik per studi kasus, kutipan klien, sertifikasi compliance dan logo dapat digunakan setelah konteks, data dan izin publikasi tersedia. Diagram arsitektur pada website memperlihatkan alur sistem tingkat tinggi yang telah disederhanakan untuk publik.

### Expertise — dari kemampuan ke hasil

| Pilar | Pesan untuk pengunjung | Bukti kemampuan |
| --- | --- | --- |
| Platform Engineering & DevOps | Deliver and operate software consistently. | CI/CD, Docker, release management, reverse proxy, infrastructure, health checks dan observability. |
| Application Security | Build security into architecture and software delivery. | Authentication, authorization, identity, privacy engineering, security testing dan secure deployment. |
| Automation & Integration | Connect existing systems and automate repetitive work. | Workflow automation, real-time systems, MQTT, APIs dan integrasi sistem bisnis. |

### Approach — prinsip teknis dan manusia

1. **Understand real workflows.** Memahami kebutuhan bisnis, pengguna, dan proses yang sudah berjalan.
2. **Design secure foundations.** Menjadikan privacy, keamanan, keandalan, serta batas sistem sebagai bagian keputusan arsitektur.
3. **Automate delivery and operations.** Mengotomasi proses software delivery, integrasi dan pekerjaan repetitif agar tim dapat bekerja konsisten.
4. **Improve through use.** Menggunakan feedback, testing dan observability untuk mengidentifikasi kebutuhan perbaikan.

### About — draft copy pendek

> I have worked professionally in software engineering since 2019 and led engineering teams since 2024. As Co-Founder & COO of BTEKLabs and a Master's graduate in Informatics specializing in cybersecurity from Institut Teknologi Bandung, I focus on architecture, platform engineering, secure applications, and automation. My work is guided by a belief that technology should fit the people who use it.

### Research & Journal

`Nodes & Narratives` dapat ditampilkan sebagai nama kanal editorial. Topik tulisan pertama dapat dikembangkan dari proyek dan penelitian yang sudah tersedia, misalnya automated delivery, privacy-aware IoT architecture, automation that fits existing workflows, atau pembuktian pola kolusi pada DPoS. Seluruh judul topik tersebut adalah ide editorial untuk artikel baru, bukan daftar artikel yang sudah selesai.

### Contact

> Have a project, an engineering challenge, or an opportunity to collaborate? Let's talk.

Gunakan LinkedIn https://www.linkedin.com/in/akhdanfirdaus yang telah dikonfirmasi Akhdan sebagai kontak utama dan GitHub sebagai tautan bukti teknis. Email pribadi/profesional yang tercantum dalam resume dapat ditambahkan setelah dikonfirmasi sebagai kontak website. Tanggal pembaruan CV dan informasi publik kontak perlu konsisten pada setiap halaman.

## 5. Struktur detail studi kasus

Setiap proyek menampilkan narasi yang mudah dibaca pengambil keputusan dan cukup kaya untuk pembaca teknis. Urutan kontennya:

| Section | Isi |
| --- | --- |
| Opening | Judul anonim, industri atau konteks, role, outcome utama dan visual. |
| Context & challenge | Persoalan pengguna atau organisasi, kebutuhan sistem, kondisi kerja sebelum solusi. |
| My contribution | Tanggung jawab Akhdan dan area kolaborasi tim. |
| Design & implementation | Alur sistem tingkat tinggi, keputusan arsitektur, integrasi, DevOps dan keamanan yang relevan. |
| Outcomes | Hasil yang dikonfirmasi. Metrik dapat ditambahkan bila tersedia. |
| Lessons & next steps | Trade-off, pembelajaran dan hal yang ingin dikembangkan. |
| Related work | Studi kasus lainnya dan CTA berkolaborasi. |

### Prioritas kesiapan

1. **Real-Time IoT Monitoring** — studi kasus utama, menunjukkan kemampuan dari arsitektur, integrasi perangkat hingga keamanan, compliance, dan operasional.
2. **Automated Software Delivery** — studi kasus praktik lintas proyek yang menunjukkan kualitas delivery dan platform engineering. Jelaskan satu contoh representatif saat metrik tersedia.
3. **Grassroots Competition Automation** — studi kasus personal yang menghidupkan perspektif engineering yang berorientasi pada pengguna dan konteks sosial.

## 6. Arah desain visual

### Cinematic editorial × living systems

Tampilan menggabungkan ketegasan editorial dan visualisasi arsitektur sistem berdimensi. Perkenalan dan outcome menggunakan tipografi yang kuat, ruang kosong, dan komposisi asimetris yang terkontrol. Setiap interaksi mempunyai tugas naratif: menyoroti lapisan, menunjukkan koneksi atau perubahan, dan membawa pengunjung ke konteks proyek. Komposisi hangat dan foto nyata memberi kesan personal, sementara satu objek signature 3D menciptakan pengenalan brand. Warna gelap pada scene teknis membangun kontras dengan halaman case study yang nyaman dibaca.

### Design tokens awal

| Peran | Warna | Penggunaan |
| --- | --- | --- |
| Canvas | `#F6F5F0` — warm paper | Latar utama dan ruang putih. |
| Surface | `#FFFFFF` — clean white | Case panels, konten artikel, form/surface seperlunya. |
| Ink | `#162521` — graphite green | Headline, body utama. |
| Secondary ink | `#4F625B` — muted graphite | Deskripsi sekunder dan metadata. |
| Accent | `#00685B` — deep teal | CTA, link, elemen grafik penting. |
| Soft accent | `#DDEDE6` — pale mint | Latar diagram, highlight lembut. |
| Line | `#D7DDD6` — neutral green gray | Divider dan border. |
| Dark surface | `#142C28` — deep forest | Penutup / contact section atau visual kasus terpilih. |
| Light emission | `#8CE1BC` — fresh mint | Jalur data aktif dan highlight pada scene 3D. |
| Warm highlight | `#CD955C` — amber copper | Node komunitas atau perhatian pada workflow; aksen sekunder terbatas. |

Tema yang direkomendasikan adalah dark forest untuk ruang eksplorasi dan scene yang berdimensi, serta warm paper untuk bukti hasil, case studies, About, dan Journal. Warna earth-neutral dan teal menghubungkan ketelitian engineering dengan pendekatan yang lebih human-centered. Foto asli dan materi proyek mendukung konten editorial.

### Tipografi

- **Instrument Sans** — judul, body dan navigasi. Gunakan weight reguler dan medium untuk konten serta semibold untuk headline.
- **IBM Plex Mono** — metadata technical stack, label diagram, tanggal dan blok kode.
- Skala judul hero desktop 64–76 px, tablet 50–56 px, mobile 38–48 px. Body 16–18 px dengan line-height sekitar 1.6. Teks label 12–14 px.

### Layout

- Max-width konten 1200 px, grid 12 kolom desktop dan 4 kolom mobile. Margin dalam desktop 48–72 px, mobile 20–24 px.
- Hero dua kolom dengan teks dan CTA sebagai fokus utama serta sculpture/living system di sisi visual. Pada mobile letakkan teks dan CTA sebelum visual, gunakan scene 2D atau visual statis berkompresi sebagai fallback jika dibutuhkan.
- Featured work berupa satu case besar dengan detail lebih menonjol dan dua supporting cases, sehingga pengunjung memahami prioritas proyek.
- Navigasi utama terjaga sederhana, divider tipis, radius panel 12–16 px, dan penggunaan bayangan minimal. Batas section ditentukan oleh jarak yang lapang.
- Spasi antarseksi sekitar 96–128 px di desktop dan 56–72 px di mobile. Gunakan sistem dasar kelipatan 8 px.
- Artikel dan case study menggunakan kolom bacaan maksimum sekitar 70 karakter untuk menjaga keterbacaan.

### Sistem visual proyek dan personal

- **Real-Time IoT Monitoring:** visual perangkat → telemetry → service → monitoring, berlapis dengan privacy dan reliability. Pengunjung dapat menyorot jalur untuk melihat peran komponen. Gunakan screenshot yang telah diizinkan bila tersedia.
- **Automated Software Delivery:** visual code → checks → release → operate yang dapat dijalankan sebagai demo dengan data sintetis. Tunjukkan jalur normal serta skenario security check yang menahan release.
- **Grassroots Competition Automation:** visual familiar input → synchronization → results → certificates. Interaksi sederhana antara input dan output memperlihatkan otomasi yang mengikuti cara masyarakat bertukar informasi.
- Foto profil autentik dapat digunakan pada About. Dokumentasi kegiatan, presentasi, dan foto relevan yang dimiliki Akhdan dapat menghidupkan cerita. Visual awal menggunakan diagram generik sampai materi publik tersedia.

### Motion, interaksi, dan aksesibilitas

- Gunakan kinetic typography terbatas pada hero, transisi antar scene, motion pada koneksi arsitektur, micro-interaction dan tombol berlabel jelas, serta animasi alur case study yang berjalan sesuai interaksi pengunjung. Setiap halaman punya navigasi biasa dan scroll native.
- Hormati reduced motion. Semua link dan kontrol dapat dijangkau melalui keyboard, memiliki focus state, dan CTA memiliki label yang jelas.
- Judul, body, link dan label memiliki kontras yang memadai. Gambar informatif menggunakan alt text; diagram diberikan deskripsi teks.
- Gunakan scene gelap untuk kontras 3D dan tema editorial cerah untuk konten panjang. Mode tema penuh dapat diputuskan saat desain visual final.
- Hindari pemuatan asset berat sebelum interaksi utama siap, muat scene tambahan saat diperlukan, dan uji pada perangkat mobile. Berikan alternatif konten HTML dan cara keluar ke Work/About/Contact. Navigasi utama dapat digunakan tanpa mengoperasikan scene. Praktik reduced motion dan semantic HTML didukung oleh [web.dev — Accessibility](https://web.dev/learn/design/accessibility) dan [prefers-reduced-motion](https://web.dev/articles/prefers-reduced-motion).

## 7. Tone of voice

Prinsip bahasa yang direkomendasikan adalah profesional, tenang, langsung, dan berorientasi hasil. Gunakan konteks yang dipahami klien, kemudian sertakan detail teknis yang membuktikan pengalaman. Gunakan `I` pada halaman personal dan jelaskan kontribusi tim secara akurat pada case study.

Pilihan kata yang konsisten: *design*, *deliver*, *secure*, *reliable*, *automate*, *integrate*, *simplify*. Untuk hasil proyek gunakan bahasa konkret berdasarkan fakta yang dapat disampaikan.

## 8. Konten MVP dan pengembangan berikutnya

| Tahap | Ruang lingkup |
| --- | --- |
| MVP | Home dengan signature visual 3D/2.5D ringan, impact BTEKLabs, Work, tiga case studies, About, Journal, Contact, social links dan satu interaksi sistem. Mulai dengan satu scene berkualitas, lalu uji pengalaman mobile dan aksesibilitas. |
| Pengayaan | Engineering Lab dengan 2–3 mini-demo sintetis, CV terbaru, angka dampak proyek spesifik, detail pekerjaan, rekomendasi/testimoni yang telah mendapat izin, foto autentik dan tulisan teknis baru. |
| Evolusi | Versi bahasa tambahan, Research/publication page saat publikasi tersedia, dunia 3D `/explore` atau AI portfolio guide jika relevan dan dipilih, serta tema konsisten sesuai preferensi. |

Website dapat memulai dengan static-first architecture atau framework sesuai kebutuhan implementasi, tetap memprioritaskan pengalaman cepat, responsif, URL detail proyek yang dapat dibagikan, metadata SEO personal, dan kemudahan menambah studi kasus serta tulisan dari waktu ke waktu. Pemilihan stack akan mengikuti keputusan implementasi dan kebutuhan pengelolaan konten.

## 9. Keputusan desain dan informasi yang masih terbuka

Konsep, struktur, palet, tipografi dan copy di dokumen ini adalah rancangan yang direkomendasikan berdasarkan data yang sudah disepakati. Detail yang memerlukan konfirmasi saat transisi ke desain dan implementasi:

- Keputusan bahasa utama website dan nama Nodes & Narratives sebagai kanal tulisan.
- Foto profil profesional, materi visual studi kasus yang aman dipublikasikan, dan informasi kontak profesional.
- Metrik SLA dan outcome pada proyek spesifik, CV publik yang sudah diperbarui, serta standar compliance yang dapat disebutkan. Riwayat karier telah dilengkapi dari resume dan metrik agregat BTEKLabs telah dikonfirmasi.
- Preferensi tema cerah/gelap dan domain tujuan akhir.

Website memiliki landasan konten yang cukup untuk memulai desain. Informasi yang belum tersedia dapat ditambahkan secara bertahap berdasarkan bukti dan keputusan editorial.

## 10. Tren 2026 dan alternatif konsep kreatif

### Tren yang relevan

Materi tren terbaru yang diperiksa pada 25 Desember 2026 mencatat meningkatnya ketertarikan pada pengalaman web dengan kedalaman 3D, gerakan yang menjadi bagian dari storytelling, navigasi eksperimental, dan desain berbasis AI. [Figma — Web design trends for 2026](https://www.figma.com/resource-library/web-design-trends/). Pada portfolio kreatif, gamified navigation, motion, dan identitas visual yang lebih personal juga menjadi arah eksplorasi. [Envato — Portfolio design trends 2026](https://elements.envato.com/learn/portfolio-trends). Di tengah mudahnya menghasilkan desain dengan AI, perbedaan yang lebih bernilai terletak pada perspektif yang khas, pemilihan interaksi, dan kualitas konten. [Envato — Web design trends 2026](https://elements.envato.com/learn/web-design-trends).

| Tren | Cara menerapkan pada personal brand Akhdan |
| --- | --- |
| Real-time 3D / spatial interaction | Model arsitektur konseptual berlapis untuk menjelaskan platform, keamanan, integrasi dan workflow. |
| Motion-led storytelling | Scroll atau klik memindahkan perspektif dari masalah ke desain, deployment dan hasil. |
| Gamified navigation | Peta dengan area eksplorasi yang membuka proyek, riset dan profil; akses langsung tetap tersedia. |
| Interactive proof of expertise | Mini-simulator proses CI/CD, telemetry, atau otomasi komunitas dengan skenario sintetis. |
| AI-assisted / conversational navigation | Panduan opsional yang menjawab pertanyaan berdasarkan konten portofolio publik dan memberikan tautan sumber. Dapat membantu pengunjung menemukan case yang sesuai kebutuhan. |
| Editorial personality | Tipografi personal, warna konsisten, foto autentik, arsip Nodes & Narratives, dan bukti hasil yang terverifikasi pengguna. |

Contoh karya web yang menjadi referensi arah interaksi:

- **Bruno Simon** menggunakan dunia 3D yang dapat dijelajahi dengan mengemudi untuk mengenal sang kreator. Situs ini mendeskripsikan penggunaan Three.js dan memberikan penjelasan teknis. [Bruno Simon — portfolio](https://bruno-simon.com/).
- **Jérôme Reynet — Where Worlds Take Shape** adalah portfolio berbentuk playable world yang mengeksplorasi gameplay dan WebGL storytelling, mendapat CSS Design Awards Website of the Day 3 Maret 2026. [CSS Design Awards](https://www.cssdesignawards.com/sites/where-worlds-take-shape/48947/).
- **The Spark** menerapkan storytelling sinematik berbasis scroll dengan pacing dan motion yang dirancang sejak awal sebagai bagian narasi. [Codrops — The Spark](https://tympanus.net/codrops/2026/01/09/the-spark-engineering-an-immersive-story-first-web-experience/).
- **Digantara** memperkenalkan produk space tech melalui detail hardware yang terungkap saat pengguna bergerak dalam halaman; studi kasus pengembang menjelaskan pertimbangan kinerja dan adaptasi mobile. [Spinach Experience Design — Digantara](https://www.spinachexperience.design/our-spin/engineering-pixel-perfect-animations/).

Referensi tersebut digunakan untuk memahami cara menyampaikan cerita melalui eksplorasi, bukan menyalin tampilan, aset, atau mechanics spesifik mereka. Rancangan berikut dibuat sesuai kompetensi dan nilai personal Akhdan.

### Opsi A — Systems in Motion (rekomendasi)

**Konsep:** cinematic editorial portfolio dengan signature 3D arsitektur sistem yang menjadi metafora penghubung technology, security, automation dan people.

- **First impression:** judul kuat, jabatan resmi, CTA langsung dan satu sculpture arsitektur berdimensi. Objek merespons pemilihan layer.
- **Interaction:** klik `Platform`, `Security`, atau `Workflow` untuk mengubah highlight lapisan dan membuka konteks proyek. Pada scrolling, model bertransformasi dari komponen terpisah menjadi satu sistem yang terhubung.
- **Structure:** halaman biasa untuk portfolio, case study dan profil; satu scene signature dan satu mini-lab membuat portfolio memorable.
- **Visual:** dark forest + warm paper, translucent layered slabs, jalur data mint, aksen amber, typographic editorial. Tone profesional dan reflektif.
- **Nilai untuk klien:** memperlihatkan arsitektur dan sistem yang dapat dijelaskan dengan jelas, serta bukti hasil terkonfirmasi dari resume. **Nilai recruiter:** akses cepat ke CV, karier, stack dan case study.
- **Upaya:** menengah–tinggi, memerlukan satu sistem visual yang berkualitas, model ringan dan fallback mobile. Cocok sebagai produk pertama karena scope dapat dipusatkan pada signature interaction.

### Opsi B — Interactive Engineering Lab

**Konsep:** website terasa seperti mengunjungi studio engineering. Pengunjung memilih persoalan lalu melakukan eksperimen mini untuk melihat keputusan teknis dan hasilnya secara konseptual.

- **First impression:** headline dan navigasi berdampingan dengan demo interaktif yang dapat langsung dimainkan.
- **Interaction:** simulasi `Ship a release` dengan opsi security checks, `Connect IoT devices` dengan telemetry dan monitoring, serta `Automate a workflow` dengan alur input hingga output. Ketiga demo bersifat sintetis, menggunakan data non-klien dan tidak menyatakan angka eksperimen sebagai hasil proyek nyata.
- **Structure:** Home menampilkan satu playable preview; halaman Lab menyimpan eksperimen lengkap dan menautkan case study nyata. Work, About, dan Journal tersedia sebagai halaman terpisah.
- **Visual:** engineering console yang terkurasi, diagram interaktif, grid teknis, tipografi modern, warna graphites dan highlight yang terukur. UI dapat terlihat seperti product demo.
- **Nilai untuk klien:** memperlihatkan logika pemecahan masalah. **Nilai recruiter:** lebih kuat untuk menunjukkan system thinking, validation, security dan engineering judgement.
- **Upaya:** menengah; menuntut penyederhanaan skenario yang tepat, integrasi state/feedback, dan penjelasan yang mudah dimengerti non-engineer.

### Opsi C — The Connected World

**Konsep:** portfolio game-like / spatial explorer berupa sebuah dunia isometrik 3D atau 2.5D yang mewakili ekosistem engineering Akhdan. Peta dapat dikunjungi lewat klik/tap dan pengalaman eksplorasi opsional.

- **First impression:** peta yang memperlihatkan beberapa area unik: Field Monitoring, Delivery Hub, Security Lab, Community Automation, Profile/Journal.
- **Interaction:** pengunjung memilih area atau bergerak di dalam lingkungan, membuka ringkasan terhubung dari detail proyek dan fokus keahlian. Setiap zona punya activity sederhana, misalnya membuat sistem terhubung atau memicu workflow dengan data demo.
- **Structure:** `/explore` sebagai pengalaman flagship, dengan tautan langsung ke Work, About, Journal dan Contact di shell navigasi. Pengunjung dapat memilih cara menjelajah tanpa melalui tutorial wajib.
- **Visual:** isometric scene original dengan node bercahaya, material semi-tangible, topografi sistem, palet teal dan aksen hangat; gerakan orientasi kamera yang terkendali.
- **Nilai untuk klien:** memorable dan membuka percakapan tentang sistem terintegrasi. **Nilai recruiter:** menunjukkan eksperimen kreatif serta keluasan domain, sambil menyimpan informasi karier di jalur langsung.
- **Upaya:** tinggi; pemodelan, responsivitas, loading, navigation dan alternatif akses perlu perhatian khusus. Sangat cocok sebagai flagship experience setelah portfolio dan konten utama tersedia.

### Opsi D — AI Portfolio Guide (lapisan opsional)

**Konsep:** conversational navigator yang membantu pengunjung meminta ringkasan pengalaman atau mencari case study yang sesuai dengan persoalan mereka.

- Contoh pertanyaan: `How can Akhdan help modernize our software delivery?`, `Show security-related projects`, atau `What's his leadership experience?`.
- Jawaban dibuat dari konten publik yang telah disetujui, dengan tautan ke halaman sumber. Jika tidak memiliki bukti, panduan menyatakan informasi belum tersedia.
- Implementasi dapat dimulai sebagai guided chooser dan FAQ lokal. AI generatif merupakan tahapan lanjutan dengan retrieval dari konten publik, rate limiting, transparansi penggunaan data, dan jalur kontak yang langsung.
- Upaya menengah untuk versi guided chooser; lebih tinggi untuk versi AI generatif yang memerlukan backend, biaya, evaluasi jawaban dan operasional. Fitur ini dapat mendukung semua konsep.

### Evaluasi pilihan

| Konsep | Kesesuaian audiens klien | Daya pembeda | Kesesuaian skill nyata | Kompleksitas & maintenance |
| --- | --- | --- | --- | --- |
| A — Systems in Motion | Sangat baik; positioning dan proof mudah ditemukan. | Tinggi jika signature visual konsisten. | Sangat baik: arsitektur dan integrasi divisualisasikan. | Menengah–tinggi. |
| B — Engineering Lab | Baik apabila demo berorientasi masalah bisnis. | Tinggi karena pengunjung dapat mencoba. | Sangat baik: menunjukkan system design dan security decisions. | Menengah. |
| C — The Connected World | Baik dengan akses langsung ke konten; explorer merupakan jalur pilihan. | Sangat tinggi secara visual. | Baik jika dunia merepresentasikan domain proyek. | Tinggi, terutama aset, performa, navigasi dan mobile. |
| D — AI Portfolio Guide | Baik sebagai cara menemukan informasi. | Menengah; kualitas jawaban menentukan nilai. | Selaras dengan praktik AI-assisted engineering dan automation. | Menengah–tinggi sesuai implementasi. |

Penilaian ini bersifat kualitatif berdasarkan tujuan website, bukti resume, cakupan interaksi, dan kebutuhan maintenance, bukan benchmarking kinerja terukur.

**Rekomendasi:** gunakan **A (Systems in Motion) sebagai konsep website utama**, dengan signature 3D dan satu mini-experiment dari B (Engineering Lab) sebagai komponen. Pertimbangkan C sebagai perluasan flagship `/explore`, dan D versi FAQ/guided chooser ketika konten publik semakin lengkap. Pendekatan itu memungkinkan website menyajikan persona technical founder secara kreatif, memberi bukti engineering yang bisa dieksplorasi, dan menjaga kecepatan akses ke informasi profesional.

### Usulan pengalaman interaktif MVP

1. Hero langsung menampilkan headline dan CTA. Model 3D dimuat sesuai kesiapan perangkat, dalam bentuk awal yang statis jika perlu.
2. Pengunjung memilih satu dari tiga layer dalam scene (Platform / Security / Workflow) dan model menyorot komponen terkait. Deskripsi singkat dan project link berubah mengikuti layer.
3. Impact strip menampilkan empat capaian yang dipastikan pemilik profil serta label konteks BTEKLabs. Angka riil dipisahkan dengan jelas dari angka simulasi.
4. Tiga kartu project membuka detail pekerjaan: IoT monitoring, automated software delivery, dan grassroots automation. Satu case pertama menjadi visual paling menonjol.
5. Mini-lab `Ship a release` memperlihatkan source → tests → security gate → release dengan skenario sintetis. Pengunjung dapat mencoba perubahan yang lulus atau gagal security checks dan melihat cara pipeline merespons.
6. Konten About, Journal, Contact, dan case study berfungsi independen pada URL yang biasa serta dapat diakses dalam layout mobile. Scene yang lebih kompleks dan AI guide dapat dikembangkan setelah konsep MVP disetujui.

### Catatan kelayakan dan pilihan kreatif teknis

Portfolio dapat tetap static-first untuk isi publik dengan komponen interaksi yang dimuat secara selektif. Elemen 2.5D dapat dimulai memakai CSS, sementara kebutuhan model dan kamera 3D real-time dapat dievaluasi menggunakan WebGL/Three.js atau scene authoring tools yang sesuai. GSAP/CSS motion dapat dipertimbangkan untuk scroll storytelling. Interaksi lab sendiri dapat dibangun dengan JavaScript atau framework frontend yang dipilih. Semua pilihan stack di bagian ini merupakan kandidat untuk tahap implementasi.

Desain 3D atau game di website yang sedang dievaluasi belum mengubah fakta bahwa target utama adalah calon klien/mitra. Setiap route kreatif memiliki alternatif navigasi yang jelas, kontrol motion yang relevan, dan experience mobile yang ringan. Rekomendasi ini menempatkan kualitas engineering, keamanan, akurasi isi, dan pengalaman pengguna sebagai bagian dari brand experience.

## 11. Experience blueprint — Systems in Motion × Interactive Engineering Lab

### North star experience

**From complex systems to simple outcomes.**

Pengunjung memasuki website yang memperlihatkan empat prinsip melalui pengalaman yang nyata: pemahaman terhadap manusia dan workflow, system architecture, secure engineering, dan automated delivery. Elemen visual berulang berupa sebuah arsitektur yang tersusun dari lapisan menggambarkan bahwa sistem dibangun dari komponen yang saling berinteraksi. Website menggunakan model tersebut sebagai portal masuk ke karya, bukan sebagai simulasi sistem proyek tertentu.

Setelah melihat narasi dan hasil yang terkonfirmasi, pengunjung dapat mencoba satu atau beberapa eksperimen mini dan melihat pilihan engineering menghasilkan perubahan yang konkret. Pengunjung pada akhirnya dapat mempelajari studi kasus, memahami latar belakang Akhdan, dan membuka percakapan bisnis atau kesempatan kerja.

### 11.1 Perjalanan pengunjung dari awal sampai akhir

| Tahap | Tampilan yang dialami | Interaksi | Informasi dan keputusan pengunjung |
| --- | --- | --- | --- |
| Landing / Hero | Dark forest, headline editorial besar, model arsitektur isometrik yang transparan dan memiliki volume. Nama, title Co-Founder & COO, serta CTA jelas terlihat. | Hover/tap layer; `Explore the system`; `Discuss a project`; link navigasi langsung. | Mengenali Akhdan dan fokusnya dengan cepat. Menentukan apakah ingin memahami sistem, melihat karya, atau langsung menghubungi. |
| System assembly | Lapisan Platform, Security, Workflow/Integration menyoroti jalur data dan hasil. | Pilih layer atau tombol Assemble/Expand. Model berubah dengan transisi pendek; ringkasan serta link kasus berubah sesuai layer. | Memahami bagaimana kemampuan saling berhubungan dan relevansi terhadap masalah nyata. |
| Evidence of impact | Transisi visual dari dark scene ke warm paper, angka besar dengan konteks BTEKLabs. | Scroll natural, konten tetap dapat dibaca saat motion diminimalkan. | Memahami 5+ proyek enterprise, 100% tepat waktu, 30% penurunan downtime, 40% pengurangan code vulnerabilities sebelum produksi. |
| Selected work | Editorial case study viewer dengan diagram arsitektur sederhana dan judul anonim. | Pilih IoT Monitoring, Automated Delivery, atau Community Automation. Panel berubah menunjukkan challenge, contribution, outcome dan CTA. | Memahami aplikasi nyata serta peran Akhdan; membuka case study mendalam atau eksperimen yang relevan. |
| Interactive Engineering Lab | Ruang teknis dark dengan kontrol sederhana, diagram alur yang bergerak, dan panel hasil. | Pilih skenario `Ship a release`, `Connect devices`, atau `Automate a competition`, ubah satu kondisi dan tekan Run. | Mencoba proses pengambilan keputusan engineering secara langsung dan melihat alasan sebuah alur dapat maju atau ditahan. |
| Engineering approach | Visual alur dari Understand → Design → Deliver → Improve. | Pilih untuk melihat detail singkat bila diperlukan. | Memahami filosofi Akhdan, termasuk privacy dan security sejak desain serta workflow yang sesuai kebiasaan pengguna. |
| Personal profile & Research | Kolom editorial cerah dan timeline berorientasi karier, area foto asli bila tersedia. | `View full profile` / CV pada website final, lihat riset DPoS dan Nodes & Narratives. | Mengapresiasi legitimasi profesional: software engineer sejak 2019, co-founder/COO 2022, leadership sejak 2024, ITB 2026. |
| Contact | Section penutup dark forest, headline ajakan kolaborasi dan CTA jelas. | LinkedIn, kontak profesional, atau GitHub. | Memulai percakapan, merekomendasikan profil, atau melanjutkan ke halaman terkait. |

Pengunjung dapat melompat ke Work, Lab, About, Journal atau Contact dari navigasi. Informasi inti tersedia pada halaman yang dilalui lewat URL biasa. Pengalaman sistem dan demo dapat diakses berdasarkan minat, sehingga pembaca yang hanya ingin melihat pekerjaan dapat mengikuti rute Home → Work → Case Study → Contact.

### 11.2 Signature visual — The living architecture

Model 3D yang dipertimbangkan adalah bentuk sistem berlapis dengan tiga zona yang mudah dipahami tanpa membaca istilah teknis terlalu banyak. Gunakan visual konseptual original, bukan representasi diagram infrastruktur klien.

| Layer | Interaksi | Perubahan visual | Konten yang muncul |
| --- | --- | --- | --- |
| Platform | Klik `Platform` | Lapisan dasar yang memuat service/grid aktif, jalur release menyala. | Platform Engineering & DevOps, kemampuan delivery, case automated delivery. |
| Security | Klik `Security` | Lapisan tengah atau boundary muncul di sekitar arsitektur; titik-titik identity dan checks memperoleh highlight. | Application Security, privacy engineering, secure architecture, case IoT dan security. |
| Workflow | Klik `Workflow` | Node people/devices/applications terhubung, data bergerak ke output. | Automation & Integration, real-time process dan case community automation. |
| Complete system | Aksi `Assemble system` | Lapisan mendekat menjadi satu susunan, lalu menampilkan koneksinya. | Pesan nilai “Build secure foundations, deliver reliably, simplify real workflows.” |

**Visual material**: dark forest graphite, permukaan semi-transparan mint/teal, grid halus, bayangan elevasi yang terkendali, titik data bercahaya, dan aksen copper pada output yang berhubungan dengan manusia. Logo/wordmark berbentuk tipografi sederhana agar nama menjadi identitas yang dominan. Visual ini dapat dikembangkan menjadi ikon kecil dalam kartu case, header journal, dan loading state yang singkat.

#### Motion direction

- Saat landing, konten hero tampil dengan segera; scene muncul dengan transisi opacity/transform yang pendek dan hanya jika preferensi motion mengizinkan.
- Model merespons pilihan layer dalam sekitar 300–600 ms, dengan perubahan elevasi dan highlight yang jelas serta pergerakan kamera terbatas.
- Aksi Assemble/Expand memberikan satu perubahan state yang eksplisit. Jalur data dapat bergerak singkat setelah interaksi, kemudian berhenti pada keadaan yang stabil.
- Scroll menuju impact secara natural. Pada versi produksi, motion yang terkait scroll dapat merefleksikan fase assembly secara progresif tanpa mengambil alih scroll native.
- Semua fungsi dapat diakses lewat tombol, keyboard, layar sentuh dan alternatif teks. Pada reduced motion, state berubah langsung atau melalui crossfade minimal. Motion tidak diperlukan untuk membaca informasi.

### 11.3 Studi kasus sebagai scene interaktif

Case viewer memberikan ringkasan yang konsisten untuk setiap proyek, dengan urutan `Challenge → Role → Approach → Outcome`. Pada full case study, bagian teknis dapat diperluas melalui penjelasan layer, diagram, serta data yang diperbolehkan untuk publikasi.

| Featured work | Visual | Cerita utama |
| --- | --- | --- |
| Real-Time IoT Monitoring | Devices → MQTT → data processing/storage → monitoring, dengan boundary privacy/security | Integrasi IoT end-to-end, data real-time, privacy engineering dan compliance. Teknologi yang disebut resume termasuk MQTT, Redis, InfluxDB. |
| Automated Software Delivery | Code → validation → security checks → release → operate | Standardisasi dan otomasi software delivery, aplikasi lintas proyek, dan observability. Metrik agregat BTEKLabs ditautkan sebagai bukti pengalaman dan tidak disamakan dengan hasil sebuah proyek tunggal. |
| Grassroots Competition Automation | Existing communication channels → participant data → sync & validation → results/certificates | Otomasi yang mengikuti konteks sosial, sinkronisasi data peserta real-time, hasil dan sertifikat langsung tanpa menunggu rekap manual. |

Satu klik dari hero atau case study dapat mengarahkan pengunjung ke eksperimen Lab terkait dengan pilihan skenario yang telah disiapkan, misalnya Platform → Automated Software Delivery → Ship a release. Pilihan pengguna tetap bisa diubah di Lab. Di sisi lain, setelah menggunakan Lab pengunjung dapat kembali melihat case study nyata. Nama klien dan identitas organisasi proyek tetap dianonimkan.

### 11.4 Engineering Lab — mini experiences

Lab adalah pengalaman simulasi yang menunjukkan reasoning engineering melalui sebab-akibat. Setiap eksperimen mulai dengan keadaan siap, menampilkan satu kondisi pilihan dan satu tombol Run. Nilai dan state pada Lab merupakan data sintetis yang diberi label jelas; capaian resume tampil pada bagian Impact sebagai fakta terpisah.

#### Demo A — Ship a release

- Kondisi awal: pipeline `Source → Tests → Security → Release → Observe` tersedia.
- Pengunjung memilih `All checks pass` atau `Security issue found`.
- Tombol Run mengaktifkan tahap satu per satu. Pada contoh aman, tests dan security checks lolos lalu release dilakukan. Pada skenario vulnerability, security gate menahan release dan tahap setelahnya tetap menunggu.
- Output menjelaskan hasil (Release approved / Release blocked), alasan singkat, dan hubungan dengan automated software delivery. Pengunjung dapat mengubah kondisi serta menjalankan eksperimen lagi.

#### Demo B — Connect devices

- Kondisi awal: sensor sintetis mengirim sample telemetry melalui `Device → MQTT → Validation → Store → Monitor`.
- Pengunjung memilih `Valid payload` atau `Invalid payload`.
- Pada payload valid, jalur data berjalan menuju penyimpanan dan monitoring. Payload tidak valid ditandai untuk peninjauan pada validasi, sebelum mencapai penyimpanan yang digunakan untuk dashboard.
- Output menjelaskan kualitas data, privacy/security boundary, dan relevansi terhadap case real-time monitoring. Angka data produksi tidak dimasukkan ke simulasi.

#### Demo C — Automate a competition

- Kondisi awal: data peserta sintetis berasal dari proses intake yang familiar: `Submission → Sync → Review → Results → Certificate`.
- Pengunjung memilih `Records ready` atau `Missing participant data`.
- Data lengkap dapat diproses hingga hasil dan sertifikat tersedia. Data tidak lengkap berhenti untuk review. Alur menjaga jalur komunikasi yang familiar dan mengotomasi pekerjaan administratif di baliknya.
- Output menghubungkan keputusan ini dengan studi kasus personal Akhdan tentang otomasi yang berorientasi kebiasaan pengguna.

#### UI, states dan feedback Lab

| State | Perilaku visual | Feedback |
| --- | --- | --- |
| Ready | Pipeline netral, pilihan kondisi bisa diubah, CTA Run tersedia. | Instruksi singkat dan label `Illustrative / synthetic demo`. |
| Running | Tahap aktif mendapat penekanan, status berurutan. Run sedang tidak aktif. | Satu ringkasan yang berkembang menjadi hasil akhir. |
| Success | Tahap selesai ditandai check dan teks keluaran positif. | Alur berhasil diproses; link ke case nyata. |
| Blocked/review | Tahap gate/review memperoleh indikator amber/red dan tahap berikutnya menunggu. | Mengapa sistem menahan proses serta langkah berikutnya. |
| Rerun | Pemilihan kondisi menghasilkan kembali keadaan siap, pipeline dapat dijalankan ulang. | Hasil sebelumnya dibersihkan agar pembaca memahami skenario yang baru. |

Tidak diperlukan skor game, leaderboard, atau simulasi yang panjang. Progress dan feedback menunjukkan keputusan engineering dengan cara singkat. Keahlian yang diperlihatkan berasal dari pemahaman proses, termasuk reliability, data validation, security, dan user workflows.

### 11.5 Visual system refined

| Area experience | Arah visual |
| --- | --- |
| Hero / model | Dark forest `#142C28`, highlight mint `#8CE1BC`, sculpture 3D/2.5D berlapis seperti sistem hidup, headline `Instrument Sans` besar warna warm paper. |
| Trust & Work | Warm paper `#F6F5F0`, graphites, angka berhierarki kuat, diagram konseptual seperti sketsa editorial yang rapi. |
| Lab | Dark forest / charcoal, panel berwarna hijau redup, konektor data dan status `IBM Plex Mono`, accent mint (success), copper (review) dan coral (blocked), dengan warna ditegaskan oleh teks/icon. |
| About / Journal | Ruang baca cerah, foto autentik, garis timeline tipis, heading editorial serta teks teknis yang konsisten. |
| Contact | Dark forest dengan satu kalimat utama serta CTA yang dominan. |

Tema berganti berdasarkan tujuan section. Gunakan komponen yang mudah dikenali: wordmark, buttons dengan radius terkendali, typography, pill navigasi kecil, garis divider 1 px, model node dan connection lines. Ambient gradients digunakan pada scene untuk memberi kedalaman dan terkendali pada permukaan antarmuka teks.

### 11.6 Arsitektur konten dan responsive behavior

- **Desktop:** hero dua kolom, title dan CTA di kiri, model di kanan. Panel model menyatu dengan tulisan, dengan pilihan tiga layer pada sisi/di bawahnya. Case viewer menampilkan daftar proyek dan visual terpilih dalam grid dua kolom. Lab punya diagram utama dan output di sampingnya.
- **Mobile:** alur hero, CTA, model dan kontrol layer ditumpuk. Case viewer menggunakan pilihan proyek yang mudah ditap dan satu visual. Pipeline Lab disusun ulang dengan step yang tetap terbaca. Semua info role, outcome, dan CTA tersedia sebagai teks. Scene beban tinggi bisa dimuat setelah konten utama atau setelah klik.
- **Progressive enhancement:** HTML semantik dan konten case study menjadi sumber, sedangkan WebGL/CSS 3D dan JavaScript menambahkan pengalaman eksplorasi. Browser/device yang membatasi motion atau rendering grafis dapat melihat visual statis dan memilih layer atau membaca detail yang ekuivalen.
- **Public content:** metrics terverifikasi tetap dalam lingkup BTEKLabs. Nama proyek dan klien anonim. Model 3D, warna layer, demo serta data sample adalah konsep/deskripsi ilustratif yang disusun untuk website. 
- **AI integration:** penggunaan AI menjadi bagian dari cara kerja dan dapat dibahas secara akurat dalam About atau case study. Sebagai fitur website, portfolio guide tetap bersifat opsional, berbatas pada konten publik dan dapat ditempatkan setelah experience utama matang.

### 11.7 Kriteria acceptance sebelum tahap pengembangan penuh

- Pengunjung dapat memahami identitas, jabatan resmi, fokus utama, dan CTA tanpa perlu bermain.
- Interaksi model architecture memberikan umpan balik yang jelas dan membuka case yang sesuai.
- Impact menampilkan hanya metrik terkonfirmasi dengan label yang akurat dan tanpa mengutip hasil agregat sebagai angka per proyek.
- Setiap featured project memiliki konteks tantangan, kontribusi, pendekatan, hasil, dan hubungan dengan Lab.
- Tiga demo dapat dijalankan dan dicoba ulang menggunakan data sintetis, dengan status berhasil / ditahan yang masuk akal serta jalur kembali ke studi kasus.
- Navigasi Work, Lab, About, Journal dan Contact tetap mudah dituju. Pengguna mobile dan reduced-motion memperoleh akses yang sama ke informasi.
- Desain halaman publik, studi kasus, media autentik, dan copy disepakati Akhdan sebelum implementasi produksi.

## 12. Rekomendasi tech stack

Dokumen [Website Tech Stack and Architecture.md](Website%20Tech%20Stack%20and%20Architecture.md) telah direvisi mengikuti preferensi Akhdan untuk mengeksplorasi Svelte. Rekomendasi utama adalah static-first SvelteKit 3, Svelte 5 dan TypeScript 6, dengan Three.js + Threlte 8 untuk scene 3D, CSS/Svelte transitions dan GSAP untuk motion, Markdown/mdsvex dengan validated content registry, serta deployment static melalui `@sveltejs/adapter-static` dan GitHub Actions + GitHub Pages. Engineering Lab dirancang sebagai simulator TypeScript/Svelte dengan state transitions lokal. Astro + Svelte islands merupakan alternatif yang valid jika kebutuhan content-first menjadi lebih dominan. Kompatibilitas versi patch serta performa sebenarnya perlu diverifikasi melalui proof of concept sebelum launch.
