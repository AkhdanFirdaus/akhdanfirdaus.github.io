<script lang="ts">
	import type {
		ArchitectureEdge,
		ArchitectureLayer,
		ArchitectureNode,
		CaseStudyLocalized
	} from '$lib/work/entities/case-study';
	import type { Locale } from '$lib/shared';
	import type { LocalizedText } from '$lib/shared/i18n';

	type DiagramNode = ArchitectureNode | CaseStudyLocalized['architecture']['nodes'][number];
	type DiagramEdge = ArchitectureEdge | CaseStudyLocalized['architecture']['edges'][number];

	interface Props {
		nodes: readonly DiagramNode[];
		edges: readonly DiagramEdge[];
		title?: string;
		lang?: Locale;
	}

	let { nodes, edges, title, lang = 'en' }: Props = $props();

	const VIEW_W = 1280;
	const VIEW_H = 310;
	const PAD_X = 28;
	const PAD_Y = 72;
	const NODE_W = 176;
	const NODE_H = 88;
	const PILL_H = 18;
	const ARROW_OFFSET = 6;

	interface NormXBounds {
		min: number;
		span: number;
	}

	const LAYER_STYLE: Record<ArchitectureLayer, { bar: string; badge: string }> = {
		edge: { bar: 'var(--ink-muted)', badge: 'EDGE' },
		platform: { bar: 'var(--accent-reading)', badge: 'PLATFORM' },
		security: { bar: 'var(--accent-teal)', badge: 'SECURITY' },
		data: { bar: 'var(--ink-secondary)', badge: 'DATA' },
		workflow: { bar: 'var(--accent-copper)', badge: 'WORKFLOW' }
	};

	function resolveText(value: string | LocalizedText | undefined): string {
		if (!value) return '';
		if (typeof value === 'string') return value;
		return value[lang] ?? value.en ?? '';
	}

	function computeNormXBounds(items: readonly DiagramNode[]): NormXBounds {
		if (items.length === 0) return { min: 0, span: 0 };
		let min = items[0].x;
		let max = items[0].x;
		for (const item of items) {
			if (item.x < min) min = item.x;
			if (item.x > max) max = item.x;
		}
		return { min, span: max - min };
	}

	function mapX(normX: number, bounds: NormXBounds): number {
		if (bounds.span === 0) return VIEW_W / 2;
		const minCx = PAD_X + NODE_W / 2;
		const maxCx = VIEW_W - PAD_X - NODE_W / 2;
		return minCx + ((normX - bounds.min) / bounds.span) * (maxCx - minCx);
	}

	function mapY(normY: number): number {
		return PAD_Y + (normY / 100) * (VIEW_H - PAD_Y * 2);
	}

	function estimatePillWidth(label: string): number {
		return Math.max(40, label.length * 6.2 + 16);
	}

	const xBounds = $derived(computeNormXBounds(nodes));

	const mappedNodes = $derived(
		nodes.map((node) => {
			const cx = mapX(node.x, xBounds);
			const cy = mapY(node.y);
			const detail = resolveText(node.detail);
			return {
				id: node.id,
				label: resolveText(node.label),
				detail,
				detailLines: wrapLines(detail, 26),
				layer: node.layer,
				styleMeta: LAYER_STYLE[node.layer] ?? LAYER_STYLE.platform,
				cx,
				cy,
				x: cx - NODE_W / 2,
				y: cy - NODE_H / 2
			};
		})
	);

	const nodeLookup = $derived(new Map(mappedNodes.map((n) => [n.id, n])));

	const mappedEdges = $derived(
		edges
			.map((edge, idx) => {
				const source = nodeLookup.get(edge.from);
				const target = nodeLookup.get(edge.to);
				if (!source || !target) return null;

				const goingRight = target.cx >= source.cx;
				const startX = goingRight ? source.x + NODE_W : source.x;
				const startY = source.cy;
				const endX = goingRight
					? target.x - ARROW_OFFSET
					: target.x + NODE_W + ARROW_OFFSET;
				const endY = target.cy;
				const ctrlOffset = Math.max(24, Math.abs(endX - startX) * 0.45);
				const c1x = goingRight ? startX + ctrlOffset : startX - ctrlOffset;
				const c2x = goingRight ? endX - ctrlOffset : endX + ctrlOffset;
				const label = resolveText(edge.label);
				const pillWidth = label ? estimatePillWidth(label) : 0;

				return {
					id: `${edge.from}-${edge.to}-${idx}`,
					d: `M ${startX} ${startY} C ${c1x} ${startY}, ${c2x} ${endY}, ${endX} ${endY}`,
					midX: (startX + endX) / 2,
					midY: (startY + endY) / 2 - 16,
					label,
					pillWidth,
					dashed: edge.variant === 'dashed'
				};
			})
			.filter((item): item is NonNullable<typeof item> => item !== null)
	);

	const labeledEdges = $derived(mappedEdges.filter((edge) => edge.label.length > 0));

	const uid = $derived(
		`arch-diagram-${nodes.map((n) => n.id).join('-').replace(/[^a-zA-Z0-9-]/g, '')}`
	);

	function wrapLines(text: string, maxChars: number): string[] {
		const words = text.trim().split(/\s+/);
		const lines: string[] = [];
		let current = '';

		for (const word of words) {
			if (!current) {
				current = word;
			} else if (`${current} ${word}`.length <= maxChars) {
				current = `${current} ${word}`;
			} else {
				lines.push(current);
				current = word;
			}
			if (lines.length === 2) break;
		}
		if (current && lines.length < 2) {
			lines.push(current);
		}
		return lines;
	}
</script>

