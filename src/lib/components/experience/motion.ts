export type ExperienceLayerId = 'platform' | 'security' | 'workflow';

export const LAYER_ORDER: readonly ExperienceLayerId[] = [
	'platform',
	'security',
	'workflow'
] as const;

export interface LayerMeta {
	id: ExperienceLayerId;
	indexLabel: string;
	caseSlug: string;
	labScenarioId: 'iot' | 'release' | 'competition';
	accentHex: string;
	edgeHex: string;
	slabHex: string;
	emissiveHex: string;
	assembledY: number;
	expandedY: number;
	cameraFocusOffset: [number, number, number];
}

export const LAYER_META: Record<ExperienceLayerId, LayerMeta> = {
	platform: {
		id: 'platform',
		indexLabel: '01',
		caseSlug: 'real-time-iot-monitoring',
		labScenarioId: 'iot',
		accentHex: '#8ce1bc',
		edgeHex: '#59b997',
		slabHex: '#173832',
		emissiveHex: '#0b4b3f',
		assembledY: -0.46,
		expandedY: -1.48,
		cameraFocusOffset: [0.35, -0.35, 0.2]
	},
	security: {
		id: 'security',
		indexLabel: '02',
		caseSlug: 'automated-software-delivery',
		labScenarioId: 'release',
		accentHex: '#8ce1bc',
		edgeHex: '#00a691',
		slabHex: '#10443d',
		emissiveHex: '#00685b',
		assembledY: 0,
		expandedY: 0,
		cameraFocusOffset: [0, 0.1, -0.3]
	},
	workflow: {
		id: 'workflow',
		indexLabel: '03',
		caseSlug: 'grassroots-competition-automation',
		labScenarioId: 'competition',
		accentHex: '#cd955c',
		edgeHex: '#d8a571',
		slabHex: '#2c332b',
		emissiveHex: '#5e4020',
		assembledY: 0.46,
		expandedY: 1.48,
		cameraFocusOffset: [-0.32, 0.52, 0.12]
	}
};

export interface PointerOffset {
	x: number;
	y: number;
}

export interface CameraPose {
	position: [number, number, number];
	target: [number, number, number];
}

export function getLayerTargetY(
	id: ExperienceLayerId,
	expanded: boolean,
	activeLayer: ExperienceLayerId
): number {
	const meta = LAYER_META[id];
	const base = expanded ? meta.expandedY : meta.assembledY;
	if (id !== activeLayer) {
		// Push non-active layers subtly away from the focal slab when expanded
		if (!expanded) return base;
		const activeBase = LAYER_META[activeLayer].expandedY;
		if (base < activeBase) return base - 0.14;
		if (base > activeBase) return base + 0.14;
		return base;
	}
	return expanded ? base + 0.08 : base + 0.18;
}

export function getCameraPose(
	activeLayer: ExperienceLayerId,
	expanded: boolean,
	pointer: PointerOffset = { x: 0, y: 0 }
): CameraPose {
	const meta = LAYER_META[activeLayer];
	const basePos: [number, number, number] = expanded ? [6.4, 4.95, 7.6] : [5.6, 3.85, 6.7];
	const [ox, oy, oz] = meta.cameraFocusOffset;
	const focusScale = expanded ? 0.85 : 0.45;

	return {
		position: [
			basePos[0] + ox * focusScale + pointer.x * 0.45,
			basePos[1] + oy * focusScale - pointer.y * 0.25,
			basePos[2] + oz * focusScale
		],
		target: [0, expanded ? meta.expandedY * 0.28 : meta.assembledY * 0.35 + 0.05, 0]
	};
}

export function detectWebGL2Support(): boolean {
	if (typeof window === 'undefined' || typeof document === 'undefined') {
		return false;
	}
	try {
		const canvas = document.createElement('canvas');
		const gl = canvas.getContext('webgl2', {
			antialias: true,
			alpha: true,
			powerPreference: 'high-performance'
		});
		if (!gl) return false;
		const loseCtx = gl.getExtension('WEBGL_lose_context');
		loseCtx?.loseContext();
		return true;
	} catch {
		return false;
	}
}

export function prefersReducedMotion(): boolean {
	if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
		return false;
	}
	return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function getAdaptiveDpr(): number {
	if (typeof window === 'undefined') return 1;
	return Math.min(window.devicePixelRatio || 1, 2);
}

/** Vertical anchors for the slab thickness, keeping data conduits flush with faces. */
export const SLAB_WIDTH = 3.5;
export const SLAB_DEPTH = 2.65;
export const SLAB_HEIGHT = 0.18;

/** X/Z anchor coordinates where inter-layer vertical data paths meet the slabs. */
export const CONDUIT_ANCHORS: ReadonlyArray<{
	id: string;
	x: number;
	z: number;
	color: string;
}> = [
	{ id: 'ingest', x: -1.15, z: -0.62, color: '#8ce1bc' },
	{ id: 'verify', x: 0.0, z: 0.0, color: '#8ce1bc' },
	{ id: 'telemetry', x: -0.82, z: 0.68, color: '#59b997' },
	{ id: 'output', x: 1.12, z: 0.35, color: '#cd955c' }
];
