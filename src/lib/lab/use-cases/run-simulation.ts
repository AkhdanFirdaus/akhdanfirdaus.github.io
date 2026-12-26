import {
	advanceSimulationStep,
	createInitialSimulationState,
	resetSimulationState,
	selectConditionState,
	startSimulationState,
	type LabScenario,
	type LabScenarioId,
	type SimulationState
} from '../entities/simulation';
import type { ScenarioRepository } from '../repositories/scenario-repository';

export function resolveScenarioIdWithRepo(
	repo: ScenarioRepository,
	candidate?: string | null
): LabScenarioId {
	if (candidate && repo.findById(candidate)) {
		return candidate as LabScenarioId;
	}
	return repo.getDefaultId();
}

export function getScenarioWithRepo(
	repo: ScenarioRepository,
	candidate?: string | null
): LabScenario {
	const resolvedId = resolveScenarioIdWithRepo(repo, candidate);
	const scenario = repo.findById(resolvedId) ?? repo.list()[0];
	if (!scenario) {
		throw new Error(`No lab scenario found for id "${resolvedId}"`);
	}
	return scenario;
}

export function listScenariosWithRepo(repo: ScenarioRepository): readonly LabScenario[] {
	return repo.list();
}

export function createInitialSimulationStateWithRepo(
	repo: ScenarioRepository,
	scenarioId?: string | null,
	conditionId?: string | null
): SimulationState {
	const resolvedId = resolveScenarioIdWithRepo(repo, scenarioId);
	const didFallbackScenario = Boolean(scenarioId && scenarioId !== resolvedId);
	const scenario = getScenarioWithRepo(repo, resolvedId);

	return createInitialSimulationState(scenario, {
		conditionId,
		didFallbackScenario
	});
}

export function selectScenarioWithRepo(
	repo: ScenarioRepository,
	state: SimulationState,
	scenarioId?: string | null
): SimulationState {
	const resolvedId = resolveScenarioIdWithRepo(repo, scenarioId);
	const didFallbackScenario = Boolean(scenarioId && scenarioId !== resolvedId);
	const scenario = getScenarioWithRepo(repo, resolvedId);

	return createInitialSimulationState(scenario, {
		didFallbackScenario,
		runId: state.runId + 1
	});
}

export function selectConditionWithRepo(
	repo: ScenarioRepository,
	state: SimulationState,
	conditionId: string
): SimulationState {
	const scenario = getScenarioWithRepo(repo, state.scenarioId);
	return selectConditionState(state, scenario, conditionId);
}

export function startSimulationWithRepo(
	repo: ScenarioRepository,
	state: SimulationState
): SimulationState {
	const scenario = getScenarioWithRepo(repo, state.scenarioId);
	return startSimulationState(state, scenario);
}

export function advanceStepWithRepo(
	repo: ScenarioRepository,
	state: SimulationState
): SimulationState {
	const scenario = getScenarioWithRepo(repo, state.scenarioId);
	return advanceSimulationStep(state, scenario);
}

export function resetSimulationWithRepo(
	repo: ScenarioRepository,
	state: SimulationState
): SimulationState {
	const scenario = getScenarioWithRepo(repo, state.scenarioId);
	return resetSimulationState(state, scenario);
}

/**
 * Runs a scenario deterministically to its terminal state (`passed` or `blocked`).
 */
export function runSimulationWithRepo(
	repo: ScenarioRepository,
	scenarioId?: string | null,
	conditionId?: string | null
): SimulationState {
	const scenario = getScenarioWithRepo(repo, scenarioId);
	let state = startSimulationState(
		createInitialSimulationState(scenario, {
			conditionId,
			didFallbackScenario: Boolean(scenarioId && scenarioId !== scenario.id)
		}),
		scenario
	);

	const maxSteps = scenario.stages.length + 2;
	let steps = 0;
	while (state.status === 'running' && steps < maxSteps) {
		state = advanceSimulationStep(state, scenario);
		steps += 1;
	}
	return state;
}

export interface SimulationRunnerOptions {
	stepDelayMs?: number;
	onUpdate: (state: SimulationState) => void;
	setTimer?: (callback: () => void, ms: number) => ReturnType<typeof setTimeout>;
	clearTimer?: (handle: ReturnType<typeof setTimeout>) => void;
}

export function createSimulationRunnerWithRepo(
	repo: ScenarioRepository,
	options: SimulationRunnerOptions
) {
	const stepDelayMs = options.stepDelayMs ?? 380;
	const setTimer = options.setTimer ?? ((cb, ms) => setTimeout(cb, ms));
	const clearTimer = options.clearTimer ?? ((handle) => clearTimeout(handle));

	let activeTimer: ReturnType<typeof setTimeout> | null = null;
	let activeToken = 0;

	function cancel(): void {
		activeToken += 1;
		if (activeTimer === null) return;
		clearTimer(activeTimer);
		activeTimer = null;
	}

	function run(fromState: SimulationState): SimulationState {
		cancel();
		const token = activeToken;
		let current = startSimulationWithRepo(repo, fromState);
		options.onUpdate(current);

		const tick = () => {
			if (token !== activeToken) return;
			current = advanceStepWithRepo(repo, current);
			options.onUpdate(current);

			if (current.status === 'running') {
				activeTimer = setTimer(tick, stepDelayMs);
				return;
			}
			activeTimer = null;
		};

		activeTimer = setTimer(tick, stepDelayMs);
		return current;
	}

	return {
		run,
		cancel
	};
}