<figure class="arch-figure">
	{#if title}
		<figcaption class="arch-caption">
			<span class="font-mono-label arch-caption-tag">Diagram</span>
			<span>{title}</span>
		</figcaption>
	{/if}

	<div class="arch-scroll">
		<svg
			class="arch-svg"
			viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
			role="img"
			aria-labelledby={`${uid}-title ${uid}-desc`}
			preserveAspectRatio="xMidYMid meet"
		>
			<title id={`${uid}-title`}>{title ?? 'Conceptual architecture diagram'}</title>
			<desc id={`${uid}-desc`}>
				{mappedNodes.map((n) => `${n.label} (${n.detail})`).join(' -> ')}
			</desc>

			<defs>
				<pattern
					id={`${uid}-grid`}
					width="32"
					height="32"
					patternUnits="userSpaceOnUse"
				>
					<path
						d="M 32 0 L 0 0 0 32"
						fill="none"
						stroke="var(--border-subtle)"
						stroke-width="0.7"
					/>
				</pattern>
				<marker
					id={`${uid}-arrow`}
					viewBox="0 0 10 10"
					refX="8.5"
					refY="5"
					markerWidth="6.5"
					markerHeight="6.5"
					orient="auto-start-reverse"
				>
					<path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="var(--accent-reading)" />
				</marker>
				<marker
					id={`${uid}-arrow-muted`}
					viewBox="0 0 10 10"
					refX="8.5"
					refY="5"
					markerWidth="6.5"
					markerHeight="6.5"
					orient="auto-start-reverse"
				>
					<path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="var(--ink-muted)" />
				</marker>
			</defs>

			<!-- Layer 1: Backdrop grid and directed wire paths -->
			<rect x="0" y="0" width={VIEW_W} height={VIEW_H} fill={`url(#${uid}-grid)`} rx="12" />

			<g class="arch-edges">
				{#each mappedEdges as edge (edge.id)}
					<path
						class="arch-edge"
						d={edge.d}
						fill="none"
						stroke={edge.dashed ? 'var(--ink-muted)' : 'var(--accent-reading)'}
						stroke-width="1.8"
						stroke-dasharray={edge.dashed ? '5 4' : undefined}
						marker-end={`url(#${uid}-${edge.dashed ? 'arrow-muted' : 'arrow'})`}
					/>
				{/each}
			</g>

			<!-- Layer 2: Architecture node cards -->
			<g class="arch-nodes">
				{#each mappedNodes as node (node.id)}
					<g class="arch-node">
						<rect
							x={node.x}
							y={node.y}
							width={NODE_W}
							height={NODE_H}
							rx="9"
							fill="var(--surface-card)"
							stroke="var(--border-strong)"
							stroke-width="1.2"
						/>
						<!-- Layer accent bar -->
						<rect
							x={node.x + 1}
							y={node.y + 1}
							width={NODE_W - 2}
							height="4"
							rx="2"
							fill={node.styleMeta.bar}
						/>
						<text
							x={node.x + 12}
							y={node.y + 22}
							class="arch-layer-badge"
							fill={node.styleMeta.bar}
						>
							{node.styleMeta.badge}
						</text>
						<text x={node.x + 12} y={node.y + 42} class="arch-node-title">
							{node.label}
						</text>
						{#each node.detailLines as line, lineIdx (lineIdx)}
							<text x={node.x + 12} y={node.y + 59 + lineIdx * 13} class="arch-node-detail">
								{line}
							</text>
						{/each}
					</g>
				{/each}
			</g>

			<!-- Layer 3: Edge label pills rendered above wires and nodes -->
			<g class="arch-edge-labels">
				{#each labeledEdges as edge (edge.id)}
					<g class="arch-edge-label-pill">
						<rect
							x={edge.midX - edge.pillWidth / 2}
							y={edge.midY - PILL_H / 2}
							width={edge.pillWidth}
							height={PILL_H}
							rx={PILL_H / 2}
							fill="var(--surface-card)"
							stroke="var(--border-strong)"
							stroke-width="1"
						/>
						<text
							x={edge.midX}
							y={edge.midY + 3.5}
							text-anchor="middle"
							class="arch-edge-label"
						>
							{edge.label}
						</text>
					</g>
				{/each}
			</g>
		</svg>
	</div>
</figure>

<style>
	.arch-figure {
		margin: 0;
		display: flex;
		flex-direction: column;
		gap: 0.7rem;
		min-width: 0;
		max-width: 100%;
	}

	.arch-caption {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.55rem;
		font-size: 0.85rem;
		color: var(--ink-secondary);
	}

	.arch-caption-tag {
		font-size: 0.68rem;
		color: var(--accent-reading);
		background: var(--accent-reading-soft);
		padding: 0.18rem 0.5rem;
		border-radius: var(--radius-pill);
	}

	.arch-scroll {
		width: 100%;
		min-width: 0;
		max-width: 100%;
		overflow-x: auto;
		-webkit-overflow-scrolling: touch;
		border-radius: var(--radius-md);
		border: 1px solid var(--border-subtle);
		background: var(--surface-subtle);
	}

	.arch-svg {
		display: block;
		width: 100%;
		min-width: 780px;
		height: auto;
	}

	.arch-layer-badge {
		font-family: var(--font-mono);
		font-size: 8.5px;
		font-weight: 600;
		letter-spacing: 0.08em;
	}

	.arch-node-title {
		font-family: var(--font-sans);
		font-size: 13px;
		font-weight: 600;
		fill: var(--ink-primary);
	}

	.arch-node-detail {
		font-family: var(--font-sans);
		font-size: 10.2px;
		fill: var(--ink-muted);
	}

	.arch-edge-label {
		font-family: var(--font-mono);
		font-size: 9.2px;
		font-weight: 500;
		fill: var(--ink-secondary);
	}
</style>
