<script lang="ts">
	import { onDestroy, onMount } from 'svelte';
	import { getDictionary, localizePath, type Locale } from '$lib/shared';
	import {
		getActiveCondition,
		resetSimulationState,
		selectConditionState,
		type LabScenarioId,
		type SimulationState
	} from '$lib/lab/entities/simulation';
	import {
		createInitialSimulationState,
		createSimulationRunner,
		getScenario,
		resolveScenarioId
	} from '$lib/lab';
	import Pipeline from './Pipeline.svelte';
	import LabTopologyStage from './LabTopologyStage.svelte';
	import ScenarioSelector from './ScenarioSelector.svelte';
	import SimulationResult from './SimulationResult.svelte';

	let {
		lang,
		compact = false,
		initialScenario
	}: {
		lang: Locale;
		compact?: boolean;
		initialScenario?: LabScenarioId;
	} = $props();

	let dict = $derived(getDictionary(lang));
	let simState = $state<SimulationState>(createInitialSimulationState('release'));
	let scenario = $derived(getScenario(simState.scenarioId));
	let activeCondition = $derived(getActiveCondition(scenario, simState.conditionId));

	const runner = createSimulationRunner({
		stepDelayMs: 360,
		onUpdate: (next) => {
			simState = next;
		}
	});

	onMount(() => {
		const params = new URLSearchParams(window.location.search);
		const queryScenario = params.get('scenario');
		if (queryScenario) {
			simState = createInitialSimulationState(queryScenario);
		} else if (initialScenario) {
			simState = createInitialSimulationState(initialScenario);
		}
	});

	onDestroy(() => {
		runner.cancel();
	});

	function handleSelectScenario(id: LabScenarioId) {
		runner.cancel();
		simState = createInitialSimulationState(id);
	}

	function handleSelectCondition(conditionId: string) {
		runner.cancel();
		simState = selectConditionState(simState, scenario, conditionId);
	}

	function handleRun() {
		simState = runner.run(simState);
	}

	function handleReset() {
		runner.cancel();
		simState = resetSimulationState(simState, scenario);
	}

	let runButtonLabel = $derived(
		simState.status === 'passed' || simState.status === 'blocked'
			? dict.lab.rerunButton
			: dict.lab.runButton
	);

	let statusLabels = $derived({
		idle: dict.lab.statusIdle,
		running: dict.lab.statusRunning,
		passed: dict.lab.statusPassed,
		blocked: dict.lab.statusBlocked
	});
</script>

<div
	class="rounded-2xl border border-[var(--border-on-dark)] bg-[var(--bg-forest-deep)]/65 p-5 shadow-xl md:p-8"
