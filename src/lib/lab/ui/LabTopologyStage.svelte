<script lang="ts">
	import type { Locale } from '$lib/shared';
	import { onMount, type Component } from 'svelte';
	import {
		detectWebGL2Support,
		getReducedMotionQuery,
		prefersReducedMotion
	} from '../adapters/lab-scene-motion';
	import type { LabScenarioId, SimulationStatus } from '../entities/simulation';
	import {
		getScenarioByShortcut,
		getTopologyNode,
		LAB_GATE_SPEC,
		LAB_TOPOLOGY_NODES,
		stepTopologyScenario
	} from '../entities/topology';
	import LabTopologyFallback from './LabTopologyFallback.svelte';
	import type { LabPointerOffset } from './scene/LabTopologyCanvas.svelte';

	interface Props {
		lang: Locale;
		scenarioId: LabScenarioId;
		status: SimulationStatus;
		activeStageIndex: number;
		onSelectScenario: (id: LabScenarioId) => void;
	}

	interface LabCanvasComponentProps {
		scenarioId: LabScenarioId;
		status: SimulationStatus;
		activeStageIndex: number;
		pointerOffset: LabPointerOffset;
		onSelectScenario?: (id: LabScenarioId) => void;
		onContextLost?: () => void;
		onReady?: () => void;
	}

	let { lang, scenarioId, status, activeStageIndex, onSelectScenario }: Props = $props();

	let pointerOffset = $state<LabPointerOffset>({ x: 0, y: 0 });
	let LabCanvasComponent = $state<Component<LabCanvasComponentProps> | null>(null);
	let webglReady = $state(false);
	let webglFailed = $state(false);
	let reducedMotion = $state(false);

	const show3DCanvas = $derived(Boolean(LabCanvasComponent) && !webglFailed && !reducedMotion);
	const is3DActive = $derived(show3DCanvas && webglReady);
	const activeNode = $derived(getTopologyNode(scenarioId));
	const nodeButtons = $derived(
		LAB_TOPOLOGY_NODES.map((node) => ({
			node,
			selected: node.scenarioId === scenarioId
		}))
	);

	const copy = $derived(
		lang === 'id'
			? {
					mode3D: 'Topologi 3D Interaktif',
					mode2D: 'Topologi 2D Interaktif',
					nodeGroupLabel: 'Pilih node topologi sistem',
					gateLabel: 'Gerbang',
					hint: 'Pintasan: 1–3 pilih node · ←/→ geser'
				}
			: {
					mode3D: '3D Interactive Topology',
					mode2D: 'Interactive 2D Topology',
					nodeGroupLabel: 'Select system topology node',
					gateLabel: 'Gate',
					hint: 'Shortcuts: 1–3 select node · ←/→ step'
				}
	);

	const statusClasses = $derived.by(() => {
		if (status === 'passed') {
			return 'border-[var(--accent-mint)]/55 bg-[var(--accent-mint-soft)] text-[var(--accent-mint)]';
		}
		if (status === 'blocked') {
			return 'border-[#F87171]/55 bg-[#F87171]/15 text-[#FCA5A5]';
		}
		if (status === 'running') {
			return 'border-[var(--accent-teal-hover)]/65 bg-[var(--accent-teal)]/25 text-[var(--accent-mint)]';
		}
		return 'border-[var(--border-on-dark)] bg-[var(--bg-forest)]/80 text-[var(--ink-on-dark-muted)]';
	});

	function isTypingTarget(target: EventTarget | null): boolean {
		if (!(target instanceof HTMLElement)) return false;
		const tag = target.tagName.toLowerCase();
		return tag === 'input' || tag === 'textarea' || tag === 'select' || target.isContentEditable;
	}

	function isDialogOpen(): boolean {
		if (typeof document === 'undefined') return false;
		return (
			document.querySelector('[role="dialog"][aria-modal="true"]') !== null ||
			document.querySelector('dialog[open]') !== null
		);
	}

	function handleGlobalKeydown(event: KeyboardEvent) {
		if (event.metaKey || event.ctrlKey || event.altKey) return;
		if (isTypingTarget(event.target) || isDialogOpen()) return;

		const shortcutScenario = getScenarioByShortcut(event.key);
		if (shortcutScenario) {
			event.preventDefault();
			onSelectScenario(shortcutScenario);
			return;
		}

		if (event.key === 'ArrowRight') {
			event.preventDefault();
			onSelectScenario(stepTopologyScenario(scenarioId, 1));
			return;
		}

		if (event.key === 'ArrowLeft') {
			event.preventDefault();
			onSelectScenario(stepTopologyScenario(scenarioId, -1));
		}
	}

	function handlePointerMove(event: PointerEvent) {
		if (!is3DActive || reducedMotion) return;
		const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
		if (rect.width <= 0 || rect.height <= 0) return;

		const nx = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
		const ny = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));
		pointerOffset = { x: nx, y: ny };
	}

	function handlePointerLeave() {
		if (pointerOffset.x === 0 && pointerOffset.y === 0) return;
		pointerOffset = { x: 0, y: 0 };
	}

	function handleContextLost() {
		webglFailed = true;
		webglReady = false;
	}

	function handleSceneReady() {
		webglReady = true;
	}

	onMount(() => {
		const mq = getReducedMotionQuery();
		reducedMotion = mq?.matches ?? prefersReducedMotion();

		const handleMotionChange = (event: MediaQueryListEvent) => {
			reducedMotion = event.matches;
			if (event.matches) {
				webglReady = false;
			}
		};

		mq?.addEventListener('change', handleMotionChange);

		let cancelled = false;
		if (!reducedMotion && detectWebGL2Support()) {
			import('./scene/LabTopologyCanvas.svelte')
				.then((mod) => {
					if (cancelled || reducedMotion) return;
					LabCanvasComponent = mod.default as Component<LabCanvasComponentProps>;
				})
				.catch(() => {
					if (cancelled) return;
					webglFailed = true;
				});
		} else {
			webglFailed = true;
		}

		return () => {
			cancelled = true;
			mq?.removeEventListener('change', handleMotionChange);
		};
	});
