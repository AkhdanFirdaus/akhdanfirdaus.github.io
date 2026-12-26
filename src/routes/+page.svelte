<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';

	onMount(() => {
		const browserLang = (navigator.languages?.[0] ?? navigator.language ?? 'en').toLowerCase();
		const target = browserLang.startsWith('id') ? '/id' : '/en';
		goto(target, { replaceState: true });
	});
</script>

<svelte:head>
	<title>Akhdan Firdaus — Co-Founder &amp; COO · Software Engineer</title>
	<meta
		name="description"
		content="Building secure, reliable systems that simplify work. Choose English or Bahasa Indonesia."
	/>
	<link rel="alternate" hreflang="en" href="https://akhdanfirdaus.github.io/en" />
	<link rel="alternate" hreflang="id" href="https://akhdanfirdaus.github.io/id" />
	<link rel="alternate" hreflang="x-default" href="https://akhdanfirdaus.github.io/en" />
</svelte:head>

<main
	class="surface-scene flex min-h-screen flex-col items-center justify-center px-6 py-16 text-center"
>
	<div class="inline-flex items-center gap-2.5">
		<span class="h-2.5 w-2.5 rounded-full bg-[var(--accent-mint)]" aria-hidden="true"></span>
		<span class="text-lg font-semibold tracking-tight text-[var(--ink-on-dark)]">
			Akhdan Firdaus
		</span>
	</div>
	<p class="mt-3 max-w-md text-sm text-[var(--ink-on-dark-muted)]">
		Redirecting to your preferred language. Choose a language below if you are not redirected
		automatically.
	</p>
	<div class="mt-8 flex flex-wrap items-center justify-center gap-4">
		<a
			href="/en"
			hreflang="en"
			class="rounded-full bg-[var(--accent-mint)] px-5 py-2.5 text-sm font-semibold text-[var(--bg-graphite)] transition-opacity hover:opacity-90"
		>
			English (/en)
		</a>
		<a
			href="/id"
			hreflang="id"
			class="rounded-full border border-[var(--border-on-dark-strong)] px-5 py-2.5 text-sm font-medium text-[var(--ink-on-dark)] transition-colors hover:bg-white/5"
		>
			Bahasa Indonesia (/id)
		</a>
	</div>
</main>
