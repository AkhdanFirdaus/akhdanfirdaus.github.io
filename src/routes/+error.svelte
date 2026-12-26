<script lang="ts">
	import { page } from '$app/state';

	let lang = $derived<'en' | 'id'>(page.url.pathname.startsWith('/id') ? 'id' : 'en');
	let status = $derived(page.status);
	let isNotFound = $derived(status === 404);

	let copy = $derived(
		lang === 'id'
			? {
					eyebrow: isNotFound ? 'Halaman tidak ditemukan' : 'Terjadi gangguan',
					title: isNotFound
						? 'Rute ini tidak ada dalam sistem.'
						: 'Ada kendala saat memuat halaman ini.',
					description: isNotFound
						? 'Tautan yang Anda buka mungkin sudah dipindahkan, berubah nama, atau tidak pernah ada. Pilih salah satu jalur utama di bawah.'
						: (page.error?.message ??
							'Silakan kembali ke halaman utama atau jelajahi bagian lain.'),
					navLabel: 'Navigasi cepat',
					home: 'Beranda',
					work: 'Karya',
					lab: 'Lab',
					journal: 'Jurnal',
					backHome: 'Kembali ke beranda'
				}
			: {
					eyebrow: isNotFound ? 'Page not found' : 'Something went wrong',
					title: isNotFound
						? 'This route is not in the system.'
						: 'We hit a snag loading this page.',
					description: isNotFound
						? 'The link you followed may have moved, been renamed, or never existed. Jump back to one of the main paths below.'
						: (page.error?.message ?? 'Please return home or explore another section.'),
					navLabel: 'Quick navigation',
					home: 'Home',
					work: 'Work',
					lab: 'Lab',
					journal: 'Journal',
					backHome: 'Back to home'
				}
	);

	let links = $derived([
		{ href: `/${lang}`, label: copy.home, code: '01' },
		{ href: `/${lang}/work`, label: copy.work, code: '02' },
		{ href: `/${lang}/lab`, label: copy.lab, code: '03' },
		{ href: `/${lang}/journal`, label: copy.journal, code: '04' }
	]);
</script>

<svelte:head>
	<title>{status} · {copy.eyebrow} · Akhdan Firdaus</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<main
	class="surface-scene relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-20"
>
	<div class="pointer-events-none absolute inset-0 opacity-20" aria-hidden="true">
		<div
			class="h-full w-full"
			style="background-image: linear-gradient(to right, rgba(140, 225, 188, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(140, 225, 188, 0.14) 1px, transparent 1px); background-size: 60px 60px;"
		></div>
	</div>

	<div class="relative z-10 w-full max-w-2xl">
		<div
			class="rounded-[var(--radius-lg)] border border-[var(--border-on-dark)] bg-[var(--bg-forest-deep)]/75 p-8 backdrop-blur-sm sm:p-12"
		>
			<div class="inline-flex items-center gap-2.5">
				<span class="h-2 w-2 rounded-full bg-[var(--accent-copper)]" aria-hidden="true"></span>
				<span class="font-mono-label text-[var(--accent-mint)]">
					{copy.eyebrow}
				</span>
			</div>

			<p
				class="mt-6 font-mono text-6xl font-semibold tracking-tight text-[var(--accent-mint)] sm:text-7xl"
			>
				{status}
			</p>

			<h1 class="mt-4 text-2xl font-semibold tracking-tight text-[var(--ink-on-dark)] sm:text-3xl">
				{copy.title}
			</h1>

			<p class="mt-3 max-w-lg text-base leading-relaxed text-[var(--ink-on-dark-muted)]">
				{copy.description}
			</p>

			<div class="mt-8 flex flex-wrap items-center gap-3">
				<a
					href="/{lang}"
					class="rounded-full bg-[var(--accent-mint)] px-5 py-2.5 text-sm font-semibold text-[var(--bg-graphite)] transition-opacity hover:opacity-90"
				>
					{copy.backHome}
				</a>
				<a
					href="/{lang === 'id' ? 'en' : 'id'}"
					class="rounded-full border border-[var(--border-on-dark-strong)] px-4 py-2.5 font-mono text-xs tracking-wider text-[var(--ink-on-dark)] uppercase transition-colors hover:bg-white/5"
				>
					{lang === 'id' ? 'Switch to EN' : 'Beralih ke ID'}
				</a>
			</div>

			<nav aria-label={copy.navLabel} class="mt-10 border-t border-[var(--border-on-dark)] pt-6">
				<p class="font-mono-label text-[var(--ink-on-dark-muted)]">
					{copy.navLabel}
				</p>
				<ul class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
					{#each links as link (link.href)}
						<li>
							<a
								href={link.href}
								class="group flex flex-col rounded-[var(--radius-md)] border border-[var(--border-on-dark)] bg-[var(--bg-forest-elevated)]/40 px-4 py-3 transition-colors hover:border-[var(--border-on-dark-strong)] hover:bg-[var(--bg-forest-elevated)]"
							>
								<span class="font-mono text-[0.7rem] text-[var(--accent-mint)]/80">
									{link.code}
								</span>
								<span
									class="mt-1 text-sm font-medium text-[var(--ink-on-dark)] group-hover:text-[var(--accent-mint)]"
								>
									{link.label}
								</span>
							</a>
						</li>
					{/each}
				</ul>
			</nav>
		</div>
	</div>
</main>
