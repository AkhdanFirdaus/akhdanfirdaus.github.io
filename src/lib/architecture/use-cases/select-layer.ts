import {
	DEFAULT_ACTIVE_LAYER,
	DEFAULT_EXPANDED,
	isLayerId,
	LAYER_ORDER,
	type LayerId,
	type PointerOffset
} from '../entities/system-layer';

export interface ArchitectureState {
	readonly activeLayer: LayerId;
	readonly expanded: boolean;
	readonly pointerOffset: PointerOffset;
}

export interface ArchitectureController {
	getState(): ArchitectureState;
	select(layerId: string): ArchitectureState;
	toggleExpanded(): ArchitectureState;
	navigateByKey(
		currentIndex: number,
		key: string
	): {
		state: ArchitectureState;
		nextLayerId: LayerId | null;
	};
	setPointerOffset(offset: PointerOffset): ArchitectureState;
	resetPointerOffset(): ArchitectureState;
}

export function selectLayer(requested: string, fallback: LayerId = DEFAULT_ACTIVE_LAYER): LayerId {
	if (!isLayerId(requested)) {
		return fallback;
	}
	return requested;
}

export function toggleAssembly(expanded: boolean): boolean {
	return !expanded;
}

export function resolveNextLayerIndex(currentIndex: number, key: string): number | null {
	const count = LAYER_ORDER.length;
	if (count === 0) return null;

	switch (key) {
		case 'ArrowRight':
		case 'ArrowDown':
			return (currentIndex + 1) % count;
		case 'ArrowLeft':
		case 'ArrowUp':
			return (currentIndex - 1 + count) % count;
		case 'Home':
			return 0;
		case 'End':
			return count - 1;
		default:
			return null;
	}
}

export function getNextLayerOnKey(currentIndex: number, key: string): LayerId | null {
	const nextIndex = resolveNextLayerIndex(currentIndex, key);
	if (nextIndex === null) {
		return null;
	}
	return LAYER_ORDER[nextIndex];
}

export function createArchitectureController(
	initialLayer: LayerId = DEFAULT_ACTIVE_LAYER,
	initialExpanded: boolean = DEFAULT_EXPANDED
): ArchitectureController {
	let state: ArchitectureState = {
		activeLayer: selectLayer(initialLayer),
		expanded: initialExpanded,
		pointerOffset: { x: 0, y: 0 }
	};

	return {
		getState() {
			return state;
		},
		select(layerId: string) {
			const nextLayer = selectLayer(layerId, state.activeLayer);
			if (nextLayer === state.activeLayer) return state;
			state = { ...state, activeLayer: nextLayer };
			return state;
		},
		toggleExpanded() {
			state = { ...state, expanded: toggleAssembly(state.expanded) };
			return state;
		},
		navigateByKey(currentIndex: number, key: string) {
			const nextLayerId = getNextLayerOnKey(currentIndex, key);
			if (!nextLayerId) {
				return { state, nextLayerId: null };
			}
			state = { ...state, activeLayer: nextLayerId };
			return { state, nextLayerId };
		},
		setPointerOffset(offset: PointerOffset) {
			state = { ...state, pointerOffset: offset };
			return state;
		},
		resetPointerOffset() {
			if (state.pointerOffset.x === 0 && state.pointerOffset.y === 0) {
				return state;
			}
			state = { ...state, pointerOffset: { x: 0, y: 0 } };
			return state;
		}
	};
}
