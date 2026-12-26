<script lang="ts">
	import { getPublicProfile } from '$lib/content/registry';
	import type { Locale } from '$lib/content/schema';
	import { getDictionary } from '$lib/i18n';

	let { lang }: { lang: Locale } = $props();

	let dict = $derived(getDictionary(lang));
	const profile = getPublicProfile();
</script>

<section
	class="surface-reading border-b border-[var(--border-subtle)] py-14 md:py-18"
	aria-labelledby="impact-heading"
>
	<div class="container-page space-y-8">
		<div class="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
			<div class="space-y-2">
				<p class="font-mono-label text-[var(--accent-reading)]">{dict.impact.eyebrow}</p>
				<h2
					id="impact-heading"
					class="text-2xl font-semibold tracking-tight text-[var(--ink-primary)] md:text-3xl"
				>
					{dict.impact.title}
				</h2>
			</div>
			<p class="max-w-md text-xs leading-relaxed text-[var(--ink-muted)] md:text-right">
				{dict.impact.scopeNote}
			</p>
		</div>

		<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
			{#each profile.impactMetrics as metric (metric.id)}
				<article
					class="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-5 shadow-xs"
				>
					<div class="space-y-2">
						<p class="font-mono text-3xl font-semibold tracking-tight text-[var(--accent-reading)] md:text-4xl">
							{metric.value}
						</p>
						<h3 class="text-sm font-semibold text-[var(--ink-primary)]">
							{metric.label[lang]}
						</h3>
					</div>
					<div class="mt-4 space-y-1.5 border-t border-[var(--border-subtle)] pt-3">
						<p class="font-mono text-[11px] font-medium text-[var(--ink-secondary)]">
							{metric.scope[lang]}
						</p>
						<p class="text-xs leading-relaxed text-[var(--ink-muted)]">
							{metric.context[lang]}
						</p>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>
