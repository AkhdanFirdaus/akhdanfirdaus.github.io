# Project Decision Log & Conversation Record

**Proyek:** Personal Branding & Portfolio Website — Akhdan Musyaffa Firdaus  
**Periode pembahasan:** Sesi hingga 26 Desember 2026  
**Titik masuk dokumentasi:** [README.md](../README.md)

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

Dokumen: `docs/internal/Personal Branding - GitHub Inventory.md` (arsip lokal, gitignored), bagian 1–10.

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
| Pencapaian atau proyek yang dibanggakan | Proyek monitoring IoT yang mengintegrasikan perangkat dengan monitoring real-time; hampir setiap proyek terbaru telah menggunakan workflow CI/CD; solusi automation untuk mempermudah workflow, dalam bentuk aplikasi maupun workflow lain. |
| Cakupan detail client/proyek pada website publik | Gunakan deskripsi industri dan hasil secara anonim. |

**Keputusan dan output**

- Fokus profesional disempitkan ke tiga bidang menurut pilihan Akhdan: Platform Engineering, DevOps, Application Security. Architecture, automation dan engineering leadership memperkuat ketiganya.
- Peran Co-Founder & Software Engineer menjadi basis sementara headline, karena jabatan COO baru diketahui secara formal setelah resume ditelaah.
- Ditetapkan tiga kandidat showcase utama: Real-Time IoT Monitoring, Automated Software Delivery, Workflow Automation Solutions.
- Nama klien dan proyek organisasi diperlakukan sebagai referensi internal.

Dokumen: `docs/internal/Personal Branding - GitHub Inventory.md` (arsip lokal, gitignored), bagian 11–15.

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

Dokumen: `docs/internal/Personal Branding - GitHub Inventory.md` (arsip lokal, gitignored), profil terkini dan bagian showcase/wawancara.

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

Sebelum menyepakati konsep, Akhdan menambahkan `docs/internal/Akhdan Musyaffa Firdaus-resume.pdf` (arsip lokal, gitignored) serta meminta mencocokkan isi PDF dengan data personal branding sebelumnya.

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
- Resume memperjelas stack IoT monitoring MQTT/Redis/InfluxDB, security/privacy, integrasi ERP, enterprise systems, real-time dashboard, dan automation. Pengalaman kompetisi komunitas menguatkan detail studi kasus otomasi alur kerja masyarakat.
- Resume masih memiliki frasa historis yang menyatakan sedang menempuh Magister, padahal sudah lulus; CV publik perlu versi yang diperbarui.

**Output**

`docs/internal/Resume Crosscheck.md` (arsip lokal, gitignored) dibuat. `docs/internal/Personal Branding - GitHub Inventory.md` (arsip lokal, gitignored) dan dokumen konsep memperoleh koreksi fakta. Desain tetap berstatus draft.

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

[README.md](../README.md) dibuat sebagai entry point yang merangkum data akhir, positioning, website concept, teknologi, index dokumen, dan urutan implementasi. Decision log ini mengonsolidasikan pembahasan kronologis, jawaban wawancara, keputusan serta pekerjaan berikutnya. Dokumen domain spesifik sebelumnya tetap menjadi sumber detail.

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

Minat Akhdan pada Svelte dikonfirmasi langsung. SvelteKit + Threlte adalah rekomendasi Svelte-first terbaru untuk proof of concept, dengan Astro + Svelte sebagai alternatif yang tetap terbuka. Kompatibilitas aktual, size/rendering, dan performa perlu diuji. Tiga dokumen kerja utama — [README.md](../README.md), [Website Concept and Design Direction.md](Website%20Concept%20and%20Design%20Direction.md), dan [Website Tech Stack and Architecture.md](Website%20Tech%20Stack%20and%20Architecture.md) — telah direvisi berdasarkan arah ini.

### Tahap 11 — Konfirmasi final pra-implementasi

**Permintaan dan klarifikasi**

Sebelum memulai implementasi kode, seluruh poin terbuka pada perencanaan diklarifikasi dan dikonfirmasi bersama Akhdan sebagai dasar eksekusi MVP.

**Keputusan final yang dikonfirmasi**