>
	<div class="flex flex-col gap-5 border-b border-[var(--border-on-dark)] pb-6">
		<div class="flex flex-wrap items-center justify-between gap-3">
			<span
				class="inline-flex items-center gap-2 rounded-full border border-[var(--accent-copper)]/45 bg-[var(--accent-copper-soft)] px-3 py-1 font-mono text-[11px] font-medium tracking-wide text-[var(--accent-copper)] uppercase"
			>
				<svg class="h-3.5 w-3.5 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true">
					<path
						d="M6.2 2.5H9.8M7 2.5V6.2L3.5 12.1C3.1 12.8 3.6 13.5 4.4 13.5H11.6C12.4 13.5 12.9 12.8 12.5 12.1L9 6.2V2.5"
						stroke="currentColor"
						stroke-width="1.35"
						stroke-linecap="round"
						stroke-linejoin="round"
					/>
				</svg>
				<span>{dict.lab.syntheticBadge}</span>
			</span>

			{#if compact}
				<a
					href={localizePath(lang, `lab?scenario=${resolveScenarioId(simState.scenarioId)}`)}
					class="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent-mint)] transition-opacity hover:opacity-80"
				>
					<span>{dict.lab.previewCta}</span>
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
			{/if}
		</div>

		<ScenarioSelector
			{lang}
			activeScenarioId={simState.scenarioId}
			onSelect={handleSelectScenario}
		/>

		<div class="space-y-1">
			<h3 class="text-xl font-semibold tracking-tight text-[var(--ink-on-dark)]">
				{scenario.title[lang]}
			</h3>
			<p class="max-w-3xl text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
				{scenario.subtitle[lang]}
			</p>
			{#if !compact}
				<p class="pt-1 font-mono text-[11px] text-[var(--ink-on-dark-muted)]/80">
					{scenario.disclaimer[lang]}
				</p>
			{/if}
		</div>
	</div>

	<div class="mt-6 space-y-6">
		{#if !compact}
			<LabTopologyStage
				{lang}
				scenarioId={simState.scenarioId}
				status={simState.status}
				activeStageIndex={simState.currentStageIndex}
				onSelectScenario={handleSelectScenario}
			/>
		{/if}

		<div class="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
			<fieldset class="space-y-2.5">
				<legend class="font-mono-label text-[var(--ink-on-dark-muted)]">
					{dict.lab.conditionLabel}
				</legend>
				<div class="flex flex-wrap gap-2.5">
					{#each scenario.conditions as cond (cond.id)}
						<label
							class="inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3.5 py-2 text-sm transition-colors {cond.id ===
							activeCondition.id
								? cond.outcome === 'blocked'
									? 'border-[var(--accent-coral)] bg-[var(--accent-coral-soft)] text-[var(--ink-on-dark)]'
									: 'border-[var(--accent-mint)] bg-[var(--accent-mint-soft)] text-[var(--ink-on-dark)]'
								: 'border-[var(--border-on-dark)] bg-[var(--bg-forest)] text-[var(--ink-on-dark-muted)] hover:border-[var(--border-on-dark-strong)]'}"
						>
							<input
								type="radio"
								name={`condition-${compact ? 'preview' : 'full'}`}
								value={cond.id}
								checked={cond.id === activeCondition.id}
								onchange={() => handleSelectCondition(cond.id)}
								class="sr-only"
							/>
							<span
								class="h-2 w-2 rounded-full {cond.outcome === 'blocked'
									? 'bg-[var(--accent-coral)]'
									: 'bg-[var(--accent-mint)]'}"
								aria-hidden="true"
							></span>
							<span class="font-medium">{cond.label[lang]}</span>
						</label>
					{/each}
				</div>
				{#if !compact}
					<p class="text-xs text-[var(--ink-on-dark-muted)]">{activeCondition.summary[lang]}</p>
				{/if}
			</fieldset>

			<div class="flex flex-wrap items-center gap-2.5">
				<button
					type="button"
					onclick={handleRun}
					disabled={simState.status === 'running'}
					class="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[var(--accent-teal)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-teal-hover)] disabled:cursor-not-allowed disabled:opacity-60"
				>
					{#if simState.status === 'running'}
						<span
							class="inline-block h-3 w-3 animate-pulse rounded-full bg-[var(--accent-mint)]"
							aria-hidden="true"
						></span>
					{:else}
						<svg class="h-4 w-4" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
							<path d="M4.2 2.8L12.6 8L4.2 13.2V2.8Z" />
						</svg>
					{/if}
					<span>{runButtonLabel}</span>
				</button>

				<button
					type="button"
					onclick={handleReset}
					class="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-on-dark-strong)] bg-transparent px-4 py-2.5 text-sm font-medium text-[var(--ink-on-dark-muted)] transition-colors hover:border-[var(--ink-on-dark)] hover:text-[var(--ink-on-dark)]"
				>
					{dict.lab.resetButton}
				</button>
			</div>
		</div>

		<Pipeline
			{lang}
			stages={scenario.stages}
			stageStates={simState.stageStates}
			heading={dict.lab.stagesHeading}
		/>

		<SimulationResult
			{lang}
			status={simState.status}
			condition={activeCondition}
			relatedCaseSlug={scenario.relatedCaseSlug}
			relatedCaseLabel={dict.lab.relatedCase}
			{statusLabels}
			resultHeading={dict.lab.resultHeading}
		/>
	</div>
</div>
