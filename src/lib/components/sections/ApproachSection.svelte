<script lang="ts">
	import type { Locale } from '$lib/content/schema';
	import { getDictionary } from '$lib/i18n';

	let { lang }: { lang: Locale } = $props();

	let dict = $derived(getDictionary(lang));
</script>

<section
	class="surface-reading border-b border-[var(--border-subtle)] py-16 md:py-22"
	aria-labelledby="approach-heading"
>
	<div class="container-page space-y-10">
		<div class="max-w-2xl space-y-2">
			<p class="font-mono-label text-[var(--accent-reading)]">{dict.approach.eyebrow}</p>
			<h2
				id="approach-heading"
				class="text-2xl font-semibold tracking-tight text-[var(--ink-primary)] md:text-3xl"
			>
				{dict.approach.title}
			</h2>
		</div>

		<ol class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
			{#each dict.approach.steps as step, idx (step.id)}
				<li
					class="relative flex flex-col gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-5"
				>
					<div class="flex items-center justify-between">
						<span class="font-mono text-xs font-semibold text-[var(--accent-reading)]">
							{step.number}
						</span>
						{#if idx < dict.approach.steps.length - 1}
							<svg
								class="hidden h-4 w-4 text-[var(--border-strong)] lg:block"
								viewBox="0 0 16 16"
								fill="none"
								aria-hidden="true"
							>
								<path
									d="M3.5 8H12.5M8.5 4L12.5 8L8.5 12"
									stroke="currentColor"
									stroke-width="1.5"
									stroke-linecap="round"
									stroke-linejoin="round"
								/>
							</svg>
						{/if}
					</div>
					<h3 class="text-lg font-semibold text-[var(--ink-primary)]">{step.title}</h3>
					<p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
						{step.description}
					</p>
				</li>
			{/each}
		</ol>
	</div>
</section>
