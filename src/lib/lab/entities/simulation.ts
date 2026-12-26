import type { LocalizedText } from '$lib/shared/i18n';

export type LabScenarioId = 'release' | 'iot' | 'competition';

export type ScenarioConditionOutcome = 'pass' | 'blocked';

export type SimulationStatus = 'idle' | 'running' | 'passed' | 'blocked';

export type StageStatus = 'pending' | 'active' | 'passed' | 'blocked' | 'skipped';

export interface LabStage {
	id: string;
	label: LocalizedText;
	description: LocalizedText;
	passDetail: LocalizedText;
	blockedDetail?: LocalizedText;
}

export interface ScenarioCondition {
	id: string;
	outcome: ScenarioConditionOutcome;
	label: LocalizedText;
	summary: LocalizedText;
	/** Zero-based index of the stage that blocks the pipeline when outcome is 'blocked'. */
	blockAtStageIndex?: number;
	resultTitle: LocalizedText;
	resultMessage: LocalizedText;
}

export interface LabScenario {
	id: LabScenarioId;
	title: LocalizedText;
	subtitle: LocalizedText;
	disclaimer: LocalizedText;
	relatedCaseSlug: string;
	stages: LabStage[];
	conditions: ScenarioCondition[];
}

export interface SimulationState {
	scenarioId: LabScenarioId;
	conditionId: string;
	status: SimulationStatus;
	/** Zero-based index of the currently active or halted stage; -1 when idle. */
	currentStageIndex: number;
	stageStates: StageStatus[];
	runId: number;
	didFallbackScenario: boolean;
}

export function getActiveCondition(
	scenario: LabScenario,
	conditionId?: string
): ScenarioCondition {
	return scenario.conditions.find((item) => item.id === conditionId) ?? scenario.conditions[0];
}

export function buildPendingStages(scenario: LabScenario): StageStatus[] {
	return scenario.stages.map(() => 'pending');
}

export function createInitialSimulationState(
	scenario: LabScenario,
	options?: {
		conditionId?: string | null;
		didFallbackScenario?: boolean;
		runId?: number;
	}
): SimulationState {
	const condition = getActiveCondition(scenario, options?.conditionId ?? undefined);

	return {
		scenarioId: scenario.id,
		conditionId: condition.id,
		status: 'idle',
		currentStageIndex: -1,
		stageStates: buildPendingStages(scenario),
		runId: options?.runId ?? 0,
		didFallbackScenario: options?.didFallbackScenario ?? false
	};
}

export function selectConditionState(
	state: SimulationState,
	scenario: LabScenario,
	conditionId: string
): SimulationState {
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

export function startSimulationState(
	state: SimulationState,
	scenario: LabScenario
): SimulationState {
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

export function advanceSimulationStep(
	state: SimulationState,
	scenario: LabScenario
): SimulationState {
	if (state.status !== 'running') {
		return state;
	}

	const condition = getActiveCondition(scenario, state.conditionId);
	const idx = state.currentStageIndex;
	const nextStages = [...state.stageStates];

	const shouldBlock =
		condition.outcome === 'blocked' &&
		typeof condition.blockAtStageIndex === 'number' &&
		idx === condition.blockAtStageIndex;

	if (shouldBlock) {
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

export function resetSimulationState(
	state: SimulationState,
	scenario: LabScenario
): SimulationState {
	return {
		...state,
		status: 'idle',
		currentStageIndex: -1,
		stageStates: buildPendingStages(scenario),
		runId: state.runId + 1
	};
}