- **Tech stack & toolchain:** **SvelteKit 3 + Svelte 5 + TypeScript 6 + Threlte 8 / Three.js** (`@sveltejs/adapter-static`, Vite 8, Tailwind CSS, GSAP, mdsvex) menggunakan **Bun** (`bun.lock`) sebagai toolchain utama, dengan Node `v24.12.0` tersedia sebagai fallback kompatibilitas.
- **Repository & deployment:** Dibangun di repositori `personal-portfolio` terlebih dahulu, lalu siap di-deploy ke `akhdanfirdaus.github.io` (GitHub Pages + GitHub Actions) saat launch.
- **Bahasa & i18n:** **Full bilingual (`/en` dan `/id`)** sejak MVP dengan language switcher; root `/` melakukan redirect berdasarkan bahasa browser (`navigator.language`) dengan fallback default ke `/en`.
- **Hero positioning & headline:** Wordmark **Akhdan Firdaus**, kanal tulisan **Nodes & Narratives**, jabatan hero `Co-Founder & COO · Software Engineer`, headline EN `Building secure, reliable systems that simplify work.` (+ padanan ID natural).
- **Visual & mode tema:** **Tema hybrid per-section** sebagai default (Dark Forest `#142C28` untuk Hero/Lab/Contact; Warm Paper `#F6F5F0` untuk Impact/Work/About/Journal) ditambah **toggle dark/light khusus section baca** (Work, About, Journal).
- **Kontak publik:** Email Gmail dari resume (`mailto:` + tombol copy) bersama LinkedIn (`/in/akhdanfirdaus`) dan GitHub (`AkhdanFirdaus`).
- **CV publik:** Halaman CV printable bilingual (`/[lang]/cv`, `@media print` A4, data publik ter-update lulus ITB Okt 2026 & anonim) tersedia di MVP + dukungan opsional tautan file PDF jika ditambahkan ke `static/`. Slot foto profil dibuat opsional.
- **Journal & riset DPoS:** Mulai **fresh di MVP** dengan 1–2 tulisan ringkas baru (termasuk pengantar *Nodes & Narratives* dan ringkasan riset DPoS ITB) dalam EN & ID; migrasi artikel lama dari repo Astro Cactus menyusul setelah ditinjau.
- **Scope Lab & pasca-MVP:** **Ketiga skenario Lab** (`Ship a release`, `Connect devices`, `Automate a competition`) masuk MVP. Route `/explore` (3D spatial world) dan AI Portfolio Guide ditunda ke fase pasca-MVP.
- **Studi kasus:** Menggunakan fakta terkonfirmasi yang sudah ada di dokumen (anonim, tanpa klaim angka per-proyek yang belum diukur) dilengkapi diagram arsitektur konseptual untuk 3 studi kasus utama.

### Tahap 12 — Launch Readiness & Production Hardening (26 Desember 2026)

**Permintaan dan konteks**

Setelah MVP selesai dibangun di repositori `personal-portfolio`, dilakukan peninjauan akhir untuk memastikan kesiapan produksi, privasi aset, kualitas kode, dan strategi deployment ke domain publik.

**Keputusan final yang dikonfirmasi**

- **Strategi deploy:** Mengganti konten branch `main` di `AkhdanFirdaus/akhdanfirdaus.github.io` via GitHub Actions Pages (disarankan mengarsipkan repo Astro Cactus lama lebih dulu sebelum overwrite).
- **404 & URL lama:** Menggunakan custom `src/routes/+error.svelte` dengan navigasi cepat ke halaman utama, tanpa auto-redirect legacy paths dari website lama.
- **Privasi aset personal:** Tidak menyimpan file foto profil maupun PDF CV statis di repositori. Pengunjung dapat melihat profil visual melalui LinkedIn/GitHub dan menggunakan fitur cetak Print/Save as PDF bawaan di `/[lang]/cv`.
- **Aset brand & SEO:** Favicon (SVG + PNG) dan static OG image (`1200×630`) bertema Dark Forest + Mint.
- **Performa & kualitas:** Self-hosted WOFF2 fonts (`@fontsource`), ESLint + Prettier di CI, full Playwright E2E, serta audit ukuran bundle.

### Tahap 13 — Migrasi Journal ke Markdown / mdsvex (26 Desember 2026)

**Permintaan dan konteks**

Setelah website baru berhasil live di `https://akhdanfirdaus.github.io` dan repositori Astro Cactus lama diarsipkan di `https://github.com/AkhdanFirdaus/old-akhdanfirdaus.github.io`, dilakukan pembaruan pada lapisan konten Journal (*Nodes & Narratives*) untuk memudahkan penulisan artikel baru.

**Keputusan final yang dikonfirmasi**

- **Keputusan editorial:** Migrasi artikel lama dari `old-akhdanfirdaus.github.io` sengaja dilewati (*skipped*) agar *Nodes & Narratives* tetap fokus pada tulisan engineering & cybersecurity yang baru.
- **Migrasi lapisan konten `$lib/journal`:** Mengganti array TypeScript statis dengan file Markdown (`mdsvex`) di `src/lib/journal/entries/<slug>/{en,id}.md`.
- **Arsitektur & validasi:** Menggunakan `MdsvexArticleRepository` berbasis `import.meta.glob`, validasi frontmatter, serta styling tipografi `.journal-prose` untuk konten artikel.

