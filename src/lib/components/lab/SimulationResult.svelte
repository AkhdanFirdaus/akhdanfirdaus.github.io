<script lang="ts">
	import type { Locale } from '$lib/content/schema';
	import type { LabCondition } from '$lib/features/lab/scenarios';
	import type { SimulationStatus } from '$lib/features/lab/simulation';
	import { localizePath } from '$lib/i18n';

	let {
		lang,
		status,
		condition,
		relatedCaseSlug,
		relatedCaseLabel,
		statusLabels,
		resultHeading
	}: {
		lang: Locale;
		status: SimulationStatus;
		condition: LabCondition;
		relatedCaseSlug: string;
		relatedCaseLabel: string;
		statusLabels: {
			idle: string;
			running: string;
			passed: string;
			blocked: string;
		};
		resultHeading: string;
	} = $props();

	let toneClasses = $derived.by(() => {
		switch (status) {
			case 'passed':
				return 'border-[var(--accent-mint)]/50 bg-[var(--accent-mint-soft)]';
			case 'blocked':
				return 'border-[var(--accent-coral)]/60 bg-[var(--accent-coral-soft)]';
			case 'running':
				return 'border-[var(--accent-copper)]/50 bg-[var(--accent-copper-soft)]';
			default:
				return 'border-[var(--border-on-dark)] bg-[var(--bg-forest-deep)]/60';
		}
	});

	let statusTextColor = $derived.by(() => {
		switch (status) {
			case 'passed':
				return 'text-[var(--accent-mint)]';
			case 'blocked':
				return 'text-[var(--accent-coral)]';
			case 'running':
				return 'text-[var(--accent-copper)]';
			default:
				return 'text-[var(--ink-on-dark-muted)]';
		}
	});

	let statusLabel = $derived(statusLabels[status]);
</script>

<div
	class="rounded-xl border p-5 transition-colors duration-300 {toneClasses}"
	role="status"
	aria-live="polite"
	data-simulation-status={status}
>
	<div class="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
		<div class="space-y-1.5">
			<div class="flex flex-wrap items-center gap-2.5">
				<span class="font-mono-label text-[var(--ink-on-dark-muted)]">{resultHeading}</span>
				<span class="inline-flex items-center gap-1.5 font-mono text-xs font-medium {statusTextColor}">
					{#if status === 'passed'}
						<svg class="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
							<circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.5" />
							<path
								d="M5.2 8.2L7.1 10.1L10.8 6.2"
								stroke="currentColor"
								stroke-width="1.5"
								stroke-linecap="round"
								stroke-linejoin="round"
							/>
						</svg>
					{:else if status === 'blocked'}
						<svg class="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
							<path
								d="M8 2.2L14 13H2L8 2.2Z"
								stroke="currentColor"
								stroke-width="1.5"
								stroke-linejoin="round"
							/>
							<path
								d="M8 6.2V9.2M8 11.2V11.3"
								stroke="currentColor"
								stroke-width="1.5"
								stroke-linecap="round"
							/>
						</svg>
					{:else if status === 'running'}
						<span
							class="inline-block h-2.5 w-2.5 animate-pulse rounded-full bg-[var(--accent-copper)]"
							aria-hidden="true"
						></span>
					{:else}
						<span
							class="inline-block h-2.5 w-2.5 rounded-full border border-current opacity-70"
							aria-hidden="true"
						></span>
					{/if}
					<span>{statusLabel}</span>
				</span>
			</div>

			{#if status === 'passed' || status === 'blocked'}
				<h4 class="text-base font-semibold text-[var(--ink-on-dark)]">
					{condition.resultTitle[lang]}
				</h4>
				<p class="max-w-2xl text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
					{condition.resultMessage[lang]}
				</p>
			{:else if status === 'running'}
				<p class="max-w-2xl text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
					{condition.summary[lang]}
				</p>
			{:else}
				<p class="max-w-2xl text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
					{lang === 'id'
						? 'Pilih kondisi input lalu jalankan simulasi untuk melihat respons setiap gerbang pipeline.'
						: 'Select an input condition and run the simulation to inspect how each pipeline gate responds.'}
				</p>
			{/if}
		</div>

		<a
			href={localizePath(lang, `work/${relatedCaseSlug}`)}
			class="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border-on-dark-strong)] bg-[var(--bg-forest-deep)]/60 px-3.5 py-2 text-xs font-medium text-[var(--ink-on-dark)] transition-colors hover:border-[var(--accent-mint)] hover:text-[var(--accent-mint)]"
		>
			<span>{relatedCaseLabel}</span>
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
