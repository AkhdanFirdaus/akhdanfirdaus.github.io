<script lang="ts">
	import { getDictionary, localizePath, type Locale } from '$lib/shared';
	import { onMount, type Component } from 'svelte';
	import {
		detectWebGL2Support,
		getReducedMotionQuery,
		prefersReducedMotion
	} from '../adapters/gsap-motion';
	import {
		clampPointerOffset,
		DEFAULT_ACTIVE_LAYER,
		DEFAULT_EXPANDED,
		LAYER_META,
		LAYER_ORDER,
		type LayerId,
		type PointerOffset
	} from '../entities/system-layer';
	import {
		getNextLayerOnKey,
		selectLayer as resolveLayerSelection,
		toggleAssembly
	} from '../use-cases/select-layer';

	interface Props {
		lang: Locale;
	}

	interface SceneCanvasProps {
		activeLayer: LayerId;
		expanded: boolean;
		pointerOffset: PointerOffset;
		onContextLost?: () => void;
		onReady?: () => void;
	}

	let { lang }: Props = $props();

	const dict = $derived(getDictionary(lang));

	let activeLayer = $state<LayerId>(DEFAULT_ACTIVE_LAYER);
	let expanded = $state(DEFAULT_EXPANDED);
	let pointerOffset = $state<PointerOffset>({ x: 0, y: 0 });

	let SceneComponent = $state<Component<SceneCanvasProps> | null>(null);
	let webglReady = $state(false);
	let webglFailed = $state(false);
	let reducedMotion = $state(false);

	const activeMeta = $derived(LAYER_META[activeLayer]);
	const activeCopy = $derived(dict.hero.layers[activeLayer]);
	const caseHref = $derived(localizePath(lang, `work/${activeMeta.caseSlug}`));
	const labHref = $derived(`${localizePath(lang, 'lab')}?scenario=${activeMeta.labScenarioId}`);

	const show3DCanvas = $derived(Boolean(SceneComponent) && !webglFailed && !reducedMotion);
	const layerButtons = $derived(
		LAYER_ORDER.map((id, index) => ({
			id,
			index,
			meta: LAYER_META[id],
			label: dict.hero.layers[id].name,
			isSelected: activeLayer === id
		}))
	);

	function handleSelectLayer(id: LayerId) {
		activeLayer = resolveLayerSelection(id, activeLayer);
	}

	function handleLayerKeydown(event: KeyboardEvent, index: number) {
		const nextId = getNextLayerOnKey(index, event.key);
		if (!nextId) return;

		event.preventDefault();
		activeLayer = nextId;
		document.getElementById(`arch-layer-btn-${nextId}`)?.focus();
	}

	function handleToggleExpanded() {
		expanded = toggleAssembly(expanded);
	}

	function handlePointerMove(event: PointerEvent) {
		if (!show3DCanvas || reducedMotion) return;
		const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
		if (rect.width <= 0 || rect.height <= 0) return;

		const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
		const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
		pointerOffset = clampPointerOffset(nx, ny);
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
			import('./scene/ArchitectureCanvas.svelte')
				.then((mod) => {
					if (cancelled || reducedMotion) return;
					SceneComponent = mod.default as Component<SceneCanvasProps>;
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

<div class="system-experience" data-layer={activeLayer} data-expanded={expanded}>
	<!-- Interactive visualization frame -->
	<div
		class="stage"
		role="region"
		aria-label={dict.hero.architectureLabel}
		onpointermove={handlePointerMove}
		onpointerleave={handlePointerLeave}
	>
		<!-- Subtle architectural grid backdrop & registration ticks -->
		<div class="stage-grid" aria-hidden="true"></div>
		<span class="tick tick-tl" aria-hidden="true"></span>
		<span class="tick tick-tr" aria-hidden="true"></span>
		<span class="tick tick-bl" aria-hidden="true"></span>
		<span class="tick tick-br" aria-hidden="true"></span>

		<!-- Top meta strip inside stage -->
		<div class="stage-header">
			<span class="font-mono-label stage-eyebrow">
				<span class={['status-dot', show3DCanvas && webglReady && 'status-dot-3d']}></span>
				{dict.hero.architectureLabel}
			</span>
			<span class="mode-badge">
				{#if show3DCanvas && webglReady}
					3D · On-demand
				{:else}
					{dict.hero.fallbackNote}
				{/if}
			</span>
		</div>

		<!-- Instant CSS 2.5D Isometric Schematic (SSR + reliable fallback) -->
		<div
			class={['iso-fallback', show3DCanvas && webglReady && 'iso-hidden']}
			aria-hidden="true"
		>
			<div class={['iso-stack', expanded && 'iso-expanded']}>
				<!-- Workflow (top) -->
				<div class={['iso-plane iso-workflow', activeLayer === 'workflow' && 'iso-active']}>
					<span class="iso-plane-grid"></span>
					<span class="iso-plane-tag">03 · {dict.hero.layers.workflow.name}</span>
					<span class="iso-tile iso-tile-a"></span>
					<span class="iso-tile iso-tile-b"></span>
					<span class="iso-beacon"></span>
				</div>

				<!-- Security (middle) -->
				<div class={['iso-plane iso-security', activeLayer === 'security' && 'iso-active']}>
					<span class="iso-plane-grid"></span>
					<span class="iso-plane-tag">02 · {dict.hero.layers.security.name}</span>
					<span class="iso-ring"></span>
					<span class="iso-ring-outer"></span>
					<span class="iso-core"></span>
				</div>

				<!-- Platform (bottom) -->
				<div class={['iso-plane iso-platform', activeLayer === 'platform' && 'iso-active']}>
					<span class="iso-plane-grid"></span>
					<span class="iso-plane-tag">01 · {dict.hero.layers.platform.name}</span>
					<span class="iso-node iso-node-1"></span>
					<span class="iso-node iso-node-2"></span>
					<span class="iso-node iso-node-3"></span>
					<span class="iso-node iso-node-4"></span>
				</div>

				<!-- Vertical schematic connectors -->
				<span class="iso-conduit iso-conduit-left"></span>
				<span class="iso-conduit iso-conduit-center"></span>
				<span class="iso-conduit iso-conduit-right"></span>
			</div>
		</div>

		<!-- Lazily mounted WebGL2 / Threlte 8 scene with boundary fallback -->
		{#if show3DCanvas && SceneComponent}
			<div class={['canvas-layer', webglReady && 'canvas-visible']}>
				<svelte:boundary
					onerror={() => {
						webglFailed = true;
						webglReady = false;
					}}
				>
					<SceneComponent
						{activeLayer}
						{expanded}
						{pointerOffset}
						onContextLost={handleContextLost}
						onReady={handleSceneReady}
					/>
					{#snippet failed()}
						<span></span>
					{/snippet}
				</svelte:boundary>
			</div>
		{/if}
	</div>

	<!-- Always-present semantic HTML controls -->
	<div class="controls-bar">
		<div class="layer-group" role="group" aria-label={dict.hero.architectureLabel}>
			{#each layerButtons as btn (btn.id)}
				<button
					id={`arch-layer-btn-${btn.id}`}
					type="button"
					class={['layer-btn', btn.isSelected && 'layer-btn-active']}
					data-layer-id={btn.id}
					aria-pressed={btn.isSelected}
					onclick={() => handleSelectLayer(btn.id)}
					onkeydown={(e) => handleLayerKeydown(e, btn.index)}
				>
					<span class="layer-btn-dot" style={`background:${btn.meta.accentHex}`}></span>
					<span class="layer-btn-index">{btn.meta.indexLabel}</span>
					<span class="layer-btn-label">{btn.label}</span>
				</button>
			{/each}
		</div>

		<button
			type="button"
			class="toggle-btn"
			aria-pressed={expanded}
			onclick={handleToggleExpanded}
		>
			<svg
				class={['toggle-icon', !expanded && 'toggle-icon-collapsed']}
				width="15"
				height="15"
				viewBox="0 0 16 16"
				fill="none"
				aria-hidden="true"
			>
				<path
					d="M2.5 5.2L8 2.5L13.5 5.2L8 7.9L2.5 5.2Z"
					stroke="currentColor"
					stroke-width="1.4"
					stroke-linejoin="round"
				/>
				<path
					d="M2.5 8.5L8 11.2L13.5 8.5"
					stroke="currentColor"
					stroke-width="1.4"
					stroke-linecap="round"
					stroke-linejoin="round"
				/>
				<path
					d="M2.5 11.4L8 14.1L13.5 11.4"
					stroke="currentColor"
					stroke-width="1.4"
					stroke-linecap="round"
					stroke-linejoin="round"
				/>
			</svg>
			<span>{expanded ? dict.hero.assemble : dict.hero.expand}</span>
		</button>
	</div>

	<!-- Dynamic bilingual readout panel linking to case study & Lab scenario -->
	<div class="detail-panel" aria-live="polite">
		<div class="detail-copy">
			<div class="detail-heading-row">
				<span class="font-mono-label detail-index" style={`color:${activeMeta.accentHex}`}>
					{activeMeta.indexLabel} / 03
				</span>
				<h2 class="detail-title">{activeCopy.name}</h2>
			</div>
			<p class="detail-caption">{activeCopy.caption}</p>
		</div>

		<div class="detail-links">
			<a class="detail-link detail-link-primary" href={caseHref}>
				<span>{dict.work.readCaseStudy}</span>
				<span aria-hidden="true">→</span>
			</a>
			<a class="detail-link detail-link-secondary" href={labHref}>
				<span>{dict.work.openInLab}</span>
				<span aria-hidden="true">↗</span>
			</a>
		</div>
	</div>
</div>

<style>
	.system-experience {
		display: flex;
		flex-direction: column;
		gap: 0.875rem;
		width: 100%;
		min-width: 0;
		max-width: 100%;
	}

	.stage {
		position: relative;
		width: 100%;
		min-width: 0;
		max-width: 100%;
		height: 270px;
		border-radius: var(--radius-lg);
		border: 1px solid var(--border-on-dark);
		background:
			radial-gradient(ellipse 72% 62% at 52% 48%, rgba(0, 104, 91, 0.34), rgba(20, 44, 40, 0.92) 66%, #0f211e 100%);
		overflow: hidden;
		box-shadow: inset 0 1px 0 rgba(140, 225, 188, 0.14);
	}

	@media (min-width: 640px) {
		.stage {
			height: auto;
			aspect-ratio: 16 / 11;
			min-height: 290px;
			max-height: 440px;
		}
	}

	.stage-grid {
		position: absolute;
		inset: 0;
		background-image:
			linear-gradient(to right, rgba(140, 225, 188, 0.055) 1px, transparent 1px),
			linear-gradient(to bottom, rgba(140, 225, 188, 0.055) 1px, transparent 1px);
		background-size: 36px 36px;
		mask-image: radial-gradient(ellipse 80% 75% at 50% 50%, #000 40%, transparent 100%);
		pointer-events: none;
	}

	.tick {
		position: absolute;
		width: 12px;
		height: 12px;
		border-color: rgba(140, 225, 188, 0.42);
		border-style: solid;
		pointer-events: none;
		z-index: 3;
	}
	.tick-tl {
		top: 10px;
		left: 10px;
		border-width: 1px 0 0 1px;
	}
	.tick-tr {
		top: 10px;
		right: 10px;
		border-width: 1px 1px 0 0;
	}
	.tick-bl {
		bottom: 10px;
		left: 10px;
		border-width: 0 0 1px 1px;
	}
	.tick-br {
		bottom: 10px;
		right: 10px;
		border-width: 0 1px 1px 0;
	}

	.stage-header {
		position: absolute;
		top: 0.9rem;
		left: 1.1rem;
		right: 1.1rem;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		z-index: 4;
		pointer-events: none;
	}

	.stage-eyebrow {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		color: var(--ink-on-dark);
		font-size: 0.7rem;
	}

	.status-dot {
		width: 7px;
		height: 7px;
		border-radius: 9999px;
		background: var(--accent-copper);
		box-shadow: 0 0 0 3px rgba(205, 149, 92, 0.22);
	}

	.status-dot-3d {
		background: var(--accent-mint);
		box-shadow: 0 0 0 3px rgba(140, 225, 188, 0.22);
	}

	.mode-badge {
		font-family: var(--font-mono);
		font-size: 0.68rem;
		color: var(--ink-on-dark-muted);
		background: rgba(15, 33, 30, 0.76);
		border: 1px solid var(--border-on-dark);
		border-radius: var(--radius-pill);
		padding: 0.2rem 0.6rem;
		backdrop-filter: blur(6px);
	}

	/* CSS 2.5D Isometric Fallback */
	.iso-fallback {
		position: absolute;
		inset: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		transition: opacity 420ms ease;
		z-index: 1;
		pointer-events: none;
	}

	.iso-hidden {
		opacity: 0;
	}

	.iso-stack {
		position: relative;
		width: 240px;
		height: 190px;
		transform-style: preserve-3d;
		transform: perspective(900px) rotateX(55deg) rotateZ(-36deg);
	}

	@media (max-width: 419px) {
		.stage-header {
			left: 0.75rem;
			right: 0.75rem;
			gap: 0.45rem;
		}

		.iso-stack {
			transform: perspective(900px) rotateX(55deg) rotateZ(-36deg) scale(0.82);
		}
	}

	.iso-plane {
		position: absolute;
		inset: 14px;
		border-radius: 10px;
		border: 1px solid rgba(140, 225, 188, 0.36);
		background: linear-gradient(135deg, rgba(27, 56, 51, 0.86), rgba(0, 104, 91, 0.38));
		box-shadow: 0 18px 34px rgba(8, 20, 18, 0.42);
		transition:
			transform 520ms var(--ease-out-expo),
			border-color 260ms ease,
			opacity 260ms ease,
			box-shadow 260ms ease;
		opacity: 0.62;
	}

	.iso-plane-grid {
		position: absolute;
		inset: 8px;
		border-radius: 6px;
		background-image:
			linear-gradient(to right, rgba(140, 225, 188, 0.16) 1px, transparent 1px),
			linear-gradient(to bottom, rgba(140, 225, 188, 0.16) 1px, transparent 1px);
		background-size: 28px 28px;
	}

	.iso-plane-tag {
		position: absolute;
		bottom: 8px;
		left: 10px;
		font-family: var(--font-mono);
		font-size: 9px;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: rgba(237, 242, 238, 0.85);
	}

	.iso-platform {
		transform: translateZ(-26px);
	}
	.iso-expanded .iso-platform {
		transform: translateZ(-64px);
	}
	.iso-security {
		transform: translateZ(0px);
	}
	.iso-workflow {
		transform: translateZ(26px);
		border-color: rgba(205, 149, 92, 0.48);
		background: linear-gradient(135deg, rgba(44, 51, 43, 0.9), rgba(140, 96, 48, 0.34));
	}
	.iso-expanded .iso-workflow {
		transform: translateZ(64px);
	}

	.iso-plane.iso-active {
		opacity: 0.98;
		border-color: var(--accent-mint);
		box-shadow:
			0 0 0 1px rgba(140, 225, 188, 0.4),
			0 22px 44px rgba(0, 104, 91, 0.34);
	}

	.iso-workflow.iso-active {
		border-color: var(--accent-copper);
		box-shadow:
			0 0 0 1px rgba(205, 149, 92, 0.45),
			0 22px 44px rgba(205, 149, 92, 0.24);
	}

	.iso-node {
		position: absolute;
		width: 11px;
		height: 11px;
		border-radius: 9999px;
		background: var(--accent-mint);
		box-shadow: 0 0 12px rgba(140, 225, 188, 0.9);
	}
	.iso-node-1 {
		top: 24%;
		left: 20%;
	}
	.iso-node-2 {
		top: 26%;
		left: 52%;
	}
	.iso-node-3 {
		top: 56%;
		left: 34%;
	}
	.iso-node-4 {
		top: 58%;
		right: 22%;
	}

	.iso-ring,
	.iso-ring-outer,
	.iso-core {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		border-radius: 9999px;
	}
	.iso-ring {
		width: 78px;
		height: 78px;
		border: 2px solid var(--accent-mint);
		box-shadow: 0 0 16px rgba(140, 225, 188, 0.32);
	}
	.iso-ring-outer {
		width: 108px;
		height: 108px;
		border: 1px dashed rgba(0, 166, 145, 0.78);
	}
	.iso-core {
		width: 18px;
		height: 18px;
		background: var(--accent-mint);
		border-radius: 4px;
		transform: translate(-50%, -50%) rotate(45deg);
		box-shadow: 0 0 16px rgba(140, 225, 188, 0.75);
	}

	.iso-tile {
		position: absolute;
		width: 34px;
		height: 22px;
		border-radius: 4px;
		background: rgba(205, 149, 92, 0.78);
		border: 1px solid rgba(240, 200, 152, 0.65);
	}
	.iso-tile-a {
		top: 28%;
		left: 24%;
	}
	.iso-tile-b {
		top: 52%;
		left: 44%;
	}
	.iso-beacon {
		position: absolute;
		top: 30%;
		right: 20%;
		width: 22px;
		height: 22px;
		border-radius: 9999px;
		background: #e0a96e;
		box-shadow:
			0 0 0 6px rgba(205, 149, 92, 0.28),
			0 0 18px rgba(205, 149, 92, 0.75);
	}

	.iso-conduit {
		position: absolute;
		top: 50%;
		width: 2px;
		height: 80px;
		background: linear-gradient(to bottom, rgba(205, 149, 92, 0.6), rgba(140, 225, 188, 0.65));
		transform: translate(-50%, -50%) rotateX(-90deg);
		opacity: 0.55;
		pointer-events: none;
	}
	.iso-conduit-left {
		left: 28%;
	}
	.iso-conduit-center {
		left: 50%;
	}
	.iso-conduit-right {
		left: 72%;
	}

	/* WebGL2 Canvas Layer */
	.canvas-layer {
		position: absolute;
		inset: 0;
		z-index: 2;
		opacity: 0;
		transition: opacity 420ms ease;
	}

	.canvas-visible {
		opacity: 1;
	}

	/* Semantic controls bar */
	.controls-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.625rem;
		min-width: 0;
		max-width: 100%;
	}

	.layer-group {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
	}

	.layer-btn,
	.toggle-btn {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		padding: 0.5rem 0.8rem;
		border-radius: var(--radius-pill);
		border: 1px solid var(--border-on-dark);
		background: rgba(15, 33, 30, 0.72);
		color: var(--ink-on-dark-muted);
		font-family: var(--font-sans);
		font-size: 0.82rem;
		font-weight: 500;
		line-height: 1;
		cursor: pointer;
		transition:
			background-color var(--transition-fast),
			border-color var(--transition-fast),
			color var(--transition-fast);
	}

	.layer-btn:hover,
	.toggle-btn:hover {
		border-color: var(--border-on-dark-strong);
		color: var(--ink-on-dark);
		background: rgba(27, 56, 51, 0.92);
	}

	.layer-btn:focus-visible,
	.toggle-btn:focus-visible {
		outline: 2px solid var(--accent-mint);
		outline-offset: 2px;
	}

	.layer-btn-active {
		background: var(--bg-forest-elevated);
		border-color: var(--accent-mint);
		color: var(--ink-on-dark);
	}

	.layer-btn-active[data-layer-id='workflow'] {
		border-color: var(--accent-copper);
	}

	.layer-btn-dot {
		width: 7px;
		height: 7px;
		border-radius: 9999px;
		flex-shrink: 0;
	}

	.layer-btn-index {
		font-family: var(--font-mono);
		font-size: 0.7rem;
		opacity: 0.72;
	}

	.toggle-btn {
		color: var(--ink-on-dark);
		font-family: var(--font-mono);
		font-size: 0.74rem;
		letter-spacing: 0.04em;
		text-transform: uppercase;
	}

	.toggle-icon {
		transition: transform 280ms var(--ease-out-expo);
	}

	.toggle-icon-collapsed {
		transform: scaleY(0.75);
	}

	/* Dynamic bilingual detail readout panel */
	.detail-panel {
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
		min-width: 0;
		max-width: 100%;
		padding: 1rem 1.15rem;
		border-radius: var(--radius-md);
		border: 1px solid var(--border-on-dark);
		background: rgba(15, 33, 30, 0.72);
	}

	@media (min-width: 640px) {
		.detail-panel {
			flex-direction: row;
			align-items: center;
			justify-content: space-between;
			gap: 1.25rem;
		}
	}

	.detail-copy {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
		min-width: 0;
	}

	.detail-heading-row {
		display: flex;
		align-items: baseline;
		gap: 0.6rem;
	}

	.detail-index {
		font-size: 0.72rem;
	}

	.detail-title {
		margin: 0;
		font-size: 1rem;
		font-weight: 600;
		color: var(--ink-on-dark);
	}

	.detail-caption {
		margin: 0;
		font-size: 0.875rem;
		line-height: 1.48;
		color: var(--ink-on-dark-muted);
	}

	.detail-links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		flex-shrink: 0;
	}

	.detail-link {
		display: inline-flex;
		align-items: center;
		gap: 0.38rem;
		padding: 0.45rem 0.78rem;
		border-radius: var(--radius-sm);
		font-size: 0.8rem;
		font-weight: 500;
		text-decoration: none;
		white-space: nowrap;
		transition:
			background-color var(--transition-fast),
			border-color var(--transition-fast),
			color var(--transition-fast);
	}

	.detail-link-primary {
		background: var(--accent-mint-soft);
		border: 1px solid rgba(140, 225, 188, 0.38);
		color: var(--accent-mint);
	}

	.detail-link-primary:hover {
		background: rgba(140, 225, 188, 0.24);
		border-color: var(--accent-mint);
	}

	.detail-link-secondary {
		background: transparent;
		border: 1px solid var(--border-on-dark);
		color: var(--ink-on-dark);
	}

	.detail-link-secondary:hover {
		border-color: var(--accent-copper);
		color: var(--accent-copper);
	}

	@media (prefers-reduced-motion: reduce) {
		.iso-plane,
		.iso-fallback,
		.canvas-layer,
		.toggle-icon,
		.layer-btn,
		.toggle-btn,
		.detail-link {
			transition: none !important;
		}
	}
</style>