### Tahap 14 — Flagship Evolusi: `/explore` 3D Connected World & Static-First Portfolio Guide (26 Desember 2026)

**Permintaan dan konteks**

Sebagai tahap akhir evolusi pasca-MVP, website diperkaya dengan pengalaman eksplorasi spasial 3D dan asisten navigasi/tanya-jawab statis yang tetap menjaga prinsip static-first tanpa ketergantungan backend atau API key.

**Keputusan final yang dikonfirmasi**

- **`/[lang]/explore` (5-Zone Interactive Isometric 3D World):** Scene dunia isometrik 5 zona dengan Threlte 8 + GSAP camera focus, mini-aksi visual per zona, navigasi keyboard `1`–`5`, serta fallback peta 2D SVG interaktif untuk perangkat mobile dan mode *reduced-motion*.
- **Static-First Portfolio Guide (`⌘K` & tombol Guide di Header):** Menggabungkan Guided Audience Chooser (Client/Partner, Recruiter, Engineer) dan Grounded Local Q&A berbasis corpus publik (`profile`, `work`, `lab`, `journal`) dengan kutipan sumber langsung dan fallback jujur, berjalan 100% static tanpa backend maupun API key.
- **Navigasi Header:** Diperbarui dengan tautan `Explore` dan tombol `Guide (⌘K)`.

### Tahap 15 — Konsolidasi Unified Interactive Lab (26 Desember 2026)

**Permintaan dan konteks**

Audit pasca-Fase 3 menemukan tumpang tindih peran dan konten antara `/[lang]/explore` dan `/[lang]/lab` (keduanya sama-sama menyajikan simulasi sintetis Dark Forest untuk domain proyek yang sama).

**Keputusan final yang dikonfirmasi**

- **Konsolidasi ke Unified Interactive Lab (`/[lang]/lab`):** Menghapus route `/[lang]/explore` dan folder `$lib/explore/`, lalu mengintegrasikan visualisasi 3D isometrik (Threlte 8 + GSAP + fallback 2D SVG) langsung ke dalam `/[lang]/lab` (`$lib/lab/ui/scene/`) dengan sinkronisasi 2-arah terhadap status simulasi (`idle` / `running` / `passed` / `blocked`) melalui *Security & Validation Gate*.
- **Performa Homepage:** Homepage (`compact={true}`) tetap dibatasi maksimal 1 WebGL Canvas (Hero *Living Architecture* saja) demi performa LCP & mobile.
- **Navigasi Header:** Kembali bersih 4 menu utama (`Work · Lab · About · Journal`) + tombol `Guide (⌘K)`.

### Tahap 16 — Repo Hygiene, Lightweight Verification & CI/Dependabot Upgrade (26 Desember 2026)

**Permintaan dan konteks**

Penataan kebersihan repositori untuk memisahkan dokumentasi publik dan internal, memperbarui pipeline CI/CD ke Node 24 native, serta mengganti E2E Playwright/Chromium yang berat dengan verifikasi build statis yang ringan dan cepat.

**Keputusan final yang dikonfirmasi**

- **Upgrade GitHub Actions & Dependabot:** Pembaruan GitHub Actions ke Node 24 native (`checkout@v6`, `configure-pages@v6`, `upload-pages-artifact@v5`, `deploy-pages@v5`) serta penambahan `.github/dependabot.yml` untuk pemeliharaan dependensi otomatis.
- **Verifikasi Ringan (*Lightweight Verification*):** Penghapusan Playwright/Chromium E2E yang berat dan penggantiannya dengan `scripts/verify-build.py` (verifikasi smoke build statis Python3 sub-detik melalui `bun run test:smoke`) bersama Vitest unit tests.
- **Penataan & Privasi Dokumentasi:** Pemindahan dokumentasi arsitektur/desain/keputusan publik dari root ke `docs/`, dan pemindahan dokumen internal (`Akhdan Musyaffa Firdaus-resume.pdf`, `Personal Branding - GitHub Inventory.md`, `Resume Crosscheck.md`) ke `docs/internal/` (gitignored di lokal untuk privasi PDF resume dan inventaris klien internal), disertai sanitasi nama proyek/klien internal di dokumentasi publik.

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
| Tech stack SvelteKit 3 + Svelte 5 + Threlte 8 dengan Bun (`bun.lock`) | Dikonfirmasi untuk implementasi. |
| Build di `personal-portfolio`, deploy ke `akhdanfirdaus.github.io` saat launch | Dikonfirmasi. |
| Full bilingual (`/en` dan `/id`) dengan root `/` browser-language redirect | Dikonfirmasi. |
| Hero positioning, wordmark, dan headline (`Building secure, reliable systems that simplify work.`) | Disetujui. |
| Tema hybrid per-section + toggle dark/light khusus section baca | Dikonfirmasi. |
| Kontak publik: Gmail resume + LinkedIn + GitHub | Dikonfirmasi. |
| Halaman CV printable bilingual (`/[lang]/cv`) di MVP | Dikonfirmasi. |
| Journal mulai fresh di MVP (1–2 post EN/ID termasuk ringkasan riset DPoS) | Dikonfirmasi. |
| Ketiga skenario Lab masuk MVP; `/explore` & AI Guide pasca-MVP | Dikonfirmasi. |
| Studi kasus anonim berbasis fakta terkonfirmasi + diagram konseptual | Dikonfirmasi. |
| Strategi deploy: replace branch `main` di `AkhdanFirdaus/akhdanfirdaus.github.io` via GitHub Actions Pages | Dikonfirmasi (arsipkan repo Astro Cactus lama lebih dulu). |
| Custom 404 (`src/routes/+error.svelte`) tanpa auto-redirect legacy paths | Dikonfirmasi. |
| Privasi aset: tanpa file foto profil & PDF CV statis di repo (gunakan LinkedIn/GitHub & Print/Save as PDF di `/[lang]/cv`) | Dikonfirmasi. |
| Aset brand & SEO: Favicon (SVG + PNG) + static OG image (1200×630) Dark Forest + Mint | Dikonfirmasi. |
| Performa & kualitas: `@fontsource` WOFF2, ESLint + Prettier di CI, full Playwright E2E + bundle audit | Dikonfirmasi. |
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

