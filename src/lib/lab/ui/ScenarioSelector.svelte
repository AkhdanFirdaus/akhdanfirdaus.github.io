<script lang="ts">
	import type { Locale } from '$lib/shared';
	import type { LabScenarioId } from '$lib/lab/entities/simulation';
	import { listScenarios } from '$lib/lab';

	let {
		lang,
		activeScenarioId,
		onSelect
	}: {
		lang: Locale;
		activeScenarioId: LabScenarioId;
		onSelect: (id: LabScenarioId) => void;
	} = $props();

	let scenarios = $derived(listScenarios());
</script>

<div
	class="flex flex-wrap gap-2"
	role="tablist"
	aria-label={lang === 'id' ? 'Pilih skenario lab' : 'Select lab scenario'}
>
	{#each scenarios as scenario (scenario.id)}
		<button
			type="button"
			role="tab"
			aria-selected={scenario.id === activeScenarioId}
			data-scenario-tab={scenario.id}
			onclick={() => onSelect(scenario.id)}
			class="group inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 {scenario.id ===
			activeScenarioId
				? 'border-[var(--accent-mint)] bg-[var(--accent-mint-soft)] text-[var(--accent-mint)] shadow-[0_0_0_1px_rgba(140,225,188,0.2)]'
				: 'border-[var(--border-on-dark)] bg-[var(--bg-forest-deep)]/60 text-[var(--ink-on-dark-muted)] hover:border-[var(--border-on-dark-strong)] hover:text-[var(--ink-on-dark)]'}"
		>
			<span
				class="h-1.5 w-1.5 rounded-full transition-colors {scenario.id === activeScenarioId
					? 'bg-[var(--accent-mint)]'
					: 'bg-[var(--ink-on-dark-muted)]/50 group-hover:bg-[var(--ink-on-dark)]'}"
				aria-hidden="true"
			></span>
			<span>{scenario.title[lang]}</span>
		</button>
	{/each}
</div>
