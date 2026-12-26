# Project Decision Log & Conversation Record

**Proyek:** Personal Branding & Portfolio Website — Akhdan Musyaffa Firdaus  
**Periode pembahasan:** Sesi hingga 25 Desember 2026  
**Titik masuk dokumentasi:** [README.md](README.md)

Dokumen ini merangkum seluruh pembahasan substantif dalam urutan percakapan, jawaban wawancara, hasil pemeriksaan sumber, perubahan arah, dan keputusan. Detail sumber, desain, dan rekomendasi teknis disimpan pada dokumen proyek yang ditautkan. Status keputusan membedakan data yang telah dikonfirmasi pengguna, pilihan kreatif yang disukai, rekomendasi desain/teknis, dan hal yang masih perlu ditetapkan.

## 1. Kronologi pembahasan

### Tahap 1 — Mengekstrak modal personal branding dari website lama

**Permintaan Akhdan**

Akhdan ingin membuat website portofolio sekaligus personal branding baru. Ia menyebut website lama pada repositori [akhdanfirdaus.github.io](https://github.com/akhdanfirdaus/akhdanfirdaus.github.io) sudah terasa obsolete karena perkembangan tren teknologi dan skill. Ia meminta data yang dapat digunakan sebagai modal awal dari repositori tersebut.

**Hasil penelusuran**

- Repositori merupakan fork Astro Cactus. Commit terbaru yang ditemukan pada saat audit adalah 2 April 2025.
- Halaman About lama mencantumkan pengalaman software engineering, full-stack dan mobile development, peran co-founder BTEKLabs, studi Cybersecurity ITB, ketertarikan DevSecOps/blockchain dan IoT, kepemimpinan organisasi, serta Gold Medal IICYMS dan Special Award MYSO.
- Brand lama bernama Nodes & Narratives, dengan website personal bertema blog, refleksi, dan ulasan film.
- Riwayat commit membedakan konten Akhdan dari template. Terdapat sembilan tulisan personal, empat dengan status publikasi pada source dan lima draft. Konten bawaan template dan metadata deskripsi starter theme juga ditemukan.
- Profile lama memiliki data historis yang perlu diperbarui dan detail proyek profesional belum lengkap.

**Keputusan dan output**

Membuat inventaris awal yang mempertahankan referensi sumber dan menandai informasi historis. Hipotesis positioning pertama menggabungkan software engineering, leadership, cybersecurity, dan decentralized systems.

Dokumen: [Personal Branding - GitHub Inventory.md](Personal%20Branding%20-%20GitHub%20Inventory.md), bagian 1–10.

### Tahap 2 — Memperbarui skillset melalui kontribusi GitHub dan wawancara

**Permintaan Akhdan**

Akhdan meminta bantuan melengkapi data personal branding, mengajukan pertanyaan untuk menentukan positioning yang relevan sekarang, serta menilai skillset dari kontribusi GitHub pribadi maupun organisasi.

**Hasil audit GitHub**

- Akun yang dapat diakses adalah `AkhdanFirdaus` dan organisasi Bandung Semesta Teknologi. Daftar akun pribadi mengembalikan 91 repositori dan daftar organisasi mencakup sedikitnya 100 repo yang dapat diakses. Angka tersebut adalah cakupan inventaris, bukan jumlah proyek yang dikembangkan seorang diri.
- Audit menggunakan sampel commit dan pull request atas nama Akhdan, perubahan file, serta repository content yang relevan. Sampel kontribusi organisasi meliputi 2023–2026, dengan kontribusi terbaru yang ditemukan pada 23 Desember 2026.
- Temuan memperkuat pengalaman full-stack, enterprise integration, backend/system design, Go, PHP/Laravel, JavaScript/TypeScript/React, mobile development, CI/CD, Docker, platform engineering, observability, application security, identity/SSO, testing, real-time telemetry dan developer enablement.
- Riset dan eksplorasi mencakup DPoS, privacy engineering, security testing, mutation testing, NATS/Saga, ML/NLP, GIS, dan materi pembelajaran terkait GraphQL serta microservices. Tingkat pengalaman produksi dan eksplorasi dibedakan.
- Audit menemukan kontribusi yang terlihat pada platform usaha, sistem manufaktur/warehouse, POS, booking, recruitment/education, IoT, dan infrastruktur. Detail nama organisasi/klien dipertahankan sebagai referensi internal sesuai preferensi publikasi yang dikonfirmasi kemudian.

**Pertanyaan yang diajukan dan jawaban Akhdan (wawancara pertama)**

| Pertanyaan | Jawaban yang diberikan |
| --- | --- |
| Tujuan utama website dalam 1–2 tahun ke depan | Menggabungkan beberapa tujuan. |
| Jabatan dan tanggung jawab profesional saat ini | Masih aktif dengan peran yang sama di BTEKLabs. Karena perkembangan AI, Akhdan lebih fokus memperdalam arsitektur dan mengimplementasikan pembelajaran dari studi magister cybersecurity. Software engineering tetap dilakukan, dengan banyak eksekusi implementasi didelegasikan ke AI. |
| Fokus yang ingin ditonjolkan ke depan | DevOps, platform engineering dan application security. |
| Status Magister Informatika di ITB dan topik riset | Selesai Oktober 2026. Riset tesis mengenai pembuktian pola kolusi dalam mekanisme konsensus DPoS, dengan rencana memperdalam penelitian untuk publikasi. |
| Pencapaian atau proyek yang dibanggakan | Proyek GHM yang mengintegrasikan IoT dengan monitoring real-time; hampir setiap proyek terbaru telah menggunakan workflow CI/CD; solusi automation untuk mempermudah workflow, dalam bentuk aplikasi maupun workflow lain. |
| Cakupan detail client/proyek pada website publik | Gunakan deskripsi industri dan hasil secara anonim. |

**Keputusan dan output**

- Fokus profesional disempitkan ke tiga bidang menurut pilihan Akhdan: Platform Engineering, DevOps, Application Security. Architecture, automation dan engineering leadership memperkuat ketiganya.
- Peran Co-Founder & Software Engineer menjadi basis sementara headline, karena jabatan COO baru diketahui secara formal setelah resume ditelaah.
- Ditetapkan tiga kandidat showcase utama: Real-Time IoT Monitoring, Automated Software Delivery, Workflow Automation Solutions.
- Nama klien dan proyek organisasi diperlakukan sebagai referensi internal.

Dokumen: [Personal Branding - GitHub Inventory.md](Personal%20Branding%20-%20GitHub%20Inventory.md), bagian 11–15.

### Tahap 3 — Wawancara lanjutan dan pendalaman filosofi engineering

Setelah fokus utama terlihat, Akhdan menjawab empat pertanyaan spesifik tentang audiens, proyek, otomasi dan pengalaman kerja.

| Pertanyaan | Jawaban yang diberikan |
| --- | --- |
| Siapa audiens yang paling ingin diyakinkan pada homepage? | Calon klien dan mitra bisnis, dengan tetap menarik bagi recruiter. |
| Apa tanggung jawab pada real-time IoT monitoring? | Seluruh aspek, termasuk arsitektur, backend, deployment, security, integrasi perangkat, privacy engineering dan pemenuhan compliance untuk keamanan arsitektur sistem dan data. |
| Contoh automation yang paling representatif | Di luar pekerjaan, Akhdan membangun otomasi perlombaan di level akar rumput. Masyarakat terbiasa bertukar data peserta melalui WhatsApp atau media sosial. Sistem menyinkronkan data secara real-time, memberi akses nilai pada hari perlombaan, dan membagikan sertifikat langsung tanpa rekapitulasi manual. Akhdan menekankan bahwa solusi bisa mengikuti kebiasaan masyarakat. Contoh lain adalah delivery aplikasi menggunakan CI/CD yang melampaui ekspektasi SLA klien. |
| Awal karier dan kepemimpinan | Jawaban waktu itu: secara profesional sejak 2020; kepemimpinan sejak 2024 sampai sekarang, tim terakhir 10+ orang. Tahun awal karier kemudian dikoreksi menjadi 2019 setelah crosscheck resume. |

**Keputusan dan output**

Personal brand memiliki dua pusat narasi: kemampuan end-to-end membangun sistem yang secure dan reliable, serta otomasi yang memahami kebutuhan dan kebiasaan manusia. Target utama adalah calon klien/mitra bisnis, sedangkan halaman detail pengalaman dan CV tetap mengakomodasi recruiter.

Headline yang direkomendasikan berubah dari *Building secure, reliable, and automated systems* menjadi **Building secure, reliable systems that simplify work.** Rumusan ini menyampaikan dampak bagi pengguna sekaligus bidang teknis yang telah dipilih.

Showcase automation dibuat lebih konkret dengan **Grassroots Competition Workflow Automation** sebagai studi kasus personal. Informasi kuantitatif proyek spesifik belum tersedia dalam tahap ini.

Dokumen: [Personal Branding - GitHub Inventory.md](Personal%20Branding%20-%20GitHub%20Inventory.md), profil terkini dan bagian showcase/wawancara.

### Tahap 4 — Konsep, struktur konten dan arah desain awal

**Permintaan Akhdan**

Akhdan meminta menentukan konsep, struktur konten, dan arah desain website berdasarkan positioning dan data yang telah dikumpulkan.

**Usulan awal**

- Konsep *Engineering with Purpose* sebagai portofolio engineering yang berorientasi pada kepercayaan calon klien.
- Nama Akhdan Firdaus menjadi identitas utama. Nodes & Narratives direkomendasikan sebagai identitas kanal tulisan dan refleksi.
- Sitemap: Home, Work, Case Study, About, Journal, Article, Contact.
- Homepage: Hero, experience highlights, selected work, expertise, approach, About, research/writing, Contact.
- Pendekatan visual editorial systems aesthetic, warm off-white, graphite green, deep teal, Instrument Sans dan IBM Plex Mono, whitespace, diagram konseptual.
- Tiga studi kasus utama serta copy homepage dirancang berdasarkan data yang dikonfirmasi saat itu.

**Output dan status**

Dokumen [Website Concept and Design Direction.md](Website%20Concept%20and%20Design%20Direction.md) dibuat. Preview homepage awal dalam percakapan menggunakan visual ilustratif yang dapat dibaca. Arah tema cerah dan struktur tersebut merupakan usulan awal; Akhdan ingin crosscheck resume sebelum menyepakati konsep.

### Tahap 5 — Crosscheck resume November 2026

**Permintaan Akhdan**

Sebelum menyepakati konsep, Akhdan menambahkan [Akhdan Musyaffa Firdaus-resume.pdf](Akhdan%20Musyaffa%20Firdaus-resume.pdf) serta meminta mencocokkan isi PDF dengan data personal branding sebelumnya.

Resume tiga halaman diperiksa. Dokumen tersebut memperjelas riwayat pekerjaan (mobile developer, full-stack developer, BTEKLabs dan internship), jabatan resmi COO, periode pendidikan, IPK, pengalaman proyek, organisasi, penghargaan, dan metrik engineering. Audit mencatat perbedaan tahun awal karier, periode akhir studi dan waktu kelulusan, title resmi, LinkedIn, serta status publikasi angka dampak.

**Pertanyaan dan jawaban crosscheck (wawancara ketiga)**

| Pertanyaan | Jawaban final Akhdan |
| --- | --- |
| Resume pekerjaan full-time Mobile Developer sejak Agustus 2019, sebelumnya disebut 2020. Tahun yang digunakan? | **2019 — pengalaman full-time pertama.** |
| Apakah September 2026 akhir studi dan Oktober kelulusan/wisuda ITB? | **Ya, periode studi berakhir September dan kelulusan/wisuda Oktober.** |
| Apakah Co-Founder & COO di BTEKLabs masih menjadi jabatan resmi? | **Ya, Co-Founder & COO masih jabatan resmi saya.** |
| Apakah 5+ enterprise projects, 100% on-time, 30% downtime reduction, dan 40% vulnerability reduction masih akurat dan boleh dipublikasikan anonim? | **Ya, semuanya dapat digunakan.** |
| LinkedIn baru `/in/akhdanfirdaus` yang akan dipakai? | **Ya, gunakan /in/akhdanfirdaus.** |

**Perubahan data dan hasil rekonsiliasi**

- Pengalaman profesional dimulai Agustus 2019; periode BTEKLabs sejak September 2022; engineering leadership sejak 2024; jangan menyamakan tanggal tersebut karena ketiganya merupakan tonggak yang berbeda.
- Magister Informatika Cybersecurity ITB Agustus 2024–September 2026, lulus/wisuda Oktober 2026, IPK 3,49/4,00. Sarjana Teknik Informatika UIN Sunan Gunung Djati Bandung Agustus 2019–Agustus 2023, IPK 3,79/4,00; SMKN 1 Katapang RPL Juli 2016–Juli 2019.
- Nama resmi jabatan Co-Founder & COO mendukung identitas founder serta kredibilitas teknis/bisnis; positioning publik tetap perlu disepakati.
- Four BTEKLabs metrics di atas masuk sebagai bukti agregat terkonfirmasi, bukan angka untuk satu studi kasus yang berbeda. Angka lain dalam resume (latency, 70% pengolahan/verifikasi data, 20+ API dan response rate) perlu konteks pengukuran bila ditambahkan pada website.
- Resume memperjelas stack IoT monitoring MQTT/Redis/InfluxDB, security/privacy, integrasi ERP, enterprise systems, real-time dashboard, dan automation. FASI menguatkan detail studi kasus kompetisi masyarakat.
- Resume masih memiliki frasa historis yang menyatakan sedang menempuh Magister, padahal sudah lulus; CV publik perlu versi yang diperbarui.

**Output**

[Resume Crosscheck.md](Resume%20Crosscheck.md) dibuat. [Personal Branding - GitHub Inventory.md](Personal%20Branding%20-%20GitHub%20Inventory.md) dan dokumen konsep memperoleh koreksi fakta. Desain tetap berstatus draft.

### Tahap 6 — Evaluasi ulang tren website interaktif dan kreatif

**Permintaan Akhdan**

Berdasarkan resume, Akhdan meminta evaluasi dan pembaruan konsep, struktur konten, dan desain. Ia ingin opsi tren saat ini, khususnya setelah ada AI, termasuk 3D animation serta website interaktif seperti game.

**Riset dan opsi yang dibahas**

Dokumentasi tren desain 2026 dan contoh pengalaman web diperiksa. Referensi meliputi [Figma web design trends](https://www.figma.com/resource-library/web-design-trends/), [Envato portfolio trends](https://elements.envato.com/learn/portfolio-trends), [Bruno Simon](https://bruno-simon.com/), [Where Worlds Take Shape](https://www.cssdesignawards.com/sites/where-worlds-take-shape/48947/), [The Spark](https://tympanus.net/codrops/2026/01/09/the-spark-engineering-an-immersive-story-first-web-experience/), dan [Digantara](https://www.spinachexperience.design/our-spin/engineering-pixel-perfect-animations/). Referensi menjadi inspirasi kategori interaksi dan storytelling, dengan visual serta mekanisme yang dirancang khusus untuk profil Akhdan.

| Opsi | Deskripsi | Evaluasi |
| --- | --- | --- |
| A. Systems in Motion | Cinematic editorial dengan model arsitektur sistem berlapis yang dapat dieksplorasi; konten profesional dan impact diakses langsung. | Rekomendasi utama karena kombinasi kejelasan untuk klien, visual pembeda dan keterkaitan pada arsitektur. |
| B. Interactive Engineering Lab | Portfolio studio/console dengan mini-experiments untuk menunjukkan keputusan engineering. | Sangat sesuai untuk menunjukkan system thinking melalui interaksi. |
| C. Connected World | Website dengan peta/dunia 3D atau 2.5D, zona proyek dan pengalaman game-like. | Daya visual tinggi; scope, aksesibilitas, performa dan maintenance lebih besar. Dipertimbangkan sebagai route opsional. |
| D. AI Portfolio Guide | Panduan kontekstual berbasis konten publik dan sumber case/projects untuk menjawab pertanyaan pengunjung. | Opsional sebagai fitur masa depan. Guided chooser/FAQ dapat menjadi tahap awal. |

Arah visual diperbarui menjadi cinematic editorial × living systems, dark forest dengan warm paper, layer node, mint accent, copper highlight dan satu signature interaction. Bukti resume yang sudah diizinkan diprioritaskan pada trust & impact section.

**Output**

Dokumen [Website Concept and Design Direction.md](Website%20Concept%20and%20Design%20Direction.md) ditambah riset tren, variasi konsep, evaluasi dan versi sitemap/homepage. Prototype tiga varian interaktif ditunjukkan di percakapan melalui file preview `portfolio-creative-directions.html`.

### Tahap 7 — Pemilihan kombinasi dan experience blueprint

**Permintaan Akhdan**

Akhdan menyatakan tertarik pada **kombinasi Systems in Motion dan Interactive Engineering Lab**. Ia meminta konsep visual dan interaksinya dikembangkan agar dapat membayangkan pengalaman pengunjung dari awal sampai akhir.

**Konsep yang dikembangkan**

1. **Landing:** hero dengan nama, jabatan, headline, CTA, dan model arsitektur 3D.
2. **Exploration:** pilih layer Platform, Security, dan Workflow; Assembly/Expand mengubah visual dan menampilkan konteks proyek yang terkait.
3. **Trust & Impact:** empat metrik BTEKLabs dengan scope jelas, transisi dari dark scene ke warm paper.
4. **Selected Work:** case viewer untuk IoT, automated delivery, dan community automation. Kolom Challenge, Role, Approach dan Outcome. Tautan ke demo terkait.
5. **Interactive Engineering Lab:** simulasi `Ship a release`, `Connect devices`, dan `Automate a competition`, menggunakan state sintetis yang menunjukkan pass/blocked/review dengan feedback visual.
6. **Engineering Approach:** Understand, Design, Deliver, Improve.
7. **About & Research:** timeline profesional sejak 2019, BTEKLabs sejak 2022, leadership sejak 2024, Magister ITB 2026, DPoS dan Nodes & Narratives.
8. **Contact:** ajakan membahas proyek, LinkedIn yang telah dikonfirmasi, GitHub.

Prinsip interaksi meliputi navigasi langsung, opsi layer selection melalui keyboard/touch, reduced-motion, fallback mobile, HTML yang tetap informatif, scene prosedural yang konseptual, dan pemisahan demo sintetis dari fakta outcome proyek.

**Output dan status**

Bagian 11 [Website Concept and Design Direction.md](Website%20Concept%20and%20Design%20Direction.md) menjadi experience blueprint terperinci. Prototype homepage perjalanan pengunjung yang interaktif, `systems-in-motion-experience.html`, ditampilkan melalui preview percakapan. Prototype CSS 3D/2.5D tersebut memiliki layer selector, assemble/expand, case viewer, tiga eksperimen Lab dan navigasi section. Pemeriksaan struktur serta sintaks telah lolos; validasi rendering penuh pada perangkat nyata belum dilakukan.

Pilihan A+B dinyatakan sebagai arah kreatif yang menarik bagi Akhdan. Tidak ada persetujuan eksplisit terhadap setiap detail visual atau copy final sebelum tahap berikutnya.

### Tahap 8 — Evaluasi tech stack dan arsitektur implementasi

**Permintaan Akhdan**

Setelah tertarik dengan konsep A+B, Akhdan meminta menentukan tech stack yang sesuai, terutama untuk 3D, interaktivitas, performa, dan kemudahan maintenance.

**Rekomendasi yang telah dirumuskan**

- **Astro** static-first + React islands, TypeScript, React 19 dan R3F 9. Konten dapat diprerender, sementara scene dan Lab dimuat sebagai komponen selektif.
- **Three.js** dan React Three Fiber sebagai graphics renderer/framework; Drei helper digunakan seperlunya. Procedural geometry sebagai baseline, Blender/GLB untuk model yang memerlukan detail tambahan.
- CSS micro-interactions dan GSAP/ScrollTrigger untuk motion timeline. Gunakan WebGL2 baseline, demand-rendering, lazy load, fallback poster/2.5D dan reduced-motion.
- CSS design tokens, Tailwind CSS, Astro Content Collections dan Markdown/MDX.
- Logic Lab berupa state transitions React/TypeScript, local state/reducer dan shared Nano Stores kecil jika diperlukan.
- GitHub Actions + GitHub Pages direkomendasikan untuk MVP static. Node.js 24 LTS dan pnpm lockfile, testing Vitest/Playwright, type/lint/build checks.
- SEO per route, `sitemap`, RSS untuk Journal, optimized images/fonts, legacy links. Backend menjadi scope lanjutan apabila AI Guide atau kebutuhan dinamis dipilih.

Astro dibandingkan dengan Next.js App Router dan Vite/React SPA. Astro dipilih dalam rekomendasi karena keseimbangan konten publik, selective hydration, familiarity dengan repo lama, dan pengelolaan Journal. Three.js/R3F dibandingkan dengan opsi Spline untuk visual authoring; Spline tetap termasuk kandidat prototyping. Rekomendasi technical stack didasarkan pada dokumentasi resmi yang ditinjau pada 25 Desember 2026.

**Output dan status**

[Website Tech Stack and Architecture.md](Website%20Tech%20Stack%20and%20Architecture.md) merinci layer stack, architecture, folder, hydration, performance budget, source official docs, CI/CD dan testing. Rekomendasi stack menunggu validasi compatibility dan size/performance melalui proof of concept. Akhdan belum meminta pembuatan repository atau deployment.

### Tahap 9 — Konsolidasi dokumentasi

**Permintaan Akhdan**

Mendokumentasikan seluruh percakapan dan keputusan dalam Markdown yang sesuai.

**Output**

[README.md](README.md) dibuat sebagai entry point yang merangkum data akhir, positioning, website concept, teknologi, index dokumen, dan urutan implementasi. Decision log ini mengonsolidasikan pembahasan kronologis, jawaban wawancara, keputusan serta pekerjaan berikutnya. Dokumen domain spesifik sebelumnya tetap menjadi sumber detail.

### Tahap 10 — Revisi stack mengikuti minat eksplorasi Svelte

**Permintaan Akhdan**

Akhdan menyatakan dirinya terbuka terhadap eksplorasi stack baru dan saat ini lebih tertarik pada Svelte. Ia meminta revisi dan konfirmasi kelayakan Svelte untuk mengimplementasikan konsep A+B.

**Hasil evaluasi dan rekomendasi terbaru**

- Svelte dapat memenuhi kebutuhan website statis, UI reaktif, scene 3D, engineering demos dan deployment GitHub Pages. SvelteKit 3 telah dirilis resmi pada 1 Oktober 2026 dan menyediakan `adapter-static` serta prerendering. [SvelteKit 3 release](https://svelte.dev/blog/sveltekit-3-is-here) · [Static adapter](https://svelte.dev/docs/kit/adapter-static).
- Pilihan utama yang direkomendasikan untuk proof of concept berubah menjadi **SvelteKit 3 + Svelte 5 + TypeScript 6 + Three.js/Threlte 8**. Pengembangan end-to-end dalam satu ekosistem Svelte mendukung minat eksplorasi Akhdan, state aplikasi, interaksi lintas route, dan maintenance. SvelteKit 3 menggunakan Vite 8 dan versi minimum dependency yang perlu dipenuhi. [SvelteKit 3 migration requirements](https://svelte.dev/docs/kit/migrating-to-sveltekit-3).
- Threlte menyediakan binding deklaratif Three.js serta on-demand rendering dan dapat mengintegrasikan GSAP timeline melalui explicit invalidation. [Threlte](https://threlte.xyz/) · [Threlte render modes](https://threlte.xyz/docs/learn/basics/render-modes/).
- Astro + Svelte 5/Threlte merupakan alternatif yang valid, dengan kelebihan content collections dan selective hydration. [Astro Svelte integration](https://docs.astro.build/en/guides/integrations-guide/svelte/). Astro + React/R3F dicatat sebagai rekomendasi historis dalam tahap 8.
- Markdown/mdsvex dan validated registry menggantikan Astro Content Collections pada opsi SvelteKit. Svelte runes, context dan pure TypeScript transitions menggantikan React state/reducer serta kebutuhan cross-island store. CSS/GSAP, model GLB/Blender, performance target, CI/CD serta konsep visual tetap sesuai.
- SvelteKit 3 memerlukan minimum Node v22.17, TypeScript 6, Svelte 5.57.1, Vite 8.0.12 dan vite-plugin-svelte 7. Node.js 24 LTS dari rekomendasi sebelumnya memenuhi baseline. Pin versi dependency yang kompatibel dan uji scene sebelum menetapkan pilihan produksi.

**Status dan output**

Minat Akhdan pada Svelte dikonfirmasi langsung. SvelteKit + Threlte adalah rekomendasi Svelte-first terbaru untuk proof of concept, dengan Astro + Svelte sebagai alternatif yang tetap terbuka. Kompatibilitas aktual, size/rendering, dan performa perlu diuji. Tiga dokumen kerja utama — [README.md](README.md), [Website Concept and Design Direction.md](Website%20Concept%20and%20Design%20Direction.md), dan [Website Tech Stack and Architecture.md](Website%20Tech%20Stack%20and%20Architecture.md) — telah direvisi berdasarkan arah ini.

## 2. Ringkasan keputusan dan status

### Data dan preferensi yang dikonfirmasi Akhdan

| Keputusan | Status |
| --- | --- |
| Awal karier Agustus 2019 | Dikonfirmasi saat crosscheck resume. |
| Co-Founder & COO BTEKLabs sejak September 2022 | Dikonfirmasi sebagai jabatan resmi terkini. |
| Engineering leadership sejak 2024; tim terakhir 10+ orang | Dikonfirmasi saat wawancara. |
| Akhir studi ITB September 2026 dan kelulusan/wisuda Oktober 2026 | Dikonfirmasi saat crosscheck resume. |
| Fokus karier DevOps, Platform Engineering, Application Security | Dikonfirmasi saat wawancara. |
| Audiens utama calon klien dan partner, recruiter tetap relevan | Dikonfirmasi saat wawancara lanjutan. |
| Pilihan tiga showcase prioritas | Dipilih oleh Akhdan melalui contoh karya yang dibanggakan. |
| Identitas klien/proyek organization anonim pada website publik | Dikonfirmasi. |
| Metrik BTEKLabs (5+ enterprise, 100% tepat waktu, 30% downtime reduction, 40% vulnerabilities reduction) | Dikonfirmasi akurasi serta boleh dipublikasikan anonim sesuai lingkupnya. |
| LinkedIn `/in/akhdanfirdaus` | Dikonfirmasi. |
| Konsep A+B: Systems in Motion × Interactive Engineering Lab | Akhdan menyatakan tertarik dan meminta pengembangan lebih detail. Menjadi working direction. |

### Rekomendasi yang menjadi working draft

| Keputusan | Rekomendasi / alasan |
| --- | --- |
| Identitas brand | Nama Akhdan Firdaus sebagai wordmark, Nodes & Narratives sebagai kanal tulisan. |
| Headline | `Building secure, reliable systems that simplify work.` |
| Deskripsi | Co-Founder & COO · Software Engineer; Platform Engineering, DevOps, Application Security. Jabatan resmi terkonfirmasi, phrasing hero adalah rekomendasi. |
| Voice | Profesional, tenang, manusiawi, berorientasi hasil dengan bukti engineering. |
| Bahasa | English-first, Journal dapat memuat Bahasa Indonesia; lokalisasi lengkap merupakan opsi. |
| Visual | Cinematic editorial × living systems, dark forest dan warm paper, teal/mint/copper, Instrument Sans/IBM Plex Mono. |
| Interaktivitas | Signature arsitektur berlapis, case viewer, tiga mini-experiments dengan data sintetis. |
| Struktur | Home, Work, case detail, Lab, About, Journal, Contact, dengan jalur navigasi langsung. |
| Tech stack | SvelteKit 3/Svelte 5/TypeScript 6, Three.js/Threlte 8, CSS/Svelte transitions/GSAP, Markdown/mdsvex, GitHub Actions/GitHub Pages. Rekomendasi Svelte-first, menunggu proof of concept. Astro + Svelte islands tetap opsi alternatif. |
| Kualitas | Static-first, lazy load, demand rendering, accessible HTML/fallback, dan performance budget. |
| Fitur masa depan | Route `/explore` 3D spatial dan AI Portfolio Guide opsional ketika scope dan konten cukup. |

## 3. Hal yang masih terbuka

### Branding dan konten

- Finalisasi headline, positioning formal, dan bahasa utama website.
- Finalisasi wordmark, visual direction, variasi tema gelap/cerah, dan pilihan foto profil autentik.
- Konfirmasi alamat email yang akan digunakan sebagai kontak publik. LinkedIn dan GitHub sudah tersedia.
- Pemilihan dan peninjauan artikel lama yang akan dipindahkan ke Nodes & Narratives; publikasi riset DPoS jika siap.
- Versi CV publik yang terbaru, dengan status kelulusan yang benar serta pertimbangan anonimisasi sesuai preferensi.
- Judul karya/kontribusi detail untuk penghargaan, bukti publikasi dan sertifikasi bila tersedia.

### Studi kasus

- **IoT monitoring:** ukuran proyek, industri yang aman disebut, jumlah perangkat/pengguna, outcome terukur, status delivery, standar compliance yang boleh dipublikasikan.
- **Automated delivery:** contoh proyek anonim yang representatif, baseline dan waktu delivery, ekspektasi SLA, definisi metrik dan dampak proyek spesifik.
- **Grassroots automation:** tooling, arsitektur dan bukti publik, periode dan skala peserta/penyelenggara, penghematan waktu/manual effort jika tersedia.
- Pilihan diagram, visual atau screenshot yang dapat dibagikan publik serta peran Akhdan vs kontribusi tim pada tiap kasus.

### Website dan implementasi

- Persetujuan visual final berdasarkan prototype Systems in Motion + Lab.
- Repository/deployment tujuan: memakai kembali repositori GitHub Pages lama atau repository/branch baru; domain akhir dan jalur migrasi URL lama.
- Pin versi patch dependency dan kompatibilitas SvelteKit/Svelte/TypeScript/Vite/Three.js/Threlte/GSAP pada saat pengembangan.
- Hasil proof of concept WebGL dan rendering mobile, budget bundle, fallback, reduced-motion, dan accessibility testing.
- Pilihan format dan volume media project, SEO metadata, CV link, serta contact mechanism.
- Apakah route spatial explorer atau AI Guide akan masuk versi berikutnya; keduanya belum menjadi syarat MVP.

## 4. Tahap kerja berikutnya

1. Selesaikan approval pengalaman, headline dan kebutuhan konten yang paling penting untuk homepage.
2. Inisialisasi proof-of-concept SvelteKit/TypeScript + Threlte sesuai rekomendasi terbaru, dengan struktur berdasarkan [Website Tech Stack and Architecture.md](Website%20Tech%20Stack%20and%20Architecture.md). Evaluasi alternatif Astro + Svelte jika bukti teknis mendukung.
3. Bangun foundation konten publik dan design tokens; case studies menjadi data terstruktur.
4. Bangun POC hero 3D dan fallback/interaction, lalu implementasi dan uji Lab.
5. Integrasikan Home, Work, About, Journal, dan Contact, serta validasi performance, aksesibilitas, mobile dan SEO.
6. Review konten anonim dan visual yang layak publikasi; siapkan deployment CI/CD setelah repository/domain disepakati.

## 5. Peta referensi dan artefak

- [GitHub Inventory](Personal%20Branding%20-%20GitHub%20Inventory.md) — data profil, wawancara, audit GitHub serta bukti proyek.
- [Resume Crosscheck](Resume%20Crosscheck.md) — verifikasi sumber resume dan keputusan data yang dikonfirmasi.
- [Website Concept and Design Direction](Website%20Concept%20and%20Design%20Direction.md) — strategi, alternatif kreatif, UX journey, visual dan ruang lingkup MVP.
- [Website Tech Stack and Architecture](Website%20Tech%20Stack%20and%20Architecture.md) — technical recommendation, decision rationale, performance, CI/CD.
- [Resume sumber](Akhdan%20Musyaffa%20Firdaus-resume.pdf) — sumber profil November 2026.
- Preview dalam percakapan: `akhdan-portfolio-concept.html` (konsep awal), `portfolio-creative-directions.html` (eksplorasi tiga alternatif), `systems-in-motion-experience.html` (prototype perjalanan A+B). Ketiganya merupakan preview konseptual, dengan prototype A+B sebagai referensi visual terkini.

Pembaruan keputusan berikutnya sebaiknya dicatat pada bagian status dan dokumen terkait agar website yang diimplementasikan tetap konsisten dengan data Akhdan serta pilihan kreatif yang telah disepakati.
