import { StaticScenarioRepository } from './adapters/static-scenario-repository';
import type {
	LabScenario,
	LabScenarioId,
	SimulationState
} from './entities/simulation';
import {
	createInitialSimulationStateWithRepo,
	createSimulationRunnerWithRepo,
	getScenarioWithRepo,
	listScenariosWithRepo,
	resolveScenarioIdWithRepo,
	runSimulationWithRepo,
	type SimulationRunnerOptions
} from './use-cases/run-simulation';

const defaultScenarioRepository = new StaticScenarioRepository();

export function listScenarios(): readonly LabScenario[] {
	return listScenariosWithRepo(defaultScenarioRepository);
}

export function getScenario(candidate?: string | null): LabScenario {
	return getScenarioWithRepo(defaultScenarioRepository, candidate);
}

export function resolveScenarioId(candidate?: string | null): LabScenarioId {
	return resolveScenarioIdWithRepo(defaultScenarioRepository, candidate);
}

export function createInitialSimulationState(
	scenarioId?: string | null,
	conditionId?: string | null
): SimulationState {
	return createInitialSimulationStateWithRepo(defaultScenarioRepository, scenarioId, conditionId);
}

export function runSimulation(
	scenarioId?: string | null,
	conditionId?: string | null
): SimulationState {
	return runSimulationWithRepo(defaultScenarioRepository, scenarioId, conditionId);
}

export function createSimulationRunner(options: SimulationRunnerOptions) {
	return createSimulationRunnerWithRepo(defaultScenarioRepository, options);
}

export { default as EngineeringLab } from './ui/EngineeringLab.svelte';
export { default as Pipeline } from './ui/Pipeline.svelte';
export { default as ScenarioSelector } from './ui/ScenarioSelector.svelte';
export { default as SimulationResult } from './ui/SimulationResult.svelte';
export type {
	LabScenario,
	LabScenarioId,
	LabStage,
	ScenarioCondition,
	ScenarioConditionOutcome,
	SimulationState,
	SimulationStatus,
	StageStatus
} from './entities/simulation';
export type { SimulationRunnerOptions } from './use-cases/run-simulation';
