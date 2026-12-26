<script lang="ts">
	import { getPublicProfile } from '$lib/content/registry';
	import type { Locale } from '$lib/content/schema';
	import { getDictionary, localizePath } from '$lib/i18n';

	let { lang }: { lang: Locale } = $props();

	let dict = $derived(getDictionary(lang));
	const profile = getPublicProfile();
</script>

<section
	class="surface-reading py-16 md:py-22"
	aria-labelledby="about-preview-heading"
>
	<div class="container-page space-y-10">
		<div class="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
			<div class="space-y-5">
				<div class="space-y-2">
					<p class="font-mono-label text-[var(--accent-reading)]">{dict.about.eyebrow}</p>
					<h2
						id="about-preview-heading"
						class="text-2xl font-semibold tracking-tight text-[var(--ink-primary)] md:text-3xl"
					>
						{dict.about.title}
					</h2>
				</div>

				<p class="max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)]">
					{dict.about.intro}
				</p>

				<div class="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-5 space-y-2.5">
					<div class="flex flex-wrap items-center gap-2">
						<span
							class="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--accent-reading-soft)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--accent-reading)]"
						>
							{dict.about.researchBadge}
						</span>
						<span class="font-mono text-[11px] text-[var(--ink-muted)]">
							{profile.researchSummary.period[lang]}
						</span>
					</div>
					<h3 class="text-base font-semibold text-[var(--ink-primary)]">
						{profile.researchSummary.title[lang]}
					</h3>
					<p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
						{profile.researchSummary.overview[lang]}
					</p>
				</div>

				<div class="flex flex-wrap items-center gap-3 pt-1">
					<a
						href={localizePath(lang, 'about')}
						class="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-teal)] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-teal-hover)]"
					>
						<span>{dict.about.viewProfile}</span>
						<svg class="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
							<path
								d="M3.5 8H12.5M8.5 4L12.5 8L8.5 12"
								stroke="currentColor"
								stroke-width="1.5"
								stroke-linecap="round"
								stroke-linejoin="round"
							/>
						</svg>
					</a>
					<a
						href={localizePath(lang, 'cv')}
						class="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] px-4 py-2.5 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-reading)] hover:text-[var(--accent-reading)]"
					>
						<span>{dict.about.viewCv}</span>
					</a>
				</div>
			</div>

			<div class="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6">
				<h3 class="font-mono-label text-[var(--ink-muted)]">{dict.impact.timelineTitle}</h3>
				<ol class="mt-5 space-y-5 border-l border-[var(--border-subtle)] pl-5">
					{#each profile.milestones as item (item.id)}
						<li class="relative">
							<span
								class="absolute top-1.5 -left-[1.5625rem] h-2.5 w-2.5 rounded-full border-2 border-[var(--surface-card)] bg-[var(--accent-reading)]"
								aria-hidden="true"
							></span>
							<p class="font-mono text-xs font-semibold text-[var(--accent-reading)]">
								{item.year}
							</p>
							<p class="mt-0.5 text-sm font-semibold text-[var(--ink-primary)]">
								{item.title[lang]}
							</p>
							<p class="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
								{item.description[lang]}
							</p>
						</li>
					{/each}
				</ol>
			</div>
		</div>
	</div>
</section>
