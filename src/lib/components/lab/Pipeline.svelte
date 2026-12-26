<script lang="ts">
	import type { Locale } from '$lib/content/schema';
	import type { LabStage } from '$lib/features/lab/scenarios';
	import type { StageVisualState } from '$lib/features/lab/simulation';

	let {
		lang,
		stages,
		stageStates,
		heading
	}: {
		lang: Locale;
		stages: LabStage[];
		stageStates: StageVisualState[];
		heading: string;
	} = $props();

	function stateLabel(state: StageVisualState): string {
		if (lang === 'id') {
			switch (state) {
				case 'active':
					return 'Berjalan';
				case 'passed':
					return 'Lolos';
				case 'blocked':
					return 'Berhenti';
				case 'skipped':
					return 'Dilewati';
				default:
					return 'Menunggu';
			}
		}
		switch (state) {
			case 'active':
				return 'Running';
			case 'passed':
				return 'Passed';
			case 'blocked':
				return 'Blocked';
			case 'skipped':
				return 'Skipped';
			default:
				return 'Pending';
		}
	}

	function cardClasses(state: StageVisualState): string {
		switch (state) {
			case 'active':
				return 'border-[var(--accent-mint)] bg-[var(--bg-forest-elevated)] shadow-[0_0_24px_rgba(140,225,188,0.14)]';
			case 'passed':
				return 'border-[var(--accent-mint)]/60 bg-[var(--accent-mint-soft)]';
			case 'blocked':
				return 'border-[var(--accent-coral)] bg-[var(--accent-coral-soft)]';
			case 'skipped':
				return 'border-[var(--border-on-dark)]/60 bg-[var(--bg-forest-deep)]/40 opacity-65';
			default:
				return 'border-[var(--border-on-dark)] bg-[var(--bg-forest-deep)]/70';
		}
	}

	function badgeClasses(state: StageVisualState): string {
		switch (state) {
			case 'active':
				return 'text-[var(--accent-mint)]';
			case 'passed':
				return 'text-[var(--accent-mint)]';
			case 'blocked':
				return 'text-[var(--accent-coral)]';
			case 'skipped':
				return 'text-[var(--ink-on-dark-muted)]/70';
			default:
				return 'text-[var(--ink-on-dark-muted)]';
		}
	}

	function stageDetail(stage: LabStage, state: StageVisualState): string {
		if (state === 'blocked' && stage.blockedDetail) {
			return stage.blockedDetail[lang];
		}
		if (state === 'passed') {
			return stage.passDetail[lang];
		}
		return stage.description[lang];
	}
</script>

<div class="space-y-3">
	<h3 class="font-mono-label text-[var(--ink-on-dark-muted)]">{heading}</h3>
	<ol class="grid gap-3 md:grid-cols-5" aria-label={heading}>
		{#each stages as stage, index (stage.id)}
			<li
				data-stage-id={stage.id}
				data-stage-state={stageStates[index] ?? 'pending'}
				class="relative flex flex-col justify-between rounded-xl border p-4 transition-all duration-300 {cardClasses(stageStates[index] ?? 'pending')}"
			>
				<div class="space-y-2.5">
					<div class="flex items-center justify-between gap-2">
						<span class="font-mono text-xs text-[var(--ink-on-dark-muted)]">
							0{index + 1}
						</span>
						<span
							class="inline-flex items-center gap-1 font-mono text-[11px] font-medium {badgeClasses(stageStates[index] ?? 'pending')}"
						>
							{#if (stageStates[index] ?? 'pending') === 'passed'}
								<svg
									class="h-3.5 w-3.5 shrink-0"
									viewBox="0 0 16 16"
									fill="none"
									aria-hidden="true"
								>
									<circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.5" />
									<path
										d="M5.2 8.2L7.1 10.1L10.8 6.2"
										stroke="currentColor"
										stroke-width="1.5"
										stroke-linecap="round"
										stroke-linejoin="round"
									/>
								</svg>
							{:else if (stageStates[index] ?? 'pending') === 'blocked'}
								<svg
									class="h-3.5 w-3.5 shrink-0"
									viewBox="0 0 16 16"
									fill="none"
									aria-hidden="true"
								>
									<circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.5" />
									<path
										d="M5.8 5.8L10.2 10.2M10.2 5.8L5.8 10.2"
										stroke="currentColor"
										stroke-width="1.5"
										stroke-linecap="round"
									/>
								</svg>
							{:else if (stageStates[index] ?? 'pending') === 'active'}
								<span
									class="inline-block h-2 w-2 animate-pulse rounded-full bg-[var(--accent-mint)]"
									aria-hidden="true"
								></span>
							{:else if (stageStates[index] ?? 'pending') === 'skipped'}
								<svg
									class="h-3.5 w-3.5 shrink-0"
									viewBox="0 0 16 16"
									fill="none"
									aria-hidden="true"
								>
									<path
										d="M4 8H12"
										stroke="currentColor"
										stroke-width="1.5"
										stroke-linecap="round"
									/>
								</svg>
							{:else}
								<span
									class="inline-block h-2 w-2 rounded-full border border-current opacity-60"
									aria-hidden="true"
								></span>
							{/if}
							<span>{stateLabel(stageStates[index] ?? 'pending')}</span>
						</span>
					</div>

					<p class="text-sm font-semibold text-[var(--ink-on-dark)]">
						{stage.label[lang]}
					</p>
					<p class="text-xs leading-relaxed text-[var(--ink-on-dark-muted)]">
						{stageDetail(stage, stageStates[index] ?? 'pending')}
					</p>
				</div>

				{#if index < stages.length - 1}
					<div
						class="pointer-events-none absolute top-1/2 -right-2.5 hidden -translate-y-1/2 text-[var(--border-on-dark-strong)] md:block"
						aria-hidden="true"
					>
						<svg class="h-4 w-4" viewBox="0 0 16 16" fill="none">
							<path
								d="M5 3L10 8L5 13"
								stroke="currentColor"
								stroke-width="1.5"
								stroke-linecap="round"
								stroke-linejoin="round"
							/>
						</svg>
					</div>
				{/if}
			</li>
		{/each}
	</ol>
</div>
