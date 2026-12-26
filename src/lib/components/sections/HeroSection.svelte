<script lang="ts">
	import SystemExperience from '$lib/components/experience/SystemExperience.svelte';
	import { getPublicProfile } from '$lib/content/registry';
	import type { Locale } from '$lib/content/schema';
	import { getDictionary, localizePath } from '$lib/i18n';

	let { lang }: { lang: Locale } = $props();

	let dict = $derived(getDictionary(lang));
	const profile = getPublicProfile();
</script>

<section class="surface-scene relative overflow-hidden border-b border-[var(--border-on-dark)]">
	<div
		class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(140,225,188,0.12),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(0,104,91,0.18),transparent_60%)]"
		aria-hidden="true"
	></div>

	<div class="container-page relative py-14 md:py-20 lg:py-24">
		<div class="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
			<div class="space-y-6">
				<div class="space-y-3">
					<p class="font-mono-label text-[var(--accent-mint)]">
						{profile.roleHeadline[lang]}
					</p>
					<p class="font-mono text-sm text-[var(--ink-on-dark-muted)]">
						{profile.fullName}
					</p>
					<h1 class="text-4xl font-semibold tracking-tight text-[var(--ink-on-dark)] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
						{dict.hero.headline}
					</h1>
				</div>

				<p class="max-w-xl text-base leading-relaxed text-[var(--ink-on-dark-muted)] md:text-lg">
					{dict.hero.subheadline}
				</p>

				<div class="flex flex-wrap items-center gap-3 pt-2">
					<a
						href="#selected-work"
						class="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-teal)] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-teal-hover)]"
					>
						<span>{dict.hero.primaryCta}</span>
						<svg class="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
							<path
								d="M8 3.5V12.5M4 8.5L8 12.5L12 8.5"
								stroke="currentColor"
								stroke-width="1.5"
								stroke-linecap="round"
								stroke-linejoin="round"
							/>
						</svg>
					</a>

					<a
						href={localizePath(lang, 'lab')}
						class="inline-flex items-center gap-2 rounded-lg border border-[var(--border-on-dark-strong)] bg-[var(--bg-forest-deep)]/50 px-5 py-3 text-sm font-semibold text-[var(--ink-on-dark)] transition-colors hover:border-[var(--accent-mint)] hover:text-[var(--accent-mint)]"
					>
						<span>{dict.hero.secondaryCta}</span>
					</a>

					<a
						href="#contact"
						class="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-[var(--ink-on-dark-muted)] transition-colors hover:text-[var(--accent-mint)]"
					>
						<span>{dict.nav.contact}</span>
						<svg class="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" aria-hidden="true">
							<path
								d="M3.5 8H12.5M8.5 4L12.5 8L8.5 12"
								stroke="currentColor"
								stroke-width="1.5"
								stroke-linecap="round"
								stroke-linejoin="round"
							/>
						</svg>
					</a>
				</div>
			</div>

			<div class="w-full">
				<SystemExperience {lang} />
			</div>
		</div>
	</div>
</section>