- Pemilihan dan peninjauan artikel lama dari repo Astro Cactus yang akan dipindahkan ke Nodes & Narratives pasca-MVP (Fase 2).
- Judul karya/kontribusi detail untuk penghargaan, bukti publikasi dan sertifikasi bila tersedia.

### Studi kasus (pengayaan pasca-MVP)

- Angka outcome terukur per-proyek spesifik (IoT monitoring, automated delivery, grassroots automation) apabila di kemudian hari tersedia dan diizinkan untuk dipublikasikan.

### Website dan implementasi

- Penyelesaian Fase 1 (Launch Readiness): custom `+error.svelte`, favicon & OG image, `@fontsource`, ESLint/Prettier CI, full Playwright E2E, serta audit bundle/Lighthouse.
- Migrasi Journal & Case Studies ke Markdown/mdsvex pada Fase 2.
- Route spatial explorer (`/explore`) dan AI Portfolio Guide ditunda ke Fase 3 pasca-launch.

## 4. Tahap kerja berikutnya

1. Selesaikan Fase 1 (Launch Readiness & Production Hardening) di `personal-portfolio`: custom 404, favicon & OG image, `@fontsource`, ESLint + Prettier di CI, full Playwright E2E, dan audit bundle.
2. Arsipkan repo Astro Cactus lama, lalu deploy hasil build ke `AkhdanFirdaus/akhdanfirdaus.github.io` (branch `main`) via GitHub Actions Pages.
3. Lanjutkan ke Fase 2 (Content & Authoring Upgrade): migrasi ke Markdown/mdsvex, kurasi artikel dari arsip Astro Cactus, dan pengayaan metrik per studi kasus.
4. Lanjutkan ke Fase 3 (Flagship Evolusi): `/explore` 3D spatial world, AI Portfolio Guide, dan eksplorasi visual 3D lanjutan.

## 5. Peta referensi dan artefak

- `docs/internal/Personal Branding - GitHub Inventory.md` *(arsip lokal, gitignored)* — data profil, wawancara, audit GitHub serta bukti proyek.
- `docs/internal/Resume Crosscheck.md` *(arsip lokal, gitignored)* — verifikasi sumber resume dan keputusan data yang dikonfirmasi.
- [Website Concept and Design Direction](Website%20Concept%20and%20Design%20Direction.md) — strategi, alternatif kreatif, UX journey, visual dan ruang lingkup MVP.
- [Website Tech Stack and Architecture](Website%20Tech%20Stack%20and%20Architecture.md) — technical recommendation, decision rationale, performance, CI/CD.
- `docs/internal/Akhdan Musyaffa Firdaus-resume.pdf` *(arsip lokal, gitignored)* — sumber profil November 2026.
- Preview dalam percakapan: `akhdan-portfolio-concept.html` (konsep awal), `portfolio-creative-directions.html` (eksplorasi tiga alternatif), `systems-in-motion-experience.html` (prototype perjalanan A+B). Ketiganya merupakan preview konseptual, dengan prototype A+B sebagai referensi visual terkini.

Pembaruan keputusan berikutnya sebaiknya dicatat pada bagian status dan dokumen terkait agar website yang diimplementasikan tetap konsisten dengan data Akhdan serta pilihan kreatif yang telah disepakati.
