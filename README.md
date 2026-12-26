# Akhdan Firdaus — Personal Branding & Portfolio Website

Dokumentasi proyek untuk pengembangan ulang website personal branding Akhdan Musyaffa Firdaus. Dokumen ini menjadi titik masuk untuk memahami konteks, arah yang dipilih, hasil pembahasan, rekomendasi teknis, dan tahapan implementasi.

**Status proyek:** **Fase 1 (Launch Readiness)** telah live di [https://akhdanfirdaus.github.io](https://akhdanfirdaus.github.io) (repo Astro Cactus lama diarsipkan di [AkhdanFirdaus/old-akhdanfirdaus.github.io](https://github.com/AkhdanFirdaus/old-akhdanfirdaus.github.io)), **Fase 2 (Migrasi Journal ke Markdown/mdsvex)** telah selesai, dan **Fase 3 (Unified Interactive Lab `/[lang]/lab` + Static-First Portfolio Guide `⌘K`)** telah selesai diimplementasikan.

**Arah pilihan:** Systems in Motion × Interactive Engineering Lab.

**Pembaruan:** 26 Desember 2026.

## 1. Konteks dan tujuan

Website lama Akhdan berada di [AkhdanFirdaus/akhdanfirdaus.github.io](https://github.com/AkhdanFirdaus/akhdanfirdaus.github.io). Website tersebut merupakan fork Astro Cactus dengan identitas *Nodes & Narratives*, yang berisi profil, blog, dan refleksi. Akhdan ingin memperbarui portofolionya agar relevan dengan perkembangan skillset, pengalaman profesional, kepemimpinan, pendidikan cybersecurity, serta teknologi kreatif web dan AI.

Audiens utama yang telah dipilih adalah **calon klien dan mitra bisnis**, dengan recruiter sebagai audiens pendukung. Website juga dapat menyediakan ruang untuk komunitas engineering dan pembaca riset melalui Journal/Nodes & Narratives.

## 2. Identitas profesional terkini

| Atribut | Data terkonfirmasi |
| --- | --- |
| Nama lengkap | Akhdan Musyaffa Firdaus |
| Nama publik | Akhdan Firdaus |
| Jabatan resmi | Co-Founder & Chief Operational Officer (COO), BTEKLabs, sejak September 2022 |
| Pengalaman profesional | Software engineering sejak Agustus 2019 |
| Kepemimpinan | Engineering leadership sejak 2024; tim terakhir lebih dari 10 orang |
| Fokus utama | Platform Engineering, DevOps, Application Security |
| Fokus pendukung | Software Architecture, System Integration, Automation, IoT/Real-Time Systems, Engineering Leadership |
| Pendidikan | Magister Informatika - Cybersecurity, Institut Teknologi Bandung; periode Agustus 2024–September 2026, kelulusan/wisuda Oktober 2026 |
| Penelitian | Pembuktian pola kolusi pada mekanisme konsensus Delegated Proof of Stake (DPoS), riset lanjutan direncanakan untuk publikasi |
| GitHub | https://github.com/AkhdanFirdaus |
| LinkedIn | https://www.linkedin.com/in/akhdanfirdaus |

Riwayat pendidikan, perusahaan, organisasi, prestasi, detail skillset, dan sumber bukti GitHub terdapat pada dokumen inventaris serta hasil crosscheck resume di bawah. Alamat email resume merupakan data referensi internal sampai penggunaan sebagai kanal website dipastikan.

## 3. Brand positioning

Identitas profesional yang diusulkan:

> **Akhdan Firdaus**  
> Co-Founder & COO · Software Engineer  
> Platform Engineering · DevOps · Application Security

Headline yang direkomendasikan:

> **Building secure, reliable systems that simplify work.**

Value proposition: Akhdan membantu bisnis, tim, dan komunitas menyederhanakan pekerjaan melalui sistem teknologi yang aman, andal, terintegrasi, dan terotomasi. Pendekatan engineering-nya mencakup pemahaman pengguna, system architecture, security/privacy, integration, delivery, observability dan operational reliability, serta pemanfaatan AI-assisted engineering untuk mempercepat eksekusi.

Pembeda personal yang telah dikonfirmasi melalui contoh pengalaman adalah perhatian terhadap cara kerja pengguna yang sudah berjalan, terutama pada otomasi komunitas. Pilihan solusi harus berangkat dari masalah pengguna dan konteks operasional yang nyata.

Identitas jabatan, fokus, serta audiens sudah terkonfirmasi. Headline, value proposition, dan narasi publik merupakan draft yang diusulkan untuk persetujuan desain akhir.

### Bukti profesional yang boleh dipublikasikan

Dalam konteks agregat pengalaman BTEKLabs, Akhdan mengonfirmasi akurasi dan izin publikasi anonim atas:

- **5+** enterprise projects led.
- **100%** on-time completion pada proyek enterprise tersebut.
- **30%** reduction in downtime melalui infrastruktur cloud.
- **40%** reduction in code vulnerabilities before production melalui CI/CD dengan automated security scanning.

Metrik tersebut disajikan dengan konteks masing-masing. Data outcome pada proyek tertentu dikembangkan berdasarkan bukti yang sesuai untuk proyek tersebut.

## 4. Konsep produk dan pengalaman

**Systems in Motion × Interactive Engineering Lab** menggabungkan portofolio profesional berbasis studi kasus dengan sebuah signature interactive architecture dan demo proses engineering yang dapat dicoba. Pengunjung dapat memilih untuk mempelajari sistem melalui interaksi, atau langsung membuka halaman karya, profil, tulisan dan kontak.

### Signature Experience

Model berlapis 3D/2.5D menjelaskan tiga area: **Platform**, **Security**, dan **Workflow**. Memilih lapisan menampilkan bidang kompetensi dan membuka tautan proyek yang terkait. Aksi Assemble/Expand memperlihatkan bagaimana komponen menyatu menjadi sistem.

### Featured Work

1. **Real-Time IoT Monitoring** — end-to-end architecture, integrasi perangkat, monitoring real-time, privacy engineering dan security compliance. Stack dalam resume mencakup MQTT, Redis dan InfluxDB.
2. **Automated Software Delivery** — standardisasi workflow CI/CD, release consistency, infrastructure dan observability; delivery mampu memenuhi atau melampaui harapan SLA berdasarkan pengalaman yang dikonfirmasi.
3. **Grassroots Competition Automation** — sinkronisasi data peserta dengan mengikuti kebiasaan komunikasi masyarakat, akses hasil, dan distribusi sertifikat langsung tanpa menunggu rekap manual.

Nama perusahaan klien dan proyek organisasi disajikan secara anonim dalam website. Nama internal digunakan pada catatan kerja sebagai rujukan untuk mengidentifikasi bukti.

### Interactive Engineering Lab

- **Ship a release** — menjalankan pipeline sample dan melihat security gate menahan release.
- **Connect devices** — melihat validasi sample telemetry sebelum data mencapai monitoring.
- **Automate a competition** — memproses sample data peserta menuju results dan certificates, dengan penahanan pada kondisi data belum lengkap.

Eksperimen menggunakan data sintetis dan state lokal. Setiap eksperimen terhubung dengan konteks real project. Label demo, fakta proyek, dan angka capaian BTEKLabs ditampilkan dengan jelas.

### Struktur awal (Bilingual `/en` & `/id`)

Root `/` melakukan deteksi bahasa browser (`navigator.language`) dan mengarahkan ke `/id` atau `/en` (fallback default `/en`).

```text
Home (/[lang]): Hero / Living System / Trust & Impact / Selected Work
                / Lab Preview / Expertise & Approach / About / Journal / Contact

/[lang]/work               Daftar project dan case study terkurasi
/[lang]/work/[slug]        Detail studi kasus (anonim + diagram konseptual)
/[lang]/lab                Unified Interactive Lab (3D interactive topology + simulator pipeline 2-arah)
/[lang]/about              Profil, pendidikan, kepemimpinan, riset
/[lang]/cv                 Halaman CV publik printable (A4 / Save as PDF)
/[lang]/journal            Nodes & Narratives (1–2 tulisan baru di MVP)
/[lang]/journal/[slug]     Detail tulisan
/[lang]/#contact           Kontak profesional (Gmail publik, LinkedIn, GitHub)
```

Jalur `/[lang]/lab` menghadirkan **Unified Interactive Lab** yang menggabungkan 3D interactive topology (beserta fallback peta 2D SVG interaktif untuk mobile/reduced-motion) dengan simulator pipeline 2-arah, sementara Homepage (`compact={true}`) tetap mempertahankan 1 WebGL Canvas (Hero *Living Architecture*) demi performa LCP & mobile. Static-First Portfolio Guide (`⌘K`) menyediakan Guided Audience Chooser serta Grounded Local Q&A berbasis corpus publik. Navigasi utama kembali bersih: Work, Lab, About, Journal, Let's talk, Guide (`⌘K`), Language Switcher (`EN | ID`), serta **Reading Theme Toggle** (mode terang/gelap khusus section baca: Work, About, Journal).

### Arah visual

- Cinematic editorial dengan living system 3D atau 2.5D sebagai identitas visual.
- Dark forest `#142C28` untuk scene engineering dan Lab, warm paper `#F6F5F0` untuk case study, About dan Journal.
- Graphite green `#162521`, deep teal `#00685B`, mint light `#8CE1BC`, copper `#CD955C`.
- Instrument Sans untuk tipografi utama; IBM Plex Mono untuk technical labels.
- Model isometrik, layer selection, assemble/expand, motion terkontrol, feedback interaksi, dan layout responsif.
- CTA serta informasi penting berada pada konten HTML yang mudah dicapai melalui navigasi biasa dan keyboard. Fallback visual tersedia saat WebGL terbatas atau reduced motion aktif.

Ide desain dan prototype CSS/2.5D merupakan eksplorasi. Asset WebGL, foto asli, ilustrasi kasus, dan visual final akan ditentukan pada implementasi yang disepakati.

## 5. Tech stack yang direkomendasikan

| Kebutuhan | Teknologi |
| --- | --- |
| Static-first website | SvelteKit 3 + `@sveltejs/adapter-static` |
| Bahasa | TypeScript 6 strict |
| Interactive UI | Svelte 5 (runes and context) |
| 3D | Three.js, Threlte 8 (`@threlte/core`, selective `@threlte/extras`) |
| Model 3D | Procedural geometry, Blender + GLB/glTF jika diperlukan |
| Motion | CSS/Svelte transitions, GSAP + ScrollTrigger secara selektif |
| Styling | CSS tokens dan Tailwind CSS |
| State management | Svelte runes/context dan pure TypeScript state transitions |
| Content | Markdown/mdsvex 1.x, validated content registry |
| Toolchain | **Bun** (`bun.lock`), Vite 8, Node.js 24 LTS (fallback kompatibilitas) |
| Testing dan quality checks | Vitest, lightweight static build smoke verification (`bun run test:smoke` / `scripts/verify-build.py`), svelte-check/TypeScript, lint/format |
| CI/CD dan hosting | GitHub Actions dan GitHub Pages (rekomendasi MVP) |

Rekomendasi ini diperbarui mengikuti minat Akhdan untuk mengeksplorasi Svelte. SvelteKit menjadi jalur utama proof of concept, sedangkan Astro + Svelte islands/Threlte menjadi alternatif content-first. Perbandingan, arsitektur teknis detail, versi kompatibel, dan kriteria validasi tersedia dalam dokumen tech stack. Versi patch setiap dependency, komposisi akhir scene, performa pada perangkat, dan deployment domain akan divalidasi saat proof of concept/implementasi.

## 6. Dokumen proyek

| Dokumen | Isi dan fungsi |
| --- | --- |
| [docs/PROJECT_DECISIONS.md](docs/PROJECT_DECISIONS.md) | Rekap kronologis seluruh pembahasan, tiga putaran wawancara dan jawaban, keputusan terkonfirmasi, rekomendasi, serta hal yang masih terbuka. |
| `docs/internal/Personal Branding - GitHub Inventory.md` *(lokal, gitignored)* | Data diri, bukti kontribusi GitHub pribadi dan organisasi, skillset, positioning, hasil wawancara, dan crosscheck resume (disimpan lokal untuk privasi). |
| `docs/internal/Resume Crosscheck.md` *(lokal, gitignored)* | Rekonsiliasi resume dengan data wawancara dan GitHub, riwayat pekerjaan, pendidikan, metrik, proyek dan prestasi (disimpan lokal untuk privasi). |
| [docs/Website Concept and Design Direction.md](docs/Website%20Concept%20and%20Design%20Direction.md) | Brand concept, arsitektur informasi, draft copy, evaluasi tren 2026, pilihan konsep, design tokens, visitor journey, dan experience blueprint terpilih. |
| [docs/Website Tech Stack and Architecture.md](docs/Website%20Tech%20Stack%20and%20Architecture.md) | Rekomendasi framework dan graphics stack, architecture, struktur folder, hydration, performance budget, keamanan, testing, dan implementasi. |
| `docs/internal/Akhdan Musyaffa Firdaus-resume.pdf` *(lokal, gitignored)* | Resume tiga halaman November 2026 yang menjadi salah satu sumber data profesional (disimpan lokal untuk privasi). |

Urutan rujukan saat ada perbedaan data adalah konfirmasi langsung Akhdan yang terakhir, hasil crosscheck resume, bukti kontribusi GitHub, dan profil historis. Untuk desain dan teknologi, catat perubahan keputusan pada decision log dan perbarui dokumen spesifik terkait.

## 7. Tahapan implementasi & roadmap

### Milestone MVP (Selesai)

- **Foundation & bilingual routing:** SvelteKit 3 + Svelte 5 + TypeScript 6 (`@sveltejs/adapter-static`), design tokens hybrid, full bilingual (`/en` & `/id`), serta root `/` browser-language redirect.
- **3D Living System & fallback:** Scene arsitektur berlapis (Platform, Security, Workflow) dengan Threlte 8 / Three.js, layer selection, assemble/expand, serta fallback 2.5D/HTML untuk reduced-motion atau WebGL terbatas.
- **Interactive Engineering Lab:** Tiga skenario deterministik (`Ship a release`, `Connect devices`, `Automate a competition`) dengan state lokal dan data sintetis.
- **Content & halaman utama:** Home, Work + 3 studi kasus anonim dengan diagram konseptual, About, printable CV (`/[lang]/cv`), Journal (*Nodes & Narratives* dengan post awal EN/ID), dan Contact.

### Roadmap pasca-MVP

| Fase | Fokus | Status & Hasil |
| --- | --- | --- |
| **Fase 1** *(selesai)* | Launch Readiness & Production Hardening | Custom 404 (`+error.svelte`), Favicon (SVG + PNG) & static OG Image (1200×630), self-hosted fonts (`@fontsource`), ESLint + Prettier di CI, full Playwright E2E + bundle audit, arsip repo lama di `AkhdanFirdaus/old-akhdanfirdaus.github.io`, serta deploy live ke `https://akhdanfirdaus.github.io`. |
| **Fase 2** *(selesai)* | Content & Authoring Upgrade | Migrasi Journal ke Markdown/`mdsvex` (`src/lib/journal/entries/<slug>/{en,id}.md`) dengan `MdsvexArticleRepository`, validasi frontmatter, dan styling `.journal-prose`. Migrasi artikel lama Astro Cactus sengaja dilewati agar *Nodes & Narratives* tetap fokus pada tulisan engineering & cybersecurity baru. |
| **Fase 3** *(selesai)* | Flagship Evolusi | **Unified Interactive Lab** di `/[lang]/lab` (menggabungkan 3D interactive topology dengan Threlte 8 + GSAP camera focus + fallback 2D SVG dan simulator pipeline 2-arah; Homepage tetap 1 WebGL Canvas) serta Static-First Portfolio Guide (`⌘K` & tombol Guide di Header: Guided Audience Chooser + Grounded Local Q&A berbasis corpus publik `profile`, `work`, `lab`, `journal` tanpa backend/API key). |

Target Core Web Vitals: LCP ≤ 2,5 detik, INP ≤ 200 ms, CLS ≤ 0,1 pada persentil ke-75.
