<script lang="ts">
	import type { Locale } from '$lib/shared';
	import type { LabScenarioId, SimulationStatus } from '../entities/simulation';
	import { LAB_GATE_SPEC, LAB_TOPOLOGY_NODES, type LabTopologyNode } from '../entities/topology';

	interface Props {
		lang: Locale;
		scenarioId: LabScenarioId;
		status: SimulationStatus;
		activeStageIndex: number;
		interactive?: boolean;
		includeNodeAttr?: boolean;
		onSelectScenario?: (id: LabScenarioId) => void;
	}

	let {
		lang,
		scenarioId,
		status,
		activeStageIndex,
		interactive = true,
		includeNodeAttr = true,
		onSelectScenario
	}: Props = $props();

	function diamondPoints(cx: number, cy: number, rx: number, ry: number): string {
		return `${cx},${cy - ry} ${cx + rx},${cy} ${cx},${cy + ry} ${cx - rx},${cy}`;
	}

	function leftSidePoints(cx: number, cy: number, rx: number, ry: number, depth: number): string {
		return `${cx - rx},${cy} ${cx},${cy + ry} ${cx},${cy + ry + depth} ${cx - rx},${cy + depth}`;
	}

	function rightSidePoints(cx: number, cy: number, rx: number, ry: number, depth: number): string {
		return `${cx + rx},${cy} ${cx},${cy + ry} ${cx},${cy + ry + depth} ${cx + rx},${cy + depth}`;
	}

	function buildSignalPath(node: LabTopologyNode): string {
		const startX = node.map2D.x;
		const startY = node.map2D.y;
		const endX = LAB_GATE_SPEC.map2D.x;
		const endY = LAB_GATE_SPEC.map2D.y;
		const midX = (startX + endX) / 2;
		const midY = (startY + endY) / 2 - (node.scenarioId === 'iot' ? 0 : 18);
		return `M ${startX} ${startY} Q ${midX} ${midY} ${endX} ${endY}`;
	}

	function getPacketPoint(node: LabTopologyNode, t: number): { x: number; y: number } {
		const startX = node.map2D.x;
		const startY = node.map2D.y;
		const endX = LAB_GATE_SPEC.map2D.x;
		const endY = LAB_GATE_SPEC.map2D.y;
		const midX = (startX + endX) / 2;
		const midY = (startY + endY) / 2 - (node.scenarioId === 'iot' ? 0 : 18);
		const inv = 1 - t;
		return {
			x: inv * inv * startX + 2 * inv * t * midX + t * t * endX,
			y: inv * inv * startY + 2 * inv * t * midY + t * t * endY
		};
	}

	function handleNodeKeydown(event: KeyboardEvent, id: LabScenarioId) {
		if (!interactive) return;
		if (event.key === 'Enter' || event.key === ' ') {
			event.preventDefault();
			onSelectScenario?.(id);
		}
	}

	const mapLabel = $derived(
		lang === 'id'
			? 'Topologi 2D isometrik interaktif dengan tiga sistem dan gerbang keamanan terpusat'
			: 'Interactive 2D isometric topology showing three systems and the central security gate'
	);

	const gatePalette = $derived.by(() => {
		if (status === 'blocked') {
			return {
				stroke: '#F87171',
				fillTop: '#311919',
				fillLeft: '#241212',
				fillRight: '#1A0D0D',
				glow: '#F87171',
				accent: '#CD955C',
				badgeBg: 'rgba(248, 113, 113, 0.16)'
			};
		}
		if (status === 'passed') {
			return {
				stroke: '#8CE1BC',
				fillTop: '#164239',
				fillLeft: '#0F2E28',
				fillRight: '#0C241F',
				glow: '#8CE1BC',
				accent: '#8CE1BC',
				badgeBg: 'rgba(140, 225, 188, 0.16)'
			};
		}
		if (status === 'running') {
			return {
				stroke: '#59D2B0',
				fillTop: '#143B34',
				fillLeft: '#0F2C27',
				fillRight: '#0B221E',
				glow: '#8CE1BC',
				accent: '#35B49F',
				badgeBg: 'rgba(53, 180, 159, 0.16)'
			};
		}
		return {
			stroke: '#35B49F',
			fillTop: '#15312C',
			fillLeft: '#102622',
			fillRight: '#0C1E1B',
			glow: '#35B49F',
			accent: '#59B997',
			badgeBg: 'rgba(15, 33, 30, 0.72)'
		};
	});

	const activeNode = $derived(
		LAB_TOPOLOGY_NODES.find((node) => node.scenarioId === scenarioId) ?? LAB_TOPOLOGY_NODES[0]
	);

	const packetT = $derived.by(() => {
		if (status === 'idle') return 0.34;
		if (status === 'blocked') return 0.76;
		if (status === 'passed') return 0.92;
		if (activeStageIndex <= 0) return 0.28;
		if (activeStageIndex === 1) return 0.56;
		return 0.84;
	});

	const activePacketPos = $derived(getPacketPoint(activeNode, packetT));
	const outflowActive = $derived(
		status === 'passed' || (status === 'running' && activeStageIndex >= 3)
	);
	const signalPaths = $derived(
		LAB_TOPOLOGY_NODES.map((node) => {
			const isActive = node.scenarioId === scenarioId;
			return {
				node,
				isActive,
				pathD: buildSignalPath(node),
				strokeColor: !isActive
					? '#2C5C53'
					: status === 'blocked'
						? '#F87171'
						: status === 'passed'
							? '#8CE1BC'
							: node.glowHex
			};
		})
	);

	const islandItems = $derived(
		LAB_TOPOLOGY_NODES.map((node) => {
			const isActive = node.scenarioId === scenarioId;
			return {
				node,
				isActive,
				lift: isActive ? -6 : 0,
				strokeHex: !isActive
					? '#34635A'
					: status === 'passed'
						? '#8CE1BC'
						: status === 'blocked'
							? '#CD955C'
							: node.glowHex
			};
		})
	);

	const outputLabel = $derived(
		status === 'blocked'
			? lang === 'id'
				? 'Dihentikan'
				: 'Halted'
			: status === 'passed'
				? lang === 'id'
					? 'Terverifikasi'
					: 'Verified'
				: lang === 'id'
					? 'Output'
					: 'Output'
	);