</script>

<svelte:window onkeydown={handleGlobalKeydown} />

<section
	data-lab-topology
	data-topology-scenario={scenarioId}
	data-topology-status={status}
	data-topology-mode={is3DActive ? '3d' : '2d'}
	class="relative overflow-hidden rounded-xl border border-[var(--border-on-dark)] bg-[radial-gradient(circle_at_50%_18%,rgba(0,104,91,0.22),rgba(15,33,30,0.92)_68%)]"
>
	<!-- Top HUD bar: Mode badge + live simulation gate status -->
	<div
		class="flex flex-wrap items-center justify-between gap-2.5 border-b border-[var(--border-on-dark)]/80 bg-[var(--bg-forest-deep)]/75 px-3.5 py-2.5"
	>
		<div class="flex flex-wrap items-center gap-2">
			<span
				class="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-mint)]/35 bg-[var(--bg-forest)]/90 px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wider text-[var(--accent-mint)] uppercase"
			>
				<span
					class="h-1.5 w-1.5 rounded-full {is3DActive
						? 'bg-[var(--accent-mint)]'
						: 'bg-[var(--accent-copper)]'}"
					aria-hidden="true"
				></span>
				{is3DActive ? copy.mode3D : copy.mode2D}
			</span>

			<span
				class="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wider uppercase {statusClasses}"
			>
				<span
					class="h-1.5 w-1.5 rounded-full {status === 'blocked'
						? 'bg-[#F87171]'
						: status === 'passed'
							? 'bg-[var(--accent-mint)]'
							: status === 'running'
								? 'animate-pulse bg-[var(--accent-mint)]'
								: 'bg-[var(--ink-on-dark-muted)]'}"
					aria-hidden="true"
				></span>
				{copy.gateLabel}: {LAB_GATE_SPEC.statusLabels[status][lang]}
			</span>
		</div>

		<span class="hidden font-mono text-[10px] text-[var(--ink-on-dark-muted)]/80 sm:inline">
			{copy.hint}
		</span>
	</div>

	<!-- Visual viewport: 3D canvas (lazy WebGL2) with 2D isometric SVG fallback -->
	<div
		class="relative h-[250px] w-full sm:h-[290px]"
		role="region"
		aria-label={is3DActive ? copy.mode3D : copy.mode2D}
		onpointermove={handlePointerMove}
		onpointerleave={handlePointerLeave}
	>
		{#if !is3DActive}
			<LabTopologyFallback
				{lang}
				{scenarioId}
				{status}
				{activeStageIndex}
				includeNodeAttr={false}
				{onSelectScenario}
			/>
		{/if}

		{#if show3DCanvas && LabCanvasComponent}
			<div
				class="absolute inset-0 transition-opacity duration-300 {is3DActive
					? 'opacity-100'
					: 'pointer-events-none opacity-0'}"
			>
				<LabCanvasComponent
					{scenarioId}
					{status}
					{activeStageIndex}
					{pointerOffset}
					{onSelectScenario}
					onContextLost={handleContextLost}
					onReady={handleSceneReady}
				/>
			</div>
		{/if}
	</div>

	<!-- Bottom quick node controls (always visible & clickable in both 3D and 2D modes) -->
	<div
		class="flex flex-col gap-2.5 border-t border-[var(--border-on-dark)]/80 bg-[var(--bg-forest-deep)]/75 px-3.5 py-2.5 sm:flex-row sm:items-center sm:justify-between"
	>
		<div class="flex flex-wrap items-center gap-2" role="group" aria-label={copy.nodeGroupLabel}>
			{#each nodeButtons as item (item.node.scenarioId)}
				<button
					type="button"
					data-topology-node={item.node.scenarioId}
					aria-pressed={item.selected}
					onclick={() => onSelectScenario(item.node.scenarioId)}
					class="inline-flex cursor-pointer items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors {item.selected
						? item.node.scenarioId === 'competition'
							? 'border-[var(--accent-copper)] bg-[var(--accent-copper-soft)] text-[var(--ink-on-dark)]'
							: 'border-[var(--accent-mint)] bg-[var(--accent-mint-soft)] text-[var(--ink-on-dark)]'
						: 'border-[var(--border-on-dark)] bg-[var(--bg-forest)]/70 text-[var(--ink-on-dark-muted)] hover:border-[var(--border-on-dark-strong)] hover:text-[var(--ink-on-dark)]'}"
				>
					<span
						class="inline-flex h-4 w-4 items-center justify-center rounded border border-current/35 font-mono text-[10px] font-semibold"
						aria-hidden="true"
					>
						{item.node.shortcut}
					</span>
					<span>{item.node.label[lang]}</span>
				</button>
			{/each}
		</div>

		<div class="font-mono text-[11px] text-[var(--ink-on-dark-muted)]">
			{activeNode.gateStageLabel[lang]} · {activeNode.subtitle[lang]}
		</div>
	</div>
</section>
