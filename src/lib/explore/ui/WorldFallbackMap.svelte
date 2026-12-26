<script lang="ts">
	import type { Locale } from '$lib/shared';
	import { WORLD_CONNECTIONS, WORLD_ZONES, type ZoneId } from '../entities/world-zone';
	import { getWorldZone } from '../use-cases/explore-world';

	interface Props {
		lang: Locale;
		activeZoneId: ZoneId;
		pulseZoneId: ZoneId | null;
		pulseToken: number;
		interactive?: boolean;
		onSelectZone?: (zoneId: ZoneId) => void;
	}

	let {
		lang,
		activeZoneId,
		pulseZoneId,
		pulseToken,
		interactive = true,
		onSelectZone
	}: Props = $props();

	function buildEdgePath(fromId: ZoneId, toId: ZoneId): string {
		const from = getWorldZone(fromId)!;
		const to = getWorldZone(toId)!;
		const cx = (from.map2D.x + to.map2D.x) / 2;
		const cy = (from.map2D.y + to.map2D.y) / 2 - 22;
		return `M ${from.map2D.x} ${from.map2D.y} Q ${cx} ${cy} ${to.map2D.x} ${to.map2D.y}`;
	}

	function handleZoneKeydown(event: KeyboardEvent, zoneId: ZoneId) {
		if (!interactive) return;
		if (event.key === 'Enter' || event.key === ' ') {
			event.preventDefault();
			onSelectZone?.(zoneId);
		}
	}

	function diamondPoints(cx: number, cy: number, rx: number, ry: number): string {
		return `${cx},${cy - ry} ${cx + rx},${cy} ${cx},${cy + ry} ${cx - rx},${cy}`;
	}

	function slabSidePoints(cx: number, cy: number, rx: number, ry: number, depth: number): string {
		return `${cx - rx},${cy} ${cx},${cy + ry} ${cx},${cy + ry + depth} ${cx - rx},${cy + depth}`;
	}

	function slabRightPoints(cx: number, cy: number, rx: number, ry: number, depth: number): string {
		return `${cx + rx},${cy} ${cx},${cy + ry} ${cx},${cy + ry + depth} ${cx + rx},${cy + depth}`;
	}

	const mapLabel = $derived(
		lang === 'id'
			? 'Peta 2D isometrik interaktif lima zona sistem'
			: 'Interactive 2D isometric map of five connected system zones'
	);

	const renderedEdges = $derived(
		WORLD_CONNECTIONS.map((edge) => ({
			edge,
			isActiveEdge: edge.from === activeZoneId || edge.to === activeZoneId,
			isPulsingEdge:
				pulseToken > 0 &&
				pulseZoneId !== null &&
				(edge.from === pulseZoneId || edge.to === pulseZoneId),
			pathD: buildEdgePath(edge.from, edge.to)
		}))
	);

	const renderedZones = $derived(
		WORLD_ZONES.map((zone) => {
			const active = activeZoneId === zone.id;
			return {
				zone,
				active,
				pulsing: pulseToken > 0 && pulseZoneId === zone.id,
				cx: zone.map2D.x,
				cy: zone.map2D.y,
				lift: active ? -6 : 0
			};
		})
	);
</script>

