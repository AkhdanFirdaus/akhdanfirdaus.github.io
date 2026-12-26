<script lang="ts">
	import { localizePath, type Locale } from '$lib/shared';
	import { onMount, type Component } from 'svelte';
	import {
		detectWebGL2Support,
		getReducedMotionQuery,
		prefersReducedMotion
	} from '../adapters/world-motion';
	import {
		DEFAULT_ACTIVE_ZONE,
		WORLD_ZONES,
		type ZoneActionResult,
		type ZoneId
	} from '../entities/world-zone';
	import {
		getConnectedZoneIds,
		getWorldZone,
		getZoneByShortcut,
		stepZone,
		triggerZoneAction
	} from '../use-cases/explore-world';
	import type { WorldPointerOffset } from './scene/WorldCanvas.svelte';
	import WorldFallbackMap from './WorldFallbackMap.svelte';

	interface Props {
		lang: Locale;
	}

	interface WorldCanvasComponentProps {
		activeZoneId: ZoneId;
		pulseZoneId: ZoneId | null;
		pulseToken: number;
		pointerOffset: WorldPointerOffset;
		onSelectZone?: (zoneId: ZoneId) => void;
		onContextLost?: () => void;
		onReady?: () => void;
	}

	let { lang }: Props = $props();

	let activeZoneId = $state<ZoneId>(DEFAULT_ACTIVE_ZONE);
	let pulseZoneId = $state<ZoneId | null>(null);
	let pulseToken = $state(0);
	let actionCounts = $state<Partial<Record<ZoneId, number>>>({});
	let lastActionResult = $state<ZoneActionResult | null>(null);
	let pointerOffset = $state<WorldPointerOffset>({ x: 0, y: 0 });

	let WorldCanvasComponent = $state<Component<WorldCanvasComponentProps> | null>(null);
	let webglReady = $state(false);
	let webglFailed = $state(false);
	let reducedMotion = $state(false);

	const activeZone = $derived(getWorldZone(activeZoneId) ?? WORLD_ZONES[0]);
	const neighborIds = $derived(getConnectedZoneIds(activeZoneId));
	const neighbors = $derived(
		neighborIds.map((id) => getWorldZone(id)).filter((zone) => Boolean(zone))
	);
	const show3DCanvas = $derived(Boolean(WorldCanvasComponent) && !webglFailed && !reducedMotion);
	const is3DActive = $derived(show3DCanvas && webglReady);

	const activeActionResult = $derived(
		lastActionResult && lastActionResult.zoneId === activeZoneId ? lastActionResult : null
	);

	const zoneButtons = $derived(
		WORLD_ZONES.map((zone) => ({
			zone,
			selected: activeZoneId === zone.id
		}))
	);

	const copy = $derived(
		lang === 'id'
			? {
					mode3D: 'Dunia 3D Interaktif',
					mode2D: 'Peta 2D Interaktif',
					zoneNavLabel: 'Navigasi zona dunia terhubung',
					prev: 'Sebelumnya',
					next: 'Berikutnya',
					highlightsLabel: 'Sorotan utama',
					connectedLabel: 'Terhubung dengan',
					miniActionLabel: 'Simulasi mini-aksi',
					syntheticTag: 'Data sintetis · Lokal',
					readyHint:
						'Tekan tombol untuk memicu pulsa sinyal pada zona ini dan melihat respons simulasi.',
					clearPulse: 'Hapus pulsa (Esc)',
					deepLinksLabel: 'Lanjutkan eksplorasi',
					keyboardHint: 'Pintasan: 1–5 pindah zona · ←/→ geser · Esc hapus pulsa',
					runLabel: 'Eksekusi #'
				}
			: {
					mode3D: '3D Interactive World',
					mode2D: 'Interactive 2D Map',
					zoneNavLabel: 'Connected world zone navigation',
					prev: 'Prev',
					next: 'Next',
					highlightsLabel: 'Key highlights',
					connectedLabel: 'Connected to',
					miniActionLabel: 'Mini-action simulation',
					syntheticTag: 'Synthetic data · Local',
					readyHint:
						'Trigger the button to send a visual signal pulse and inspect a simulated run.',
					clearPulse: 'Clear pulse (Esc)',
					deepLinksLabel: 'Continue exploring',
					keyboardHint: 'Shortcuts: 1–5 jump zones · ←/→ step · Esc clear pulse',
					runLabel: 'Run #'
				}
	);

	function selectZone(zoneId: ZoneId) {
		activeZoneId = zoneId;
	}

	function handleStep(delta: number) {
		activeZoneId = stepZone(activeZoneId, delta);
	}

	function handleRunAction() {
		const prevCount = actionCounts[activeZoneId] ?? 0;
		const result = triggerZoneAction(activeZoneId, lang, prevCount);
		actionCounts = { ...actionCounts, [activeZoneId]: result.runCount };
		lastActionResult = result;
		pulseZoneId = activeZoneId;
		pulseToken += 1;
	}

	function clearPulse() {
		pulseZoneId = null;
		lastActionResult = null;
	}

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

		const shortcutZone = getZoneByShortcut(event.key);
		if (shortcutZone) {
			event.preventDefault();
			selectZone(shortcutZone);
			return;
		}

		if (event.key === 'ArrowRight') {
			event.preventDefault();
			handleStep(1);
			return;
		}

		if (event.key === 'ArrowLeft') {
			event.preventDefault();
			handleStep(-1);
			return;
		}

		if (event.key === 'Escape' && (pulseZoneId !== null || lastActionResult !== null)) {
			event.preventDefault();
			clearPulse();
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

	function resolveHref(path: string, query?: string): string {
		const base = localizePath(lang, path);
		return query ? `${base}${query}` : base;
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
			import('./scene/WorldCanvas.svelte')
				.then((mod) => {
					if (cancelled || reducedMotion) return;
					WorldCanvasComponent = mod.default as Component<WorldCanvasComponentProps>;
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

<div class="connected-world" data-active-zone={activeZoneId}>
	<!-- Zone Selector Strip -->
	<div class="selector-row">
		<div class="zone-buttons" role="group" aria-label={copy.zoneNavLabel}>
			{#each zoneButtons as item (item.zone.id)}
				<button
					type="button"
					class={['zone-btn', item.selected && 'zone-btn-active']}
					style={`--zone-accent: ${item.zone.glowHex}`}
					data-zone-btn={item.zone.id}
					aria-pressed={item.selected}
					onclick={() => selectZone(item.zone.id)}
				>
					<span class="zone-key">{item.zone.shortcut}</span>
					<span class="zone-dot" style={`background: ${item.zone.glowHex}`}></span>
					<span class="zone-btn-text">{item.zone.shortTitle[lang]}</span>
				</button>
			{/each}
		</div>

		<div class="stepper-group">
			<button
				type="button"
				class="stepper-btn"
				aria-label={copy.prev}
				onclick={() => handleStep(-1)}
			>
				<span aria-hidden="true">←</span>
				<span>{copy.prev}</span>
			</button>
			<button
				type="button"
				class="stepper-btn"
				aria-label={copy.next}
				onclick={() => handleStep(1)}
			>
				<span>{copy.next}</span>
				<span aria-hidden="true">→</span>
			</button>
		</div>
	</div>

	<!-- Split Spatial Stage + Zone Inspector -->
	<div class="world-grid">
		<div
			class="stage"
			role="region"
			aria-label={is3DActive ? copy.mode3D : copy.mode2D}
			onpointermove={handlePointerMove}
			onpointerleave={handlePointerLeave}
		>
			<div class="stage-grid" aria-hidden="true"></div>
			<span class="tick tick-tl" aria-hidden="true"></span>
			<span class="tick tick-tr" aria-hidden="true"></span>
			<span class="tick tick-bl" aria-hidden="true"></span>
			<span class="tick tick-br" aria-hidden="true"></span>

			<!-- Stage top HUD overlay -->
			<div class="stage-hud-top">
				<span class="stage-zone-pill">
					<span class="zone-dot" style={`background: ${activeZone.glowHex}`}></span>
					<span>{activeZone.indexLabel} / 05</span>
					<span class="stage-zone-sep">·</span>
					<span class="stage-zone-name">{activeZone.shortTitle[lang]}</span>
				</span>

				<span
					class={['mode-badge', is3DActive && 'mode-badge-3d']}
					data-world-mode={is3DActive ? '3d' : '2d'}
				>
					<span class={['mode-dot', is3DActive && 'mode-dot-3d']}></span>
					<span>{is3DActive ? copy.mode3D : copy.mode2D}</span>
				</span>
			</div>

			<!-- 2D Interactive SVG Map (always present for SSR, fallback, & reduced-motion) -->
			<div class={['fallback-layer', is3DActive && 'fallback-hidden']} aria-hidden={is3DActive}>
				<WorldFallbackMap
					{lang}
					{activeZoneId}
					{pulseZoneId}
					{pulseToken}
					interactive={!is3DActive}
					onSelectZone={selectZone}
				/>
			</div>

			<!-- Lazy 3D WebGL2 Canvas -->
			{#if show3DCanvas && WorldCanvasComponent}
				<div class={['canvas-layer', webglReady && 'canvas-visible']}>
					<svelte:boundary
						onerror={() => {
							webglFailed = true;
							webglReady = false;
						}}
					>
						<WorldCanvasComponent
							{activeZoneId}
							{pulseZoneId}
							{pulseToken}
							{pointerOffset}
							onSelectZone={selectZone}
							onContextLost={handleContextLost}
							onReady={handleSceneReady}
						/>
						{#snippet failed()}
							<span></span>
						{/snippet}
					</svelte:boundary>
				</div>
			{/if}

			<div class="stage-hud-bottom">
				<p class="keyboard-hint">{copy.keyboardHint}</p>
			</div>
		</div>

		<!-- Zone Inspector Panel -->
		<aside class="inspector" style={`--zone-accent: ${activeZone.glowHex}`} aria-live="polite">
			<div class="inspector-head">
				<div class="inspector-meta">
					<span class="font-mono-label inspector-index" style={`color: ${activeZone.glowHex}`}>
						{activeZone.indexLabel} / 05
					</span>
					<span
						class="inspector-accent-chip"
						style={`border-color: ${activeZone.edgeHex}; color: ${activeZone.glowHex}`}
					>
						{activeZone.accentHex}
					</span>
				</div>
				<h2 class="inspector-title">{activeZone.title[lang]}</h2>
				<p class="inspector-subtitle">{activeZone.subtitle[lang]}</p>
			</div>

			<p class="inspector-summary">{activeZone.summary[lang]}</p>

			<div class="inspector-block">
				<h3 class="font-mono-label block-heading">{copy.highlightsLabel}</h3>
				<ul class="highlights-list">
					{#each activeZone.highlights[lang] as item (item)}
						<li>{item}</li>
					{/each}
				</ul>
			</div>

			<!-- Mini-Action Simulation Card -->
			<div class="action-card">
				<div class="action-card-head">
					<span class="font-mono-label block-heading">{copy.miniActionLabel}</span>
					<span class="synthetic-pill">{copy.syntheticTag}</span>
				</div>

				<div class="action-controls">
					<button
						type="button"
						class="action-btn"
						style={`--zone-accent: ${activeZone.glowHex}`}
						data-zone-action-btn
						onclick={handleRunAction}
					>
						<span class="action-btn-pulse" aria-hidden="true"></span>
						<span>{activeZone.actionLabel[lang]}</span>
					</button>

					{#if pulseZoneId !== null || lastActionResult !== null}
						<button type="button" class="clear-btn" onclick={clearPulse}>
							{copy.clearPulse}
						</button>
					{/if}
				</div>

				<div
					class={['action-status', activeActionResult && 'action-status-live']}
					data-zone-action-status
					role="status"
				>
					{#if activeActionResult}
						<div class="status-top">
							<strong class="status-headline">{activeActionResult.headline}</strong>
							<span class="status-metric">{activeActionResult.metric}</span>
						</div>
						<p class="status-detail">{activeActionResult.detail}</p>
						<span class="status-run">{copy.runLabel}{activeActionResult.runCount}</span>
					{:else}
						<p class="status-idle">{copy.readyHint}</p>
					{/if}
				</div>
			</div>

			<!-- Connected Neighbors -->
			<div class="inspector-block">
				<h3 class="font-mono-label block-heading">{copy.connectedLabel}</h3>
				<div class="neighbor-chips">
					{#each neighbors as neighbor (neighbor!.id)}
						<button type="button" class="neighbor-chip" onclick={() => selectZone(neighbor!.id)}>
							<span class="zone-dot" style={`background: ${neighbor!.glowHex}`}></span>
							<span>{neighbor!.shortTitle[lang]}</span>
						</button>
					{/each}
				</div>
			</div>

			<!-- Deep Links -->
			<div class="inspector-block inspector-links-wrap">
				<h3 class="font-mono-label block-heading">{copy.deepLinksLabel}</h3>
				<div class="deep-links">
					{#each activeZone.links as link (`${activeZone.id}-${link.path}-${link.query ?? ''}`)}
						<a
							href={resolveHref(link.path, link.query)}
							class={[
								'deep-link',
								link.variant === 'primary' ? 'deep-link-primary' : 'deep-link-secondary'
							]}
						>
							<span>{link.label[lang]}</span>
							<span aria-hidden="true">{link.variant === 'primary' ? '→' : '↗'}</span>
						</a>
					{/each}
				</div>
			</div>
		</aside>
	</div>
</div>

<style>
	.connected-world {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		width: 100%;
		min-width: 0;
		max-width: 100%;
	}

	.selector-row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.65rem;
		min-width: 0;
	}

	.zone-buttons {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
		min-width: 0;
	}

	.zone-btn {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		padding: 0.48rem 0.78rem;
		border-radius: var(--radius-pill);
		border: 1px solid var(--border-on-dark);
		background: rgba(15, 33, 30, 0.76);
		color: var(--ink-on-dark-muted);
		font-family: var(--font-sans);
		font-size: 0.82rem;
		font-weight: 500;
		line-height: 1.1;
		cursor: pointer;
		transition:
			background-color var(--transition-fast),
			border-color var(--transition-fast),
			color var(--transition-fast);
	}

	.zone-btn:hover {
		border-color: var(--border-on-dark-strong);
		color: var(--ink-on-dark);
		background: rgba(27, 56, 51, 0.9);
	}

	.zone-btn:focus-visible,
	.stepper-btn:focus-visible,
	.action-btn:focus-visible,
	.clear-btn:focus-visible,
	.neighbor-chip:focus-visible,
	.deep-link:focus-visible {
		outline: 2px solid var(--accent-mint);
		outline-offset: 2px;
	}

	.zone-btn-active {
		border-color: var(--zone-accent, var(--accent-mint));
		background: var(--bg-forest-elevated);
		color: var(--ink-on-dark);
		box-shadow: 0 0 0 1px color-mix(in srgb, var(--zone-accent, #8ce1bc) 32%, transparent);
	}

	.zone-key {
		font-family: var(--font-mono);
		font-size: 0.68rem;
		padding: 0.12rem 0.34rem;
		border-radius: 0.25rem;
		background: rgba(237, 242, 238, 0.08);
		color: var(--ink-on-dark-muted);
	}

	.zone-btn-active .zone-key {
		background: rgba(237, 242, 238, 0.16);
		color: var(--ink-on-dark);
	}

	.zone-dot {
		width: 7px;
		height: 7px;
		border-radius: 9999px;
		flex-shrink: 0;
	}

	.stepper-group {
		display: inline-flex;
		gap: 0.4rem;
		flex-shrink: 0;
	}

	.stepper-btn {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		padding: 0.45rem 0.72rem;
		border-radius: var(--radius-pill);
		border: 1px solid var(--border-on-dark);
		background: rgba(15, 33, 30, 0.65);
		color: var(--ink-on-dark);
		font-family: var(--font-mono);
		font-size: 0.72rem;
		cursor: pointer;
		transition:
			background-color var(--transition-fast),
			border-color var(--transition-fast);
	}

	.stepper-btn:hover {
		border-color: var(--accent-mint);
		background: var(--bg-forest-elevated);
	}

	/* Split Grid: Stage + Inspector */
	.world-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 1rem;
		align-items: stretch;
	}

	@media (min-width: 1024px) {
		.world-grid {
			grid-template-columns: minmax(0, 1.48fr) minmax(0, 1fr);
			gap: 1.25rem;
		}
	}

	.stage {
		position: relative;
		width: 100%;
		min-width: 0;
		min-height: 280px;
		height: clamp(290px, 50vw, 520px);
		border-radius: var(--radius-lg);
		border: 1px solid var(--border-on-dark);
		background: radial-gradient(
			ellipse 78% 68% at 50% 48%,
			rgba(0, 104, 91, 0.32),
			rgba(20, 44, 40, 0.94) 68%,
			#0f211e 100%
		);
		overflow: hidden;
		box-shadow: inset 0 1px 0 rgba(140, 225, 188, 0.14);
	}

	@media (min-width: 1024px) {
		.stage {
			height: 100%;
			min-height: 510px;
		}
	}

	.stage-grid {
		position: absolute;
		inset: 0;
		background-image:
			linear-gradient(to right, rgba(140, 225, 188, 0.045) 1px, transparent 1px),
			linear-gradient(to bottom, rgba(140, 225, 188, 0.045) 1px, transparent 1px);
		background-size: 38px 38px;
		pointer-events: none;
	}

	.tick {
		position: absolute;
		width: 12px;
		height: 12px;
		border-color: rgba(140, 225, 188, 0.42);
		border-style: solid;
		pointer-events: none;
		z-index: 4;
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

	.stage-hud-top {
		position: absolute;
		top: 0.85rem;
		left: 0.95rem;
		right: 0.95rem;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		z-index: 5;
		pointer-events: none;
	}

	.stage-zone-pill,
	.mode-badge {
		display: inline-flex;
		align-items: center;
		gap: 0.42rem;
		padding: 0.28rem 0.65rem;
		border-radius: var(--radius-pill);
		border: 1px solid var(--border-on-dark);
		background: rgba(15, 33, 30, 0.82);
		font-family: var(--font-mono);
		font-size: 0.68rem;
		color: var(--ink-on-dark);
		backdrop-filter: blur(8px);
	}

	.stage-zone-sep {
		opacity: 0.45;
	}

	.mode-badge {
		color: var(--ink-on-dark-muted);
	}

	.mode-badge-3d {
		color: var(--accent-mint);
		border-color: rgba(140, 225, 188, 0.34);
	}

	.mode-dot {
		width: 7px;
		height: 7px;
		border-radius: 9999px;
		background: var(--accent-copper);
	}

	.mode-dot-3d {
		background: var(--accent-mint);
		box-shadow: 0 0 0 3px rgba(140, 225, 188, 0.22);
	}

	.stage-hud-bottom {
		position: absolute;
		bottom: 0.75rem;
		left: 0.95rem;
		right: 0.95rem;
		z-index: 5;
		pointer-events: none;
		display: flex;
		justify-content: center;
	}

	.keyboard-hint {
		margin: 0;
		padding: 0.24rem 0.68rem;
		border-radius: var(--radius-pill);
		background: rgba(15, 33, 30, 0.76);
		border: 1px solid rgba(140, 225, 188, 0.14);
		font-family: var(--font-mono);
		font-size: 0.66rem;
		color: var(--ink-on-dark-muted);
		text-align: center;
	}

	.fallback-layer {
		position: absolute;
		inset: 0;
		z-index: 2;
		transition: opacity 380ms ease;
	}

	.fallback-hidden {
		opacity: 0;
		pointer-events: none;
	}

	.canvas-layer {
		position: absolute;
		inset: 0;
		z-index: 3;
		opacity: 0;
		transition: opacity 420ms ease;
	}

	.canvas-visible {
		opacity: 1;
	}

	/* Inspector */
	.inspector {
		display: flex;
		flex-direction: column;
		gap: 1.05rem;
		min-width: 0;
		padding: 1.2rem;
		border-radius: var(--radius-lg);
		border: 1px solid var(--border-on-dark);
		background: rgba(15, 33, 30, 0.78);
		box-shadow: inset 0 1px 0 rgba(140, 225, 188, 0.08);
	}

	@media (min-width: 640px) {
		.inspector {
			padding: 1.35rem;
		}
	}

	.inspector-head {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.inspector-meta {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		margin-bottom: 0.15rem;
	}

	.inspector-index {
		font-size: 0.72rem;
	}

	.inspector-accent-chip {
		font-family: var(--font-mono);
		font-size: 0.66rem;
		padding: 0.15rem 0.45rem;
		border-radius: var(--radius-pill);
		border: 1px solid;
		text-transform: uppercase;
	}

	.inspector-title {
		margin: 0;
		font-size: 1.35rem;
		font-weight: 600;
		letter-spacing: -0.02em;
		color: var(--ink-on-dark);
	}

	.inspector-subtitle {
		margin: 0;
		font-size: 0.88rem;
		color: var(--accent-mint);
	}

	.inspector-summary {
		margin: 0;
		font-size: 0.92rem;
		line-height: 1.58;
		color: var(--ink-on-dark-muted);
	}

	.inspector-block {
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
	}

	.block-heading {
		margin: 0;
		font-size: 0.68rem;
		color: var(--ink-on-dark-muted);
	}

	.highlights-list {
		margin: 0;
		padding-left: 1.15rem;
		display: flex;
		flex-direction: column;
		gap: 0.32rem;
		font-size: 0.85rem;
		line-height: 1.48;
		color: var(--ink-on-dark);
	}

	.highlights-list li::marker {
		color: var(--zone-accent, var(--accent-mint));
	}

	/* Mini-Action Card */
	.action-card {
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
		padding: 0.9rem;
		border-radius: var(--radius-md);
		border: 1px solid var(--border-on-dark);
		background: rgba(20, 44, 40, 0.72);
	}

	.action-card-head {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.45rem;
	}

	.synthetic-pill {
		font-family: var(--font-mono);
		font-size: 0.62rem;
		color: var(--accent-copper);
		background: var(--accent-copper-soft);
		border: 1px solid rgba(205, 149, 92, 0.35);
		border-radius: var(--radius-pill);
		padding: 0.14rem 0.5rem;
	}

	.action-controls {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem;
	}

	.action-btn {
		display: inline-flex;
		align-items: center;
		gap: 0.48rem;
		padding: 0.52rem 0.9rem;
		border-radius: var(--radius-sm);
		border: 1px solid var(--zone-accent, var(--accent-mint));
		background: color-mix(in srgb, var(--zone-accent, #8ce1bc) 16%, rgba(15, 33, 30, 0.9));
		color: var(--ink-on-dark);
		font-family: var(--font-sans);
		font-size: 0.84rem;
		font-weight: 600;
		cursor: pointer;
		transition:
			background-color var(--transition-fast),
			transform var(--transition-fast);
	}

	.action-btn:hover {
		background: color-mix(in srgb, var(--zone-accent, #8ce1bc) 28%, rgba(15, 33, 30, 0.95));
	}

	.action-btn-pulse {
		width: 8px;
		height: 8px;
		border-radius: 9999px;
		background: var(--zone-accent, var(--accent-mint));
		box-shadow: 0 0 8px var(--zone-accent, var(--accent-mint));
	}

	.clear-btn {
		padding: 0.42rem 0.65rem;
		border-radius: var(--radius-sm);
		border: 1px solid var(--border-on-dark);
		background: transparent;
		color: var(--ink-on-dark-muted);
		font-family: var(--font-mono);
		font-size: 0.68rem;
		cursor: pointer;
	}

	.clear-btn:hover {
		color: var(--ink-on-dark);
		border-color: var(--border-on-dark-strong);
	}

	.action-status {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
		padding: 0.7rem 0.8rem;
		border-radius: var(--radius-sm);
		border: 1px dashed rgba(140, 225, 188, 0.22);
		background: rgba(15, 33, 30, 0.56);
		font-size: 0.82rem;
	}

	.action-status-live {
		border-style: solid;
		border-color: color-mix(in srgb, var(--zone-accent, #8ce1bc) 45%, transparent);
		background: rgba(15, 33, 30, 0.88);
	}

	.status-top {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.4rem;
	}

	.status-headline {
		color: var(--ink-on-dark);
		font-weight: 600;
	}

	.status-metric {
		font-family: var(--font-mono);
		font-size: 0.68rem;
		color: var(--accent-mint);
	}

	.status-detail,
	.status-idle {
		margin: 0;
		line-height: 1.48;
		color: var(--ink-on-dark-muted);
	}

	.status-run {
		font-family: var(--font-mono);
		font-size: 0.64rem;
		color: var(--ink-on-dark-muted);
		opacity: 0.8;
	}

	.neighbor-chips {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
	}

	.neighbor-chip {
		display: inline-flex;
		align-items: center;
		gap: 0.38rem;
		padding: 0.3rem 0.6rem;
		border-radius: var(--radius-pill);
		border: 1px solid var(--border-on-dark);
		background: rgba(15, 33, 30, 0.64);
		color: var(--ink-on-dark-muted);
		font-size: 0.76rem;
		cursor: pointer;
		transition:
			border-color var(--transition-fast),
			color var(--transition-fast);
	}

	.neighbor-chip:hover {
		color: var(--ink-on-dark);
		border-color: var(--border-on-dark-strong);
	}

	.inspector-links-wrap {
		margin-top: auto;
		padding-top: 0.35rem;
		border-top: 1px solid var(--border-on-dark);
	}

	.deep-links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.deep-link {
		display: inline-flex;
		align-items: center;
		gap: 0.38rem;
		padding: 0.48rem 0.82rem;
		border-radius: var(--radius-sm);
		font-size: 0.82rem;
		font-weight: 500;
		text-decoration: none;
		white-space: nowrap;
		transition:
			background-color var(--transition-fast),
			border-color var(--transition-fast),
			color var(--transition-fast);
	}

	.deep-link-primary {
		background: var(--accent-mint-soft);
		border: 1px solid rgba(140, 225, 188, 0.42);
		color: var(--accent-mint);
	}

	.deep-link-primary:hover {
		background: rgba(140, 225, 188, 0.24);
		border-color: var(--accent-mint);
	}

	.deep-link-secondary {
		background: transparent;
		border: 1px solid var(--border-on-dark);
		color: var(--ink-on-dark);
	}

	.deep-link-secondary:hover {
		border-color: var(--accent-copper);
		color: var(--accent-copper);
	}

	@media (max-width: 480px) {
		.keyboard-hint {
			font-size: 0.6rem;
			padding: 0.2rem 0.5rem;
		}
		.stage-zone-name {
			display: none;
		}
		.stage-zone-sep {
			display: none;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.zone-btn,
		.stepper-btn,
		.action-btn,
		.fallback-layer,
		.canvas-layer,
		.neighbor-chip,
		.deep-link {
			transition: none !important;
		}
	}
</style>
