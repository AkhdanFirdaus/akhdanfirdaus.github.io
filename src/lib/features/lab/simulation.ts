import type { LabScenarioId } from '$lib/content/schema';
import { getLabScenario, resolveScenarioId, type LabCondition, type LabScenario } from './scenarios';

export type SimulationStatus = 'idle' | 'running' | 'passed' | 'blocked';

export type StageVisualState = 'pending' | 'active' | 'passed' | 'blocked' | 'skipped';

export interface SimulationState {
	scenarioId: LabScenarioId;
	conditionId: string;
	status: SimulationStatus;
	/** Zero-based index of the currently active or halted stage; -1 when idle. */
	currentStageIndex: number;
	stageStates: StageVisualState[];
	runId: number;
	didFallbackScenario: boolean;
}

export function getActiveCondition(scenario: LabScenario, conditionId?: string): LabCondition {
	return scenario.conditions.find((item) => item.id === conditionId) ?? scenario.conditions[0];
}

function buildPendingStages(scenario: LabScenario): StageVisualState[] {
	return scenario.stages.map(() => 'pending');
}

export function createInitialState(
	scenarioId?: string | null,
	conditionId?: string | null
): SimulationState {
	const resolvedId = resolveScenarioId(scenarioId);
	const didFallbackScenario = Boolean(scenarioId && scenarioId !== resolvedId);
	const scenario = getLabScenario(resolvedId);
	const condition = getActiveCondition(scenario, conditionId ?? undefined);

	return {
		scenarioId: resolvedId,
		conditionId: condition.id,
		status: 'idle',
		currentStageIndex: -1,
		stageStates: buildPendingStages(scenario),
		runId: 0,
		didFallbackScenario
	};
}

export function selectScenario(
	state: SimulationState,
	scenarioId?: string | null
): SimulationState {
	const resolvedId = resolveScenarioId(scenarioId);
	const didFallbackScenario = Boolean(scenarioId && scenarioId !== resolvedId);
	const scenario = getLabScenario(resolvedId);

	return {
		scenarioId: resolvedId,
		conditionId: scenario.conditions[0].id,
		status: 'idle',
		currentStageIndex: -1,
		stageStates: buildPendingStages(scenario),
		runId: state.runId + 1,
		didFallbackScenario
	};
}

export function selectCondition(state: SimulationState, conditionId: string): SimulationState {
	const scenario = getLabScenario(state.scenarioId);
	const condition = getActiveCondition(scenario, conditionId);

	return {
		...state,
		conditionId: condition.id,
		status: 'idle',
		currentStageIndex: -1,
		stageStates: buildPendingStages(scenario),
		runId: state.runId + 1
	};
}

export function startSimulation(state: SimulationState): SimulationState {
	const scenario = getLabScenario(state.scenarioId);
	const stageStates = buildPendingStages(scenario);
	stageStates[0] = 'active';

	return {
		...state,
		status: 'running',
		currentStageIndex: 0,
		stageStates,
		runId: state.runId + 1
	};
}

export function advanceStep(state: SimulationState): SimulationState {
	if (state.status !== 'running') {
		return state;
	}

	const scenario = getLabScenario(state.scenarioId);
	const condition = getActiveCondition(scenario, state.conditionId);
	const idx = state.currentStageIndex;
	const nextStages = [...state.stageStates];

	if (
		condition.outcome === 'blocked' &&
		typeof condition.blockAtStageIndex === 'number' &&
		idx === condition.blockAtStageIndex
	) {
		nextStages[idx] = 'blocked';
		for (let i = idx + 1; i < nextStages.length; i++) {
			nextStages[i] = 'skipped';
		}
		return {
			...state,
			status: 'blocked',
			stageStates: nextStages
		};
	}

	nextStages[idx] = 'passed';

	if (idx >= scenario.stages.length - 1) {
		return {
			...state,
			status: 'passed',
			stageStates: nextStages
		};
	}

	const nextIdx = idx + 1;
	nextStages[nextIdx] = 'active';

	return {
		...state,
		status: 'running',
		currentStageIndex: nextIdx,
		stageStates: nextStages
	};
}

export function resetSimulation(state: SimulationState): SimulationState {
	const scenario = getLabScenario(state.scenarioId);
	return {
		...state,
		status: 'idle',
		currentStageIndex: -1,
		stageStates: buildPendingStages(scenario),
		runId: state.runId + 1
	};
}

export interface SimulationRunnerOptions {
	stepDelayMs?: number;
	onUpdate: (state: SimulationState) => void;
	setTimer?: (callback: () => void, ms: number) => ReturnType<typeof setTimeout>;
	clearTimer?: (handle: ReturnType<typeof setTimeout>) => void;
}

export function createSimulationRunner(options: SimulationRunnerOptions) {
	const stepDelayMs = options.stepDelayMs ?? 380;
	const setTimer = options.setTimer ?? ((cb, ms) => setTimeout(cb, ms));
	const clearTimer = options.clearTimer ?? ((handle) => clearTimeout(handle));

	let activeTimer: ReturnType<typeof setTimeout> | null = null;
	let activeToken = 0;

	function cancel() {
		activeToken += 1;
		if (activeTimer !== null) {
			clearTimer(activeTimer);
			activeTimer = null;
		}
	}

	function run(fromState: SimulationState): SimulationState {
		cancel();
		const token = activeToken;
		let current = startSimulation(fromState);
		options.onUpdate(current);

		const tick = () => {
			if (token !== activeToken) {
				return;
			}
			current = advanceStep(current);
			options.onUpdate(current);

			if (current.status === 'running') {
				activeTimer = setTimer(tick, stepDelayMs);
			} else {
				activeTimer = null;
			}
		};

		activeTimer = setTimer(tick, stepDelayMs);
		return current;
	}

	return {
		run,
		cancel
	};
}