</script>

<div class="lab-fallback-wrap">
	<svg
		viewBox="0 0 760 330"
		class="lab-fallback-svg"
		role={interactive ? 'group' : 'img'}
		aria-label={mapLabel}
		preserveAspectRatio="xMidYMid meet"
	>
		<defs>
			<radialGradient id="lab-topology-glow" cx="50%" cy="40%" r="55%">
				<stop offset="0%" stop-color={gatePalette.glow} stop-opacity="0.22" />
				<stop offset="62%" stop-color="#0f211e" stop-opacity="0.06" />
				<stop offset="100%" stop-color="#0f211e" stop-opacity="0" />
			</radialGradient>
			<pattern id="lab-iso-grid" width="48" height="28" patternUnits="userSpaceOnUse">
				<path
					d="M 24 0 L 48 14 L 24 28 L 0 14 Z"
					fill="none"
					stroke="rgba(140, 225, 188, 0.08)"
					stroke-width="1"
				/>
			</pattern>
			<filter id="lab-node-glow" x="-40%" y="-40%" width="180%" height="180%">
				<feGaussianBlur stdDeviation="4" result="blur" />
				<feMerge>
					<feMergeNode in="blur" />
					<feMergeNode in="SourceGraphic" />
				</feMerge>
			</filter>
		</defs>

		<!-- Architectural background -->
		<rect x="0" y="0" width="760" height="330" fill="url(#lab-iso-grid)" />
		<ellipse cx="380" cy="142" rx="340" ry="132" fill="url(#lab-topology-glow)" />

		<!-- Downstream Verified Output path (from Central Gate upward) -->
		<line
			x1={LAB_GATE_SPEC.map2D.x}
			y1={LAB_GATE_SPEC.map2D.y - 30}
			x2={LAB_GATE_SPEC.map2D.x}
			y2="46"
			stroke={status === 'blocked' ? '#6D3939' : outflowActive ? '#8CE1BC' : '#2C5C53'}
			stroke-width={outflowActive ? 2.8 : 1.75}
			stroke-dasharray={status === 'blocked' ? '4 5' : outflowActive ? undefined : '5 5'}
			opacity={status === 'blocked' ? 0.55 : outflowActive ? 0.96 : 0.65}
		/>
		<g transform={`translate(${LAB_GATE_SPEC.map2D.x}, 32)`}>
			<rect
				x="-46"
				y="-12"
				width="92"
				height="22"
				rx="11"
				fill={status === 'blocked'
					? 'rgba(248, 113, 113, 0.14)'
					: status === 'passed'
						? 'rgba(140, 225, 188, 0.18)'
						: 'rgba(15, 33, 30, 0.78)'}
				stroke={status === 'blocked' ? '#F87171' : status === 'passed' ? '#8CE1BC' : '#356E64'}
				stroke-width="1"
			/>
			<circle
				cx="-30"
				cy="-1"
				r="3.2"
				fill={status === 'blocked' ? '#F87171' : status === 'passed' ? '#8CE1BC' : '#59B997'}
			/>
			<text
				x="4"
				y="2.5"
				text-anchor="middle"
				class="svg-pill-label"
				fill={status === 'blocked' ? '#FCA5A5' : status === 'passed' ? '#8CE1BC' : '#B9CDC4'}
			>
				{outputLabel}
			</text>
		</g>

		<!-- Signal paths connecting the 3 system islands to the central gate -->
		{#each signalPaths as item (item.node.scenarioId)}
			<path
				d={item.pathD}
				fill="none"
				stroke={item.strokeColor}
				stroke-width={item.isActive ? 2.8 : 1.5}
				stroke-dasharray={item.isActive && status === 'running'
					? '7 5'
					: item.isActive
						? undefined
						: '4 5'}
				opacity={item.isActive ? 0.96 : 0.45}
				class={item.isActive && status === 'running' ? 'signal-flow-active' : undefined}
			/>
		{/each}

		<!-- Traveling signal indicator dot along the active path -->
		<circle
			cx={activePacketPos.x}
			cy={activePacketPos.y}
			r={status === 'idle' ? 4.5 : 5.8}
			fill={status === 'blocked' ? '#F87171' : status === 'passed' ? '#8CE1BC' : activeNode.glowHex}
			filter="url(#lab-node-glow)"
			class={status === 'running' ? 'packet-pulse' : undefined}
		/>

		<!-- Central Security & Validation Gate isometric slab -->
		<g
			transform={`translate(${LAB_GATE_SPEC.map2D.x}, ${LAB_GATE_SPEC.map2D.y})`}
			data-topology-gate
		>
			{#if status === 'blocked' || status === 'passed' || status === 'running'}
				<polygon
					points={diamondPoints(0, 0, 68, 36)}
					fill="none"
					stroke={gatePalette.glow}
					stroke-width={status === 'blocked' ? 2 : 1.4}
					stroke-dasharray={status === 'blocked' ? '6 4' : undefined}
					opacity={status === 'blocked' ? 0.85 : 0.55}
				/>
			{/if}

			<polygon points={leftSidePoints(0, 0, 56, 29, 15)} fill={gatePalette.fillLeft} />
			<polygon points={rightSidePoints(0, 0, 56, 29, 15)} fill={gatePalette.fillRight} />
			<polygon
				points={diamondPoints(0, 0, 56, 29)}
				fill={gatePalette.fillTop}
				stroke={gatePalette.stroke}
				stroke-width="1.8"
			/>

			<!-- Shield / prism mark at gate center -->
			{#if status === 'blocked'}
				<path
					d="M -9 -8 L 9 8 M 9 -8 L -9 8"
					stroke="#F87171"
					stroke-width="2.6"
					stroke-linecap="round"
				/>
			{:else if status === 'passed'}
				<path
					d="M -9 0 L -2 7 L 10 -6"
					fill="none"
					stroke="#8CE1BC"
					stroke-width="2.6"
					stroke-linecap="round"
					stroke-linejoin="round"
				/>
			{:else}
				<polygon
					points="0,-10 9,0 0,10 -9,0"
					fill="none"
					stroke={gatePalette.glow}
					stroke-width="2"
				/>
				<circle cx="0" cy="0" r="2.6" fill={gatePalette.glow} />
			{/if}

			<text x="0" y="61" text-anchor="middle" class="svg-gate-title">
				{LAB_GATE_SPEC.label[lang]}
			</text>
			<text x="0" y="75" text-anchor="middle" class="svg-gate-status" fill={gatePalette.glow}>
				{LAB_GATE_SPEC.statusLabels[status][lang]}
			</text>
		</g>

		<!-- Three clickable isometric system islands -->
		{#each islandItems as item (item.node.scenarioId)}
			{#if interactive}
				<g
					class={['svg-island', 'svg-island-btn', item.isActive && 'svg-island-active']}
					transform={`translate(${item.node.map2D.x}, ${item.node.map2D.y + item.lift})`}
					role="button"
					tabindex="0"
					aria-pressed={item.isActive}
					aria-label={`${item.node.shortcut}. ${item.node.label[lang]}`}
					data-topology-node={includeNodeAttr ? item.node.scenarioId : undefined}
					data-topology-svg-node={item.node.scenarioId}
					onclick={() => onSelectScenario?.(item.node.scenarioId)}
					onkeydown={(event) => handleNodeKeydown(event, item.node.scenarioId)}
				>
					{@render islandBody(item)}
				</g>
			{:else}
				<g
					class={['svg-island', item.isActive && 'svg-island-active']}
					transform={`translate(${item.node.map2D.x}, ${item.node.map2D.y + item.lift})`}
					data-topology-node={includeNodeAttr ? item.node.scenarioId : undefined}
					data-topology-svg-node={item.node.scenarioId}
				>
					{@render islandBody(item)}
				</g>
			{/if}
		{/each}
	</svg>
</div>

{#snippet islandBody(item: (typeof islandItems)[number])}
	{#if item.isActive}
		<polygon
			points={diamondPoints(0, 0, 72, 38)}
			fill="none"
			stroke={item.strokeHex}
			stroke-width="1.25"
			opacity="0.48"
		/>
	{/if}

	<polygon
		points={leftSidePoints(0, 0, 60, 31, 14)}
		fill={item.node.scenarioId === 'competition' ? '#1E1E18' : '#0E2420'}
	/>
	<polygon
		points={rightSidePoints(0, 0, 60, 31, 14)}
		fill={item.node.scenarioId === 'competition' ? '#171713' : '#0B1D1A'}
	/>
	<polygon
		points={diamondPoints(0, 0, 60, 31)}
		fill={item.isActive
			? item.node.scenarioId === 'competition'
				? '#2D2B20'
				: '#163B34'
			: item.node.baseHex}
		stroke={item.strokeHex}
		stroke-width={item.isActive ? 2 : 1.25}
	/>

	<!-- Shortcut pill -->
	<circle
		cx="0"
		cy="0"
		r="11"
		fill="rgba(15, 33, 30, 0.85)"
		stroke={item.strokeHex}
		stroke-width="1.25"
	/>
	<text x="0" y="4" text-anchor="middle" class="svg-shortcut" fill={item.strokeHex}>
		{item.node.shortcut}
	</text>

	<text x="0" y="61" text-anchor="middle" class="svg-node-title">
		{item.node.label[lang]}
	</text>
	<text x="0" y="75" text-anchor="middle" class="svg-node-sub">
		{item.node.subtitle[lang]}
	</text>
{/snippet}

<style>
	.lab-fallback-wrap {
		width: 100%;
		height: 100%;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.lab-fallback-svg {
		width: 100%;
		height: 100%;
		max-height: 310px;
		display: block;
	}

	.svg-island {
		transition: transform 220ms cubic-bezier(0.2, 0.8, 0.2, 1);
	}

	.svg-island-btn {
		cursor: pointer;
	}

	.svg-island-btn:focus-visible {
		outline: 2px solid #8ce1bc;
		outline-offset: 4px;
	}

	.svg-shortcut {
		font-family: var(--font-mono);
		font-size: 11px;
		font-weight: 700;
	}

	.svg-node-title {
		font-family: var(--font-sans);
		font-size: 13px;
		font-weight: 600;
		fill: #f0f5f2;
	}

	.svg-node-sub {
		font-family: var(--font-mono);
		font-size: 9.5px;
		fill: #b9cdc4;
		opacity: 0.82;
	}

	.svg-gate-title {
		font-family: var(--font-sans);
		font-size: 11.5px;
		font-weight: 600;
		fill: #e4f1eb;
	}

	.svg-gate-status {
		font-family: var(--font-mono);
		font-size: 10px;
		font-weight: 600;
		letter-spacing: 0.04em;
		text-transform: uppercase;
	}

	.svg-pill-label {
		font-family: var(--font-mono);
		font-size: 9.5px;
		font-weight: 600;
		letter-spacing: 0.04em;
		text-transform: uppercase;
	}

	.signal-flow-active {
		animation: lab-dash-flow 1.1s linear infinite;
	}

	.packet-pulse {
		animation: lab-packet-glow 0.9s ease-in-out infinite alternate;
	}

	@keyframes lab-dash-flow {
		from {
			stroke-dashoffset: 24;
		}
		to {
			stroke-dashoffset: 0;
		}
	}

	@keyframes lab-packet-glow {
		from {
			opacity: 0.72;
		}
		to {
			opacity: 1;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.signal-flow-active,
		.packet-pulse {
			animation: none;
		}

		.svg-island {
			transition: none;
		}
	}
</style>
