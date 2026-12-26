# Akhdan Firdaus — Technical Stack & Architecture Decision

Dokumen rekomendasi teknis untuk konsep **Systems in Motion × Interactive Engineering Lab**, merujuk pada [Website Concept and Design Direction.md](Website%20Concept%20and%20Design%20Direction.md), bagian experience blueprint. Revisi Svelte-first pada 25 Desember 2026 mengikuti preferensi terbaru Akhdan untuk mengeksplorasi stack yang lebih baru, khususnya Svelte. Rekomendasi Astro + React/R3F sebelumnya tercatat secara historis di [PROJECT_DECISIONS.md](PROJECT_DECISIONS.md). SvelteKit menjadi pilihan utama untuk proof of concept; kompatibilitas dependency, ukuran bundle dan kinerja aktual menentukan keputusan implementasi final.

## 1. Keputusan utama

**Static-first SvelteKit 3 + Svelte 5 + Threlte 8/Three.js + TypeScript**, dengan CSS/Svelte transitions untuk micro-interactions dan GSAP untuk timeline motion yang lebih kompleks. Gunakan `@sveltejs/adapter-static` untuk deployment MVP.

Website ini merupakan kombinasi antara website konten publik (About, Work, Case Studies, Journal dan Contact) dengan komponen yang berperilaku seperti aplikasi (signature 3D dan Engineering Lab). SvelteKit menghasilkan HTML penuh dengan prerendering, melakukan hydration pada route interaktif, dan memungkinkan CSR dinonaktifkan pada route dengan konten murni statis apabila seluruh navigasi dan kontennya tetap dapat digunakan. Scene grafis dapat dimuat dinamis ketika komponen berada di browser dan kebutuhan interaksi tersedia. [SvelteKit static site generation](https://svelte.dev/docs/kit/adapter-static) · [SvelteKit page options](https://svelte.dev/docs/kit/page-options).

Akhdan ingin memperluas eksplorasi stack di luar teknologi yang sudah familiar. SvelteKit 3 resmi dirilis 1 Oktober 2026; Svelte 5 menyediakan runes untuk state dan derivasi yang reaktif, sedangkan Threlte menyediakan binding deklaratif Three.js untuk membangun scene dengan komponen Svelte. Satu framework dapat digunakan untuk UI situs, komponen 3D, case viewer, Lab dan navigasi lintas route. [SvelteKit 3 release](https://svelte.dev/blog/sveltekit-3-is-here) · [Svelte runes](https://svelte.dev/docs/svelte/what-are-runes) · [Threlte](https://threlte.xyz/).

## 2. Stack yang direkomendasikan

| Lapisan | Teknologi | Alasan | Status |
| --- | --- | --- | --- |
| Website / prerender | **SvelteKit 3** + `@sveltejs/adapter-static` | HTML untuk konten publik, file-based routes, route-level code-splitting dan hydration. | Inti |
| Bahasa | **TypeScript 6** strict | Tipe untuk project content, scene layer, link navigation, demo states, dan model data; memenuhi minimum SvelteKit 3. | Inti |
| Interactive UI | **Svelte 5** (`$state`, `$derived`, `$effect` dan context) | Komponen reaktif untuk layer picker, case viewer, Lab dan navigation. | Inti |
| 3D engine | **Three.js** + **@threlte/core 8** | Scene deklaratif dengan komponen Svelte, reuse scene parts, event interactivity dan on-demand rendering. | Inti 3D |
| 3D helpers | `@threlte/extras` yang kompatibel | Import helper khusus yang dibutuhkan seperti interactivity, controls atau asset loading. | Selektif |
| 3D modeling | Procedural geometry dengan Three.js; **Blender → GLB/glTF** jika butuh model yang lebih artistik | Model system layers dapat dibuat dari geometric primitives; asset tambahan dapat versi dan dioptimalkan secara lokal. | Inti untuk scene; Blender opsional |
| Motion | **CSS/Svelte transitions** + **GSAP/ScrollTrigger** | CSS/Svelte untuk feedback UI; GSAP timeline untuk assembly, kamera dan scroll-driven storytelling. Cleanup melalui `gsap.context()` dan lifecycle Svelte. | Inti motion; ScrollTrigger jika diperlukan |
| Styling | CSS custom properties + **Tailwind CSS** via `@tailwindcss/vite` | Token warna, ruang, typografi dan responsive; CSS khusus scene dan layout yang memerlukan fine control. | Inti styling |
| State | Svelte 5 runes + context; pure TypeScript transitions untuk Lab | Layer, selected project, scenario, status, dan handoff antar-route menggunakan state lokal/context atau URL parameters. | Inti |
| Content | **Markdown/mdsvex 1.x** + validated content registry | Case studies dan Journal dikelola sebagai berkas terstruktur dengan schema frontmatter yang divalidasi pada build. | Inti |
| Image & fonts | `@sveltejs/enhanced-img` bila sesuai + poster WebP/AVIF, font WOFF2 lokal | Pengoptimalan gambar statis dan fallback renderer dengan space yang telah dialokasikan. | Inti |
| Runtime build | **Bun** (`bun.lock`), Vite 8, dengan **Node.js 24 LTS** tersedia sebagai fallback kompatibilitas | Bun mempercepat instalasi dan eksekusi script; Node 24 memenuhi minimum SvelteKit 3. SvelteKit 3 juga memerlukan Vite ≥8.0.12, Svelte ≥5.57.1 dan vite-plugin-svelte 7. | Inti |
| SEO & publishing | `<svelte:head>`, canonical URLs, OpenGraph, sitemap/RSS lewat prerendered endpoints atau generated files | Work/Journal dapat diindeks dan dibagikan per halaman, termasuk migrasi URL sebelumnya. | Inti |
| Testing | **Vitest** untuk logic; **Playwright** untuk flow browser; `svelte-check`, lint/formatting | Validasi state, interaksi, jalur fallback, dan responsivitas. | Quality gates |
| CI/CD & hosting | **GitHub Actions + GitHub Pages** | Static deployment pada domain GitHub existing, mudah dihubungkan dengan versi repositori dan custom domain bila dipilih. | Inti MVP |
| AI portfolio guide | API/backend server-side terpisah dengan sumber publik yang dikurasi | Tambahan di fase berikutnya setelah konten dan interaksi utama matang. | Opsional |

Sumber primer: [SvelteKit v3 minimum dependencies](https://svelte.dev/docs/kit/migrating-to-sveltekit-3), [SvelteKit static adapter](https://svelte.dev/docs/kit/adapter-static), [Threlte introduction](https://threlte.xyz/docs/learn/getting-started/introduction/), [Threlte installation](https://threlte.xyz/docs/learn/getting-started/installation/), [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/), [Tailwind untuk SvelteKit](https://tailwindcss.com/docs/installation/framework-guides/sveltekit), [Svelte — mdsvex add-on](https://svelte.dev/docs/cli/mdsvex), [mdsvex 1.0 release overview](https://svelte.dev/blog/whats-new-in-svelte-december-2026), [enhanced-img](https://svelte.dev/docs/cli/enhanced-img), [Node.js releases](https://nodejs.org/en/about/previous-releases).

## 3. Evaluasi opsi framework website

| Kriteria | SvelteKit 3 + Svelte 5 (rekomendasi) | Astro + Svelte islands (alternatif kuat) | Astro + React / R3F (rekomendasi historis) |
| --- | --- | --- | --- |
| Halaman publik, SEO, dan share link | Prerender HTML penuh dan per-route metadata; adapter-static. | Static HTML dan Content Collections. | Static HTML dan Content Collections. |
| Scene 3D dan Lab | Threlte + satu komponen Svelte untuk shell, state dan scene; reusable di semua route. | Threlte di Svelte islands; hydration per komponen dan komunikasi antar-island bila perlu. | React/R3F di React islands. |
| Performa | Code splitting per route, lazy scene; CSR dapat dinonaktifkan untuk halaman yang sepenuhnya statis. | Keunggulan selective hydration di halaman yang sangat berorientasi konten. | Selective hydration dengan runtime React pada island interaktif. |
| Pengelolaan Journal dan project | Markdown/mdsvex + validated registry dan explicit prerender entries. | Built-in Content Collections dan MDX. | Built-in Content Collections dan MDX. |
| Pemeliharaan UI / state | Satu framework Svelte untuk seluruh UI, routing, komponen, scene dan Lab. | Astro template untuk site/content dan Svelte untuk pengalaman interaktif. | Astro template untuk site/content dan React untuk interaksi. |
| Tujuan eksplorasi | Paling sesuai dengan minat belajar Svelte dan membangun aplikasi SvelteKit secara utuh. | Fokus belajar Svelte sambil mempertahankan arsitektur Astro yang familiar. | Sesuai pengalaman lama; sebelumnya menjadi rekomendasi sebelum preferensi baru. |
| Hosting | GitHub Pages dengan static adapter; adapter lain saat kebutuhan server muncul. | GitHub Pages (static build). | GitHub Pages (static build). |

SvelteKit 3 diprioritaskan untuk proof of concept karena Akhdan ingin mengeksplorasi Svelte secara lebih menyeluruh dan website memiliki beberapa pengalaman lintas route yang berpotensi berbagi state. Astro + Svelte juga merupakan konfigurasi valid: integrasi resmi `@astrojs/svelte` mendukung Svelte 5. Alternatif ini paling menarik apabila kebutuhan pengelolaan konten meningkat dan hasil profiling menunjukkan keuntungan selective hydration. Kinerja 3D sendiri dominan dipengaruhi scene (geometry, GPU, material, DPR, post-processing dan scheduling) sehingga keuntungan framework harus diukur pada hasil build, bukan diasumsikan hanya dari pemilihan framework. [Astro Svelte integration](https://docs.astro.build/en/guides/integrations-guide/svelte/) · [Astro islands](https://docs.astro.build/en/concepts/islands/) · [SvelteKit project types](https://svelte.dev/docs/kit/project-types).

## 4. Pilihan stack 3D dan motion

### Three.js + Threlte — pilihan utama

Komponen `<Canvas>` ditempatkan pada `SystemExperience.svelte`. Di dalamnya `ArchitectureScene.svelte`, `SystemLayer.svelte`, `DataPath.svelte`, `CameraRig.svelte`, dan `SceneLighting.svelte` menyusun scene dengan komponen `<T>` dari Threlte untuk Three.js mesh, geometry, material dan transforms. Kontrol HTML berada di luar canvas dan berbagi state dengan scene, dapat digunakan via keyboard/touch, dan menampilkan informasi layer terpilih. Threlte menyediakan context untuk scene, renderer dan kamera. [Threlte App Structure](https://threlte.xyz/docs/learn/basics/app-structure/).

Threlte 8 dibangun untuk Svelte 5; `@threlte/core` 8.7.0 ditemukan pada daftar release saat penelaahan ini. Pilih versi stable dan verifikasi peer dependency Three.js serta extras terhadap SvelteKit 3/Vite 8 ketika inisialisasi. [Threlte releases](https://github.com/threlte/threlte/releases). Gunakan WebGL2 renderer default untuk MVP, dengan static/CSS fallback. Three.js juga menyediakan WebGPURenderer dengan WebGL2 fallback; WebGPU dan TSL dapat menjadi eksplorasi terpisah apabila scene memerlukan feature atau compute yang lebih maju. [Three.js WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer.html) · [WebGPURenderer](https://threejs.org/manual/pages/webgpurenderer).

### Cara mengimplementasikan living architecture

| Visual atau interaksi | Teknologi dan pendekatan |
| --- | --- |
| Exploded/assembled model layer | Svelte scene graph dengan `<T.Group>`, geometry sederhana, typed layer IDs, transforms pada posisi dan rotasi objek. |
| Model select Platform / Security / Workflow | Button HTML dan `$state` untuk selected layer; `interactivity` dari `@threlte/extras` untuk mesh events jika dibutuhkan. |
| Transisi layer | GSAP tween terhadap refs posisi/rotasi dan material; `invalidate()` selama tween untuk demand rendering. |
| Data paths | Line/curve geometries, highlight material, dan node movement terbatas. Gunakan shared geometries dan materials bila memungkinkan. |
| Camera | Posisi tetap pada awal layar dengan targets per layer, transisi pendek, dan kontrol yang konsisten jika rotasi diperlukan. |
| Scroll storytelling | GSAP ScrollTrigger atau CSS native untuk reveal ringan; timeline scene dikaitkan dengan posisi scroll menggunakan native scrolling. Gunakan `gsap.matchMedia()` untuk layout dan reduced motion. |
| Placeholder / fallback | Poster statis atau CSS 2.5D yang menunjukkan tiga layer, dengan layer buttons dan teks yang tetap berfungsi. |

Threlte menyediakan `renderMode="on-demand"` (default) dan `invalidate()` dari `useThrelte()` untuk merender saat scene perlu diperbarui. Animasi imperatif dapat memicu invalidation selama transition, dengan `useTask` dan `autoInvalidate: false` jika diperlukan. GSAP timeline adalah pemilik transisi scene; `$state` menggambarkan pemilihan layer dan endpoint animasi, bukan posisi setiap frame. GSAP context dan timeline direvert ketika component unmount. [Threlte render modes](https://threlte.xyz/docs/learn/basics/render-modes/) · [GSAP — matchMedia](https://gsap.com/docs/v3/GSAP/gsap.matchMedia%28%29/) · [GSAP context cleanup](https://www.gsap.com/docs/v3/GSAP/gsap.context%28%29/) · [Svelte lifecycle](https://svelte.dev/docs/svelte/lifecycle-hooks).

### Blender dan Spline

- **Three.js primitives:** diprioritaskan untuk object generik yang mempunyai makna struktural seperti slab, nodes, jalur dan gateway. Geometry sederhana mudah dimodifikasi dan tidak bergantung pada file modeling kompleks.
- **Blender + GLB/glTF:** pilihan jika dibutuhkan objek yang lebih khas seperti perangkat monitoring konseptual, sculpture atau model lebih detail. Ekspor model low-poly, simpan source `.blend` berdasarkan kebutuhan kerja, dan final asset `.glb` yang dioptimalkan. [Blender glTF export](https://docs.blender.org/manual/en/dev/addons/scene_gltf2.html) · [Three.js GLTFLoader](https://threejs.org/docs/pages/GLTFLoader.html).
- **Spline:** pilihan eksplorasi dan rapid prototyping 3D melalui editor visual. Code export memiliki beragam target, termasuk Vanilla JS yang dapat diintegrasikan ke Svelte, dengan detail animasi/event dan opsi self-hosted bergantung pada jenis export serta plan. Self-hosted penuh disebut tersedia pada Enterprise plan di dokumentasi saat ini. Scene Threlte memungkinkan integrasi state, source code scene dan kontrol performa di dalam codebase Svelte. [Spline code export](https://docs.spline.design/exporting-your-scene/web/exporting-as-code) · [Spline self-hosted project](https://docs.spline.design/exporting-your-scene/web/exporting-as-self-hosted-project).

Game engine seperti Phaser, PlayCanvas, atau fisika tambahan menjadi kandidat tersendiri jika sebuah route `/explore` kelak memerlukan dunia yang dapat dimainkan, collision atau camera movement yang kompleks. Threlte juga menyediakan paket `@threlte/rapier` untuk fisika jika diperlukan. Engineering Lab awal memiliki alur diskret dan interaksi berbasis browser sehingga state machine TypeScript serta komponen Svelte mencukupi.

## 5. Arsitektur aplikasi

```mermaid
flowchart TD
  C[Validated content registry<br/>Markdown / mdsvex] --> A[SvelteKit prerender<br/>Static HTML, CSS, metadata]
  A --> H[Home / Work / About / Journal]
  A --> L[Lab page and Svelte UI]
  H --> S[SystemExperience<br/>HTML controls + Svelte]
  S --> P[Static poster / CSS fallback]
  S --> W[Lazy Three.js / Threlte Canvas]
  S --> NS[Shared interface state]
  L --> NS
  L --> R[Lab simulator<br/>Typed transitions + scenario definitions]
  NS --> Q[Case viewer and relevant lab selection]
  A --> D[GitHub Pages via Actions]
```

**Lapisan konten:** SvelteKit prerender dan Markdown/mdsvex menghasilkan halaman publik bilingual (`/en/...` dan `/id/...`, dengan root `/` melakukan redirect bahasa browser ke `/en` atau `/id`) serta data terstruktur yang dapat diberikan sebagai props pada komponen Svelte. HTML yang dihasilkan memuat identity, title, metrics, case summaries dan CTA. Informasi publik penting selalu berada di HTML.

**Lapisan pengalaman visual:** `SystemExperience.svelte` menjadi shell Svelte berisi poster, layer picker, status/deskripsi dan CTA. Scene Threlte dimuat lewat dynamic import setelah `onMount`, setelah shell siap dan kondisi perangkat memungkinkan. Svelte `onMount` berjalan pada client, sehingga halaman dapat dirender sebagai HTML penuh pada SSR/prerender. Gunakan `svelte:boundary` dan penanganan kegagalan init/context lost untuk mengembalikan poster/CSS fallback. [Svelte lifecycle](https://svelte.dev/docs/svelte/lifecycle-hooks) · [Svelte boundary](https://svelte.dev/tutorial/svelte/svelte-boundary).

**Lapisan shared state:** `$state` dan `$derived` menangani local UI, sedangkan pure TypeScript function menangani state transitions simulator. Handoff hero → Work → Lab dapat memakai context yang dibuat per app/layout atau parameter URL/hash untuk deep links. Hindari state mutable global pada server atau `load` side effect; gunakan state per instance/context sesuai [SvelteKit State management](https://svelte.dev/docs/kit/state-management). Scene renderer membaca state UI; data case berasal dari registry yang sama. Logic simulator terpisah dari WebGL sehingga dapat dites dengan Vitest tanpa GPU.

### Prerendering dan pembagian pemuatan client

| Component | Strategi pemuatan |
| --- | --- |
| Header, About, SEO, Work summaries, Journal | SvelteKit prerender HTML. Route sepenuhnya statis dapat memakai `csr = false` bila seluruh kontrol tetap dapat digunakan; navigasi dari halaman tersebut menjadi native full-page. |
| SystemExperience (hero) | Poster, layer labels dan CTA ada pada initial HTML. Svelte shell dihydrate; WebGL/Threlte Canvas diimpor dinamis setelah client mount dan kesiapan perangkat. |
| Scene model | Lazy import dan preload selektif untuk pengguna yang mencoba scene. Load setelah initial content; WebGL2 support check, error boundary, fallback, dan reduced motion. |
| Case viewer di bawah hero | Static overview dengan Svelte state untuk switch detail. Bagian visual kompleks dapat diimpor ketika mendekati viewport. |
| Lab preview / halaman Lab | Route-scoped dynamic import, preview dimuat bila dibuka atau mendekati viewport. Link ke karya nyata tersedia sebagai HTML. |
| Journal | Markdown/mdsvex di-prerender; route yang berisi demo khusus tetap mengaktifkan CSR dan lazy mount komponen browser. |

Pengaturan dasar adalah `export const prerender = true` pada root layout, SSR tetap aktif, dan `adapter-static` memverifikasi seluruh route. [SvelteKit page options](https://svelte.dev/docs/kit/page-options) · [SvelteKit static adapter](https://svelte.dev/docs/kit/adapter-static).

## 6. Struktur proyek yang diusulkan

Struktur berikut menerapkan **tactical Domain-Driven Design (DDD)** berbasis *vertical slice* per domain bisnis (`work`, `journal`, `lab`, `architecture`) dengan pola folder yang konsisten (`entities/`, `repositories/`, `use-cases/`, `adapters/`, `ui/`, dan `index.ts`). Konsistensi pola ini memudahkan navigasi dan ekspansi, sambil tetap menjaga implementasi di dalamnya sesederhana mungkin tanpa boilerplate berlebihan.

```text
src/
  routes/                              # Layer routing & komposisi tipis (SvelteKit)
    +layout.svelte                     # Shell global (header, footer, default SEO)
    +layout.ts                         # Opsi prerender dan trailingSlash
    +page.svelte                       # Home (mengomposisikan public API tiap domain)
    about/+page.svelte
    work/
      +page.svelte
      [slug]/+page.svelte
      [slug]/+page.ts                  # entries() & load lewat use-case $lib/work
    lab/+page.svelte
    journal/
      +page.svelte
      [slug]/+page.svelte
      [slug]/+page.ts                  # entries() & load lewat use-case $lib/journal
    sitemap.xml/+server.ts
    rss.xml/+server.ts

  lib/
    work/                              # Bounded Context: Portfolio & Case Studies
      index.ts                         # Public API & composition root (wiring DI ringan)
      entities/
        case-study.ts                  # Model CaseStudy & validasi invariant
      repositories/
        case-study-repository.ts       # Kontrak interface CaseStudyRepository
      use-cases/
        list-case-studies.ts           # Use-case murni (menerima repo via DI)
        get-case-study.ts
      adapters/
        mdsvex-case-repository.ts      # Implementasi repo berbasis import.meta.glob
      entries/                         # Sumber konten Markdown/mdsvex
      ui/
        CaseViewer.svelte
        WorkSummarySection.svelte

    journal/                           # Bounded Context: Nodes & Narratives
      index.ts                         # Public API & composition root domain
      entities/
        article.ts                     # Model Article & validasi invariant
      repositories/
        article-repository.ts          # Kontrak interface ArticleRepository
      use-cases/
        list-articles.ts
        get-article.ts
      adapters/
        mdsvex-article-repository.ts   # Implementasi repo berbasis Markdown/mdsvex
      entries/                         # Sumber konten artikel

    lab/                               # Bounded Context: Interactive Engineering Lab
      index.ts                         # Public API & composition root domain
      entities/
        simulation.ts                  # SimulationStatus, Scenario, StageResult, aturan transisi
      repositories/
        scenario-repository.ts         # Kontrak interface ScenarioRepository
      use-cases/
        run-simulation.ts              # Orkestrasi transisi state murni
        run-simulation.test.ts         # Unit test Vitest (dengan fake/in-memory repo)
      adapters/
        static-scenario-repository.ts  # Implementasi repo data skenario sintetis
      ui/
        EngineeringLab.svelte
        Pipeline.svelte
        ScenarioSelector.svelte
        SimulationResult.svelte

    architecture/                      # Bounded Context: Living Architecture (Hero 3D)
      index.ts                         # Public API domain (tidak mengekspor chunk scene)
      entities/
        system-layer.ts                # LayerId, LayerSpec, konstanta target kamera
      use-cases/
        select-layer.ts                # Aturan perpindahan layer & state Svelte 5 runes
      adapters/
        gsap-motion.ts                 # Adapter GSAP tween & cleanup
      ui/
        SystemExperience.svelte        # Kontrol HTML, poster/CSS fallback, trigger lazy-load
        scene/                         # Lazy chunk WebGL/Threlte terisolasi
          ArchitectureCanvas.svelte
          ArchitectureScene.svelte
          SystemLayer.svelte
          DataPath.svelte
          CameraRig.svelte
          SceneLighting.svelte

    shared/                            # Cross-cutting minimal (bukan penampung util generik)
      ui/                              # Header, Footer, SeoHead, ActionLink
      styles/tokens.css                # Design tokens (warna, ruang, tipografi)
      assets/                          # Gambar statis & font WOFF2 lokal

  app.css
static/
  models/                              # GLB teroptimasi jika dipakai
  robots.txt
vite.config.ts                         # SvelteKit 3, adapter-static, Tailwind, mdsvex
.github/workflows/
  ci.yml
  deploy.yml
```

Struktur di atas merupakan rencana arsitektur, bukan folder atau kode yang sudah dibuat.

### Prinsip Tactical DDD yang Ringkas (konsisten tanpa overengineering)

- **Pola seragam per domain (*bounded context*)**: Setiap domain menggunakan slot peran yang konsisten (`entities/`, `repositories/`, `use-cases/`, `adapters/`, `ui/`, `index.ts`). Folder yang belum dibutuhkan pada suatu domain tidak perlu dibuat kosong (misalnya `architecture` tidak memerlukan `repositories/` jika definisi layer statis).
- **Wiring & DI ringan tanpa framework berat**: Gunakan *manual dependency injection* lewat constructor atau factory function yang dirangkai di `index.ts` tiap domain (sebagai *composition root* lokal). Tidak perlu library DI berbasis decorator/reflection; cukup dengan injeksi sederhana, `use-cases/` sudah mudah dites memakai *in-memory repository* dan adapter mudah diganti (misalnya dari Markdown ke CMS/API).
- **Barrel file (`index.ts`) sebagai batas Public API**: Konsumen luar (`routes/` atau domain lain) hanya mengimpor dari `$lib/<domain>`, bukan menjangkau internal `adapters/` atau `repositories/`. Gunakan *named exports* eksplisit (hindari `export *`) agar tree-shaking Vite tetap optimal—dan khusus `architecture/index.ts`, jangan mengekspor `ui/scene/` agar bundle 3D tetap *lazy-loaded*.
- **Implementasi sesederhana mungkin**: Gunakan tipe TypeScript dan fungsi murni untuk `entities/` dan `use-cases/`; pakai `class` hanya ketika benar-benar membantu implementasi kontrak `repositories/` atau enkapsulasi state. Hindari DTO/mapper berlapis yang hanya menyalin properti identik (*pass-through boilerplate*).
- **Arah dependensi ketat (*Dependency Inversion*)**: `routes/` & `ui/` → `use-cases/` → `entities/` & `repositories/` (kontrak) ← `adapters/` (implementasi). Antar-domain tidak saling mengimpor internal; relasi lintas domain cukup menggunakan referensi ringan seperti `slug`, `relatedDemo`, atau parameter URL.

### Prinsip SonarQube untuk Readability & Maintainability

- **Cognitive Complexity rendah**: Tulis use-case, aturan entity, dan blok reaktif secara datar menggunakan *early return* / *guard clauses*; hindari percabangan bersarang dalam (`if`/`else` > 2 tingkat). Pecah logika bercabang menjadi fungsi murni kecil yang mudah dibaca dari atas ke bawah.
- **Single Responsibility & ukuran modul ringkas**: Satu file/use-case menangani satu aksi bisnis yang jelas (`list-case-studies.ts`, `run-simulation.ts`). `routes/` hanya mengomposisikan halaman dan memanggil use-case; hindari komponen monolitik maupun file generik seperti `utils.ts` atau `helpers.ts`.
- **Bebas duplikasi tanpa abstraksi prematur**: Pertahankan satu sumber kebenaran (*single source of truth*) per domain untuk skema entity, kontrak repository, dan spesifikasi layer. Hindari copy-paste logika validasi, namun jangan memaksakan *base class* atau abstraksi bersama antar-domain yang hanya kebetulan mirip.
- **Penamaan eksplisit (*Ubiquitous Language*) & tanpa *magic values***: Gunakan nama domain yang langsung menjelaskan maksud (`CaseStudyRepository`, `runSimulation`, `LayerId`) daripada nama samar (`handleData`, `item`, `flag`). Ganti string atau angka mentah dengan union types dan konstanta bertipe.
- **Bebas *dead code* & cleanup efek samping yang deterministik**: Pastikan tidak ada import, method, variabel, atau prop tak terpakai lewat lint, TypeScript strict, dan `svelte-check`. Efek samping—seperti timer simulator saat rerun/stop, `gsap.context()`, dan resource Three.js—harus selalu memiliki cleanup eksplisit agar state konsisten dan bebas kebocoran memori.

## 7. Target performa dan graceful degradation

Target berikut adalah budget awal untuk pengembangan, bukan angka performa yang sudah terbukti pada website. Gunakan throttling jaringan dan CPU, profiling GPU, serta perangkat desktop maupun mobile nyata untuk memvalidasi.

| Ukuran | Target / tujuannya |
| --- | --- |
| LCP | ≤ 2,5 detik pada persentil ke-75 perangkat mobile dan desktop. |
| INP | ≤ 200 ms pada persentil ke-75. |
| CLS | ≤ 0,1 pada persentil ke-75. |
| Initial HTML/CSS/JS (tanpa scene tambahan) | Target budget transfer terkompresi ≤ 150–200 KiB, poster hero yang dioptimalkan dan preload font kritis terukur secara terpisah. |
| Hero poster | Aim ≤ 150–250 KiB, dengan dimensi yang sesuai untuk viewport. |
| Paket 3D deferred (renderer, model dan assets) | Target awal sekitar 0,8–1,5 MiB transfer terkompresi; optimasi GLB, tekstur dan chunk bila melebihi. |
| Respons scene | Gerakan mulus pada perangkat yang ditargetkan, tanpa render loop aktif ketika diam. Turunkan pixel ratio atau kompleksitas bila performa nyata kurang. |

Tiga ambang LCP, INP, dan CLS berasal dari rekomendasi resmi [web.dev — Core Web Vitals](https://web.dev/articles/vitals). Budget file di atas adalah sasaran proyek yang akan ditinjau berdasarkan hasil proof of concept.

Praktik implementasi:

- Gunakan Threlte `renderMode="on-demand"` pada scene yang dapat berhenti, panggil `invalidate()` saat interaksi/animasi aktif, dan hentikan aktivitas saat scene off-screen atau tab tersembunyi.
- Hindari banyak context WebGL; gunakan satu Canvas pada hero di MVP. Lab memakai HTML/CSS dan diagram ringan sehingga tidak tergantung GPU.
- Mulai dengan jumlah mesh/material yang wajar, cahaya dan shadow yang sederhana, low-polygon geometry, reused objects/material, instancing jika pola pengulangan membutuhkannya, dan DPR adaptif. Efek post-processing ditambahkan setelah profiling.
- Jika memakai GLB, gunakan Draco atau Meshopt berdasarkan hasil perbandingan, KTX2 jika tekstur besar, serta pertimbangkan biaya pemrosesan decoder dibanding penghematan transfer. Three.js mendukung loader tersebut dalam GLTFLoader. [GLTFLoader](https://threejs.org/docs/pages/GLTFLoader.html).
- Sisakan dimensi canvas/poster dari awal untuk mencegah layout shift. Gunakan `@sveltejs/enhanced-img` atau asset build-time yang dioptimalkan untuk ukuran dan format yang sesuai viewport. [Svelte enhanced-img](https://svelte.dev/docs/cli/enhanced-img).
- Saat WebGL2 tidak tersedia atau context crash, ganti scene dengan visual poster/CSS 2.5D. Button layer, ringkasan, tautan proyek dan kontak tetap tersedia. Hormati `prefers-reduced-motion` dan sediakan akses keyboard/touch. [Svelte boundary](https://svelte.dev/tutorial/svelte/svelte-boundary) · [web.dev — reduced motion](https://web.dev/articles/prefers-reduced-motion).

## 8. Content management dan SEO

Untuk MVP, repo merupakan sumber utama konten. Simpan proyek dalam Markdown/mdsvex dan schema seperti `title`, `slug`, `summary`, `context`, `role`, `approach`, `outcome`, `stack`, `published`, `relatedDemo` dan `visual`. Gunakan `import.meta.glob` untuk registry dokumen serta validasi frontmatter pada build, misalnya dengan Zod atau validator typed sederhana sesuai kebutuhan. SvelteKit `entries()` menyediakan slug untuk prerender halaman dinamis, dan loading konten memisahkan data serializable dari module komponen mdsvex. Semua fakta pada landing page, kartu Work dan case study merujuk pada registry yang sama. Data internal personal branding dan identitas klien berada di luar source publik. [SvelteKit prerender options](https://svelte.dev/docs/kit/page-options).

Journal mempertahankan nama Nodes & Narratives. Portofolio lama menggunakan Markdown; konten terpilih dapat dimigrasikan dan URL lama seperti `/posts/...` dipertahankan atau diarahkan dengan halaman redirect statis yang sesuai, setelah jalur lama ditinjau. Gunakan mdsvex untuk Markdown yang memuat komponen Svelte, serta Markdown biasa untuk tulisan yang hanya berupa konten. [Svelte CLI — mdsvex](https://svelte.dev/docs/cli/mdsvex).

Metadata per halaman mencakup title, description, canonical, OpenGraph, sitemap, RSS dan struktur heading yang jelas. Metadata ditetapkan melalui `<svelte:head>`; sitemap dan RSS dibuat sebagai prerendered `+server.ts` endpoints berdasarkan registry yang tervalidasi. Contact dan About selalu memiliki URL atau anchor yang dapat diakses secara langsung. [SvelteKit prerender endpoints](https://svelte.dev/docs/kit/page-options).

## 9. CI/CD, keamanan dan maintenance

### Deployment awal

Gunakan **GitHub Pages + GitHub Actions**, karena domain `akhdanfirdaus.github.io` sudah ada dan MVP berisi halaman statis serta demo client-side. `@sveltejs/adapter-static` menghasilkan folder `build/` secara default dan workflow mengunggah artefak yang telah lolos verifikasi. Situs special-name `<username>.github.io` menggunakan root site tanpa base subdirectory. Atur `trailingSlash: 'always'` jika dibutuhkan host, canonical/public origin `https://akhdanfirdaus.github.io` setelah domain dikonfirmasi, serta custom 404 untuk host statis. Route konten di-prerender dengan `entries()` yang tervalidasi. [SvelteKit adapter-static — GitHub Pages](https://svelte.dev/docs/kit/adapter-static).

Rancang workflow PR dan main:

1. Install dengan pinned Node LTS dan pnpm lockfile.
2. Jalankan lint/format check, `svelte-check`, TypeScript dan build.
3. Unit test pada state machine dan simulasi murni (pass/blocked/rerun).
4. Playwright smoke tests pada navigasi, case selection, demo controls, mobile layout, reduced-motion dan fallback scene; tentukan browser yang relevan sebagai target. [Vitest](https://vitest.dev/guide/) · [Playwright](https://playwright.dev/docs/intro).
5. Ukur ukuran build dan jalankan performance checks untuk Home dengan scene deferred dan route Work/Journal.
6. Deploy versi dari branch utama melalui workflow GitHub Pages setelah checks selesai.

### Scope keamanan

- Build output hanya memuat konten yang telah dipilih untuk publik; resume privat lengkap, metrik internal lain, gambar sensitif dan credentials tetap di luar folder `static/` dan Markdown publik.
- Tidak ada API key rahasia yang tertanam dalam frontend. Lab menggunakan data sintetis dan state lokal.
- Pin versi dependency dengan lockfile, gunakan Dependabot atau dependency review terjadwal, serta tinjau perubahan besar pada Svelte/SvelteKit/Vite/Three.js/Threlte sebagai satu kelompok kompatibilitas. Release 3D harus diuji kembali pada perangkat target.
- Modul feature, content, motion, dan scene memiliki tanggung jawab masing-masing. GSAP context digunakan dengan cleanup lifecycle Svelte; disposal resource Three.js/Threlte dan pembatalan timer simulator menjadi bagian implementasi.

### Backend bila diperlukan

MVP memanfaatkan link profesional untuk kontak. Jika kelak dibutuhkan contact form atau AI Portfolio Guide generatif, backend dapat ditambahkan terpisah atau memakai SvelteKit server route pada adapter/host yang mendukung runtime. AI Guide menggunakan corpus publik yang terkurasi, source links, rate limiting, validasi input, transparansi, serta jalur kontak biasa. Penyedia hosting dinamis, database dan model AI baru dipilih ketika scope fitur tersebut ditetapkan. [SvelteKit — Project types](https://svelte.dev/docs/kit/project-types).

## 10. Urutan implementasi yang direkomendasikan

1. **Foundation:** SvelteKit 3 + Svelte 5 + TypeScript 6, static adapter, tokens, layout responsif, registry konten, meta dan navigasi; homepage static-first dengan poster.
2. **3D proof of concept:** Threlte 8/Three.js satu scene architecture dengan tiga layer dan assembly/expand; validasi dependency compatibility, renderer, model size, fallback, pointer/keyboard input, motion dan budget GPU pada mobile.
3. **Interactive Lab:** simulator berbasis state yang bisa diuji, tiga skenario synthetic (release, IoT, competition), handoff ke case study.
4. **Motion polish:** timeline GSAP pada hero dan transisi terpilih, test reduced motion, offscreen idle dan responsivitas. Ukur ulang performance.
5. **Content & launch:** migrasi case studies dan artikel yang telah disetujui, sediakan share metadata, kontak, CV bila siap, jalankan CI/CD ke deployment yang dipilih.
6. **Evolution:** eksplorasi scene spatial yang lebih lengkap atau AI Guide hanya berdasarkan scope berikutnya.

Rekomendasi Svelte-first dikembangkan berdasarkan minat eksplorasi Akhdan, kebutuhan visual/interaksi yang telah dirancang dan prioritas performance serta maintenance. Proof of concept menguji SvelteKit 3, Svelte 5, Vite 8, Threlte 8, Three.js, scene 3D, prerendering, loading asset, serta integrasi konten. Astro + Svelte/Threlte tetap menjadi alternatif apabila kebutuhan content-first menjadi lebih dominan atau profiling menunjukkan manfaat selective hydration. Pilihan final dikonfirmasi berdasarkan hasil proof of concept dan preferensi pengembangan Akhdan.