<div class="fallback-map-wrap">
	<svg
		viewBox="0 0 760 340"
		class="fallback-map-svg"
		role={interactive ? 'group' : 'img'}
		aria-label={mapLabel}
		preserveAspectRatio="xMidYMid meet"
	>
		<defs>
			<radialGradient id="world-map-glow" cx="50%" cy="50%" r="55%">
				<stop offset="0%" stop-color="#00685b" stop-opacity="0.34" />
				<stop offset="65%" stop-color="#142c28" stop-opacity="0.08" />
				<stop offset="100%" stop-color="#0f211e" stop-opacity="0" />
			</radialGradient>
			<pattern
				id="world-iso-grid"
				width="48"
				height="28"
				patternUnits="userSpaceOnUse"
				patternTransform="rotate(0)"
			>
				<path
					d="M 24 0 L 48 14 L 24 28 L 0 14 Z"
					fill="none"
					stroke="rgba(140, 225, 188, 0.09)"
					stroke-width="1"
				/>
			</pattern>
			<filter id="zone-glow" x="-40%" y="-40%" width="180%" height="180%">
				<feGaussianBlur stdDeviation="5" result="blur" />
				<feMerge>
					<feMergeNode in="blur" />
					<feMergeNode in="SourceGraphic" />
				</feMerge>
			</filter>
		</defs>

		<!-- Ambient backdrop & isometric diamond grid -->
		<rect x="0" y="0" width="760" height="340" fill="url(#world-iso-grid)" />
		<ellipse cx="380" cy="175" rx="340" ry="155" fill="url(#world-map-glow)" />

		<!-- Connection curves -->
		<g class="map-connections">
			{#each renderedEdges as item (item.edge.id)}
				<path
					d={item.pathD}
					fill="none"
					stroke={item.isActiveEdge ? item.edge.colorHex : 'rgba(140, 225, 188, 0.28)'}
					stroke-width={item.isActiveEdge ? '2.2' : '1.4'}
					stroke-dasharray={item.isActiveEdge ? 'none' : '5 6'}
					stroke-linecap="round"
					class={['edge-path', item.isActiveEdge && 'edge-path-active']}
				/>
				{#if item.isPulsingEdge}
					{#key `${item.edge.id}-${pulseToken}`}
						<circle
							r="4.2"
							fill={item.edge.colorHex}
							filter="url(#zone-glow)"
							class="edge-pulse-dot"
						>
							<animateMotion
								dur="0.85s"
								repeatCount="1"
								path={item.pathD}
								keyPoints={item.edge.from === pulseZoneId ? '0;1' : '1;0'}
								keyTimes="0;1"
								calcMode="spline"
								keySplines="0.22 1 0.36 1"
							/>
							<animate
								attributeName="opacity"
								values="0;1;1;0"
								keyTimes="0;0.15;0.8;1"
								dur="0.85s"
								repeatCount="1"
								fill="freeze"
							/>
						</circle>
					{/key}
				{/if}
			{/each}
		</g>

		<!-- Isometric zone islands -->
		<g class="map-nodes">
			{#each renderedZones as item (item.zone.id)}
				<g
					class={['map-node', item.active && 'map-node-active']}
					transform={`translate(0, ${item.lift})`}
					role="button"
					tabindex={interactive ? 0 : -1}
					aria-pressed={item.active}
					aria-label={`${item.zone.indexLabel}. ${item.zone.title[lang]} — ${item.zone.subtitle[lang]}`}
					data-map-zone={item.zone.id}
					onclick={() => interactive && onSelectZone?.(item.zone.id)}
					onkeydown={(e) => handleZoneKeydown(e, item.zone.id)}
				>
					<!-- Ground shadow -->
					<polygon
						points={diamondPoints(item.cx, item.cy + 20, 52, 26)}
						fill="rgba(8, 19, 17, 0.56)"
					/>

					<!-- Expanding pulse ring on mini-action trigger -->
					{#if item.pulsing}
						{#key `${item.zone.id}-${pulseToken}`}
							<ellipse
								cx={item.cx}
								cy={item.cy}
								rx="52"
								ry="26"
								fill="none"
								stroke={item.zone.glowHex}
								stroke-width="2.5"
								class="node-pulse-ring"
							/>
						{/key}
					{/if}

					<!-- Active selection halo -->
					{#if item.active}
						<polygon
							points={diamondPoints(item.cx, item.cy, 62, 31)}
							fill="none"
							stroke={item.zone.glowHex}
							stroke-width="1.5"
							stroke-opacity="0.72"
							stroke-dasharray="6 4"
						/>
					{/if}

					<!-- 3D-style isometric slab sides -->
					<polygon
						points={slabSidePoints(item.cx, item.cy, 52, 26, 15)}
						fill="#0f2824"
						stroke={item.active ? item.zone.glowHex : item.zone.edgeHex}
						stroke-opacity={item.active ? '0.9' : '0.45'}
						stroke-width="1.1"
					/>
					<polygon
						points={slabRightPoints(item.cx, item.cy, 52, 26, 15)}
						fill="#0b1f1c"
						stroke={item.active ? item.zone.glowHex : item.zone.edgeHex}
						stroke-opacity={item.active ? '0.75' : '0.35'}
						stroke-width="1.1"
					/>

					<!-- Top terrace face -->
					<polygon
						points={diamondPoints(item.cx, item.cy, 52, 26)}
						fill={item.active ? item.zone.slabHex : '#16312d'}
						stroke={item.active ? item.zone.glowHex : item.zone.edgeHex}
						stroke-width={item.active ? '2' : '1.25'}
						filter={item.active ? 'url(#zone-glow)' : undefined}
					/>

					<!-- Inner miniature zone glyph -->
					{#if item.zone.id === 'iot'}
						<line
							x1={item.cx}
							y1={item.cy - 2}
							x2={item.cx}
							y2={item.cy - 18}
							stroke={item.zone.glowHex}
							stroke-width="2"
						/>
						<circle cx={item.cx} cy={item.cy - 19} r="4.5" fill={item.zone.glowHex} />
						<circle
							cx={item.cx - 18}
							cy={item.cy + 3}
							r="3"
							fill={item.zone.glowHex}
							opacity="0.85"
						/>
						<circle
							cx={item.cx + 18}
							cy={item.cy + 4}
							r="3"
							fill={item.zone.glowHex}
							opacity="0.75"
						/>
					{:else if item.zone.id === 'delivery'}
						<rect
							x={item.cx - 9}
							y={item.cy - 15}
							width="18"
							height="14"
							rx="2.5"
							fill={item.zone.accentHex}
							stroke={item.zone.glowHex}
							stroke-width="1.6"
						/>
						<path
							d={`M ${item.cx - 22} ${item.cy} Q ${item.cx - 15} ${item.cy - 14} ${item.cx - 9} ${item.cy - 7}`}
							fill="none"
							stroke={item.zone.glowHex}
							stroke-width="1.6"
						/>
						<path
							d={`M ${item.cx + 9} ${item.cy - 7} Q ${item.cx + 15} ${item.cy - 14} ${item.cx + 22} ${item.cy}`}
							fill="none"
							stroke="#8CE1BC"
							stroke-width="1.6"
						/>
					{:else if item.zone.id === 'security'}
						<ellipse
							cx={item.cx}
							cy={item.cy - 3}
							rx="18"
							ry="9"
							fill="none"
							stroke={item.zone.glowHex}
							stroke-width="1.8"
						/>
						<polygon
							points={`${item.cx},${item.cy - 17} ${item.cx + 6},${item.cy - 8} ${item.cx},${item.cy + 1} ${item.cx - 6},${item.cy - 8}`}
							fill={item.zone.glowHex}
						/>
					{:else if item.zone.id === 'community'}
						<rect x={item.cx - 16} y={item.cy - 6} width="8" height="10" rx="1" fill="#CD955C" />
						<rect x={item.cx - 5} y={item.cy - 14} width="10" height="18" rx="1" fill="#E0A96E" />
						<rect x={item.cx + 8} y={item.cy - 4} width="8" height="8" rx="1" fill="#B57F47" />
						<circle cx={item.cx} cy={item.cy - 20} r="3.5" fill="#F1C794" />
					{:else}
						<rect x={item.cx - 14} y={item.cy - 15} width="7" height="18" rx="1" fill="#CD955C" />
						<rect x={item.cx - 4} y={item.cy - 11} width="7" height="14" rx="1" fill="#E0A96E" />
						<rect x={item.cx + 6} y={item.cy - 8} width="7" height="11" rx="1" fill="#35B49F" />
					{/if}

					<!-- Zone label pill below slab -->
					<g transform={`translate(${item.cx}, ${item.cy + 42})`}>
						<rect
							x="-68"
							y="-11"
							width="136"
							height="22"
							rx="11"
							fill={item.active ? 'rgba(20, 44, 40, 0.96)' : 'rgba(15, 33, 30, 0.84)'}
							stroke={item.active ? item.zone.glowHex : 'rgba(140, 225, 188, 0.22)'}
							stroke-width="1"
						/>
						<text
							x="0"
							y="3.5"
							text-anchor="middle"
							font-family="IBM Plex Mono, monospace"
							font-size="9.5"
							font-weight={item.active ? '600' : '500'}
							fill={item.active ? '#edf2ee' : '#b3c4bc'}
						>
							{item.zone.indexLabel} · {item.zone.shortTitle[lang]}
						</text>
					</g>
				</g>
			{/each}
		</g>
	</svg>
</div>

<style>
	.fallback-map-wrap {
		position: absolute;
		inset: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 2.5rem 0.75rem 1.75rem;
	}

	.fallback-map-svg {
		width: 100%;
		height: 100%;
		max-width: 100%;
		max-height: 100%;
		overflow: visible;
	}

	.edge-path {
		transition:
			stroke 220ms ease,
			stroke-width 220ms ease,
			opacity 220ms ease;
	}

	.edge-path-active {
		opacity: 0.95;
	}

	.map-node {
		cursor: pointer;
		transition: transform 320ms var(--ease-out-expo);
	}

	.map-node:focus-visible {
		outline: none;
	}

	.map-node:focus-visible polygon:last-of-type {
		stroke: #ffffff;
		stroke-width: 2.5;
	}

	.node-pulse-ring {
		transform-box: fill-box;
		transform-origin: center;
		animation: zone-map-pulse 0.9s var(--ease-out-expo) 1 forwards;
	}

	@keyframes zone-map-pulse {
		0% {
			opacity: 0.95;
			transform: scale(0.95);
		}
		100% {
			opacity: 0;
			transform: scale(1.68);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.map-node,
		.edge-path {
			transition: none !important;
		}

		.node-pulse-ring,
		.edge-pulse-dot {
			display: none;
		}
	}
</style>
