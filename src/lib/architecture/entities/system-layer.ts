export type LayerId = 'platform' | 'security' | 'workflow';

export type LabScenarioRef = 'iot' | 'release' | 'competition';

export const LAYER_ORDER: readonly LayerId[] = [
	'platform',
	'security',
	'workflow'
] as const;

export const DEFAULT_ACTIVE_LAYER: LayerId = 'security';
export const DEFAULT_EXPANDED = true;

export interface LayerSpec {
	readonly id: LayerId;
	readonly indexLabel: string;
	readonly caseSlug: string;
	readonly labScenarioId: LabScenarioRef;
	readonly accentHex: string;
	readonly edgeHex: string;
	readonly slabHex: string;
	readonly emissiveHex: string;
	readonly assembledY: number;
	readonly expandedY: number;
	readonly cameraFocusOffset: readonly [number, number, number];
}

export const LAYER_META: Readonly<Record<LayerId, LayerSpec>> = {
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
	readonly x: number;
	readonly y: number;
}

export interface CameraPose {
	readonly position: [number, number, number];
	readonly target: [number, number, number];
}

export interface ConduitAnchor {
	readonly id: string;
	readonly x: number;
	readonly z: number;
	readonly color: string;
}

export interface ConduitSpan {
	readonly center: number;
	readonly length: number;
}

/** Vertical anchors for slab dimensions, keeping conduits flush with faces. */
export const SLAB_WIDTH = 3.5;
export const SLAB_DEPTH = 2.65;
export const SLAB_HEIGHT = 0.18;

/** X/Z anchor coordinates where inter-layer vertical data paths meet the slabs. */
export const CONDUIT_ANCHORS: readonly ConduitAnchor[] = [
	{ id: 'ingest', x: -1.15, z: -0.62, color: '#8ce1bc' },
	{ id: 'verify', x: 0.0, z: 0.0, color: '#8ce1bc' },
	{ id: 'telemetry', x: -0.82, z: 0.68, color: '#59b997' },
	{ id: 'output', x: 1.12, z: 0.35, color: '#cd955c' }
];

const EXPANDED_NON_ACTIVE_OFFSET = 0.14;
const EXPANDED_ACTIVE_LIFT = 0.08;
const ASSEMBLED_ACTIVE_LIFT = 0.18;
const MIN_CONDUIT_LENGTH = 0.18;
const POINTER_ZERO: PointerOffset = { x: 0, y: 0 };

export function isLayerId(value: string): value is LayerId {
	return LAYER_ORDER.includes(value as LayerId);
}

export function getLayerTargetY(
	id: LayerId,
	expanded: boolean,
	activeLayer: LayerId
): number {
	const meta = LAYER_META[id];
	const base = expanded ? meta.expandedY : meta.assembledY;

	if (id === activeLayer) {
		return base + (expanded ? EXPANDED_ACTIVE_LIFT : ASSEMBLED_ACTIVE_LIFT);
	}

	if (!expanded) {
		return base;
	}

	// Push non-active layers subtly away from the focal slab when expanded
	const activeBase = LAYER_META[activeLayer].expandedY;
	if (base < activeBase) return base - EXPANDED_NON_ACTIVE_OFFSET;
	if (base > activeBase) return base + EXPANDED_NON_ACTIVE_OFFSET;
	return base;
}

export function getCameraPose(
	activeLayer: LayerId,
	expanded: boolean,
	pointer: PointerOffset = POINTER_ZERO
): CameraPose {
	const meta = LAYER_META[activeLayer];
	const basePos: readonly [number, number, number] = expanded
		? [6.4, 4.95, 7.6]
		: [5.6, 3.85, 6.7];
	const [ox, oy, oz] = meta.cameraFocusOffset;
	const focusScale = expanded ? 0.85 : 0.45;
	const targetY = expanded ? meta.expandedY * 0.28 : meta.assembledY * 0.35 + 0.05;

	return {
		position: [
			basePos[0] + ox * focusScale + pointer.x * 0.45,
			basePos[1] + oy * focusScale - pointer.y * 0.25,
			basePos[2] + oz * focusScale
		],
		target: [0, targetY, 0]
	};
}

export function getConduitSpan(yBottom: number, yTop: number): ConduitSpan {
	return {
		center: (yBottom + yTop) / 2,
		length: Math.max(MIN_CONDUIT_LENGTH, yTop - yBottom)
	};
}

export function clampPointerOffset(nx: number, ny: number): PointerOffset {
	return {
		x: Math.max(-1, Math.min(1, nx)),
		y: Math.max(-1, Math.min(1, ny))
	};
}
