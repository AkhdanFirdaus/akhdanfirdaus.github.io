import { describe, expect, it, vi } from 'vitest';
import {
	DEFAULT_SCENARIO_ID,
	StaticScenarioRepository,
	staticScenarios
} from '../adapters/static-scenario-repository';
import type { LabScenario, LabScenarioId } from '../entities/simulation';
import type { ScenarioRepository } from '../repositories/scenario-repository';
import {
	advanceStepWithRepo,
	createInitialSimulationStateWithRepo,
	createSimulationRunnerWithRepo,
	getScenarioWithRepo,
	listScenariosWithRepo,
	resetSimulationWithRepo,
	runSimulationWithRepo,
	selectConditionWithRepo,
	selectScenarioWithRepo,
	startSimulationWithRepo
} from './run-simulation';

class InMemoryScenarioRepository implements ScenarioRepository {
	constructor(
		private readonly items: readonly LabScenario[],
		private readonly defaultId: LabScenarioId
	) {}

	list(): readonly LabScenario[] {
		return this.items;
	}

	findById(id: string): LabScenario | undefined {
		return this.items.find((item) => item.id === id);
	}

	getDefaultId(): LabScenarioId {
		return this.defaultId;
	}
}

describe('lab bounded context simulation', () => {
	const staticRepo = new StaticScenarioRepository();

	it('runs all 3 static scenarios to passed state under passing condition', () => {
		for (const scenario of listScenariosWithRepo(staticRepo)) {
			expect(scenario.stages).toHaveLength(5);
			const passCondition = scenario.conditions.find((c) => c.outcome === 'pass')!;

			const initial = createInitialSimulationStateWithRepo(
				staticRepo,
				scenario.id,
				passCondition.id
			);
			expect(initial.status).toBe('idle');
			expect(initial.didFallbackScenario).toBe(false);

			const finalState = runSimulationWithRepo(staticRepo, scenario.id, passCondition.id);
			expect(finalState.status).toBe('passed');
			expect(finalState.stageStates.every((s) => s === 'passed')).toBe(true);
		}
	});

	it('halts all 3 static scenarios at the expected stage under blocked condition', () => {
		const expectedBlockStages: Record<LabScenarioId, number> = {
			release: 2, // Security
			iot: 2, // Validation
			competition: 2 // Review
		};

		for (const scenario of listScenariosWithRepo(staticRepo)) {
			const blockedCondition = scenario.conditions.find((c) => c.outcome === 'blocked')!;
			const finalState = runSimulationWithRepo(staticRepo, scenario.id, blockedCondition.id);
			const blockIdx = expectedBlockStages[scenario.id];

			expect(finalState.status).toBe('blocked');
			expect(finalState.currentStageIndex).toBe(blockIdx);
			expect(finalState.stageStates[blockIdx]).toBe('blocked');
			expect(finalState.stageStates.slice(0, blockIdx).every((s) => s === 'passed')).toBe(true);
			expect(finalState.stageStates.slice(blockIdx + 1).every((s) => s === 'skipped')).toBe(true);
		}
	});

	it('falls back to default scenario when given an invalid scenario id', () => {
		const initial = createInitialSimulationStateWithRepo(staticRepo, 'non-existent-scenario');
		expect(initial.scenarioId).toBe(DEFAULT_SCENARIO_ID);
		expect(initial.didFallbackScenario).toBe(true);

		const switched = selectScenarioWithRepo(staticRepo, initial, 'unknown-lab');
		expect(switched.scenarioId).toBe(DEFAULT_SCENARIO_ID);
		expect(switched.didFallbackScenario).toBe(true);
		expect(switched.status).toBe('idle');
	});

	it('supports reset, condition switch, and rerun cleanly', () => {
		let state = createInitialSimulationStateWithRepo(staticRepo, 'release', 'security-issue-found');
		state = startSimulationWithRepo(staticRepo, state);
		while (state.status === 'running') {
			state = advanceStepWithRepo(staticRepo, state);
		}
		expect(state.status).toBe('blocked');

		const previousRunId = state.runId;
		state = resetSimulationWithRepo(staticRepo, state);
		expect(state.status).toBe('idle');
		expect(state.currentStageIndex).toBe(-1);
		expect(state.stageStates.every((s) => s === 'pending')).toBe(true);
		expect(state.runId).toBeGreaterThan(previousRunId);

		state = selectConditionWithRepo(staticRepo, state, 'all-checks-pass');
		state = startSimulationWithRepo(staticRepo, state);
		while (state.status === 'running') {
			state = advanceStepWithRepo(staticRepo, state);
		}
		expect(state.status).toBe('passed');
	});

	it('supports dependency injection with an in-memory repository', () => {
		const customScenario: LabScenario = {
			...staticScenarios.iot,
			stages: staticScenarios.iot.stages.slice(0, 3),
			conditions: [
				{
					...staticScenarios.iot.conditions[0],
					id: 'custom-pass'
				},
				{
					...staticScenarios.iot.conditions[1],
					id: 'custom-block',
					blockAtStageIndex: 1
				}
			]
		};
		const fakeRepo = new InMemoryScenarioRepository([customScenario], 'iot');

		expect(getScenarioWithRepo(fakeRepo, 'unknown').id).toBe('iot');
		const passed = runSimulationWithRepo(fakeRepo, 'iot', 'custom-pass');
		expect(passed.status).toBe('passed');
		expect(passed.stageStates).toEqual(['passed', 'passed', 'passed']);

		const blocked = runSimulationWithRepo(fakeRepo, 'iot', 'custom-block');
		expect(blocked.status).toBe('blocked');
		expect(blocked.stageStates).toEqual(['passed', 'blocked', 'skipped']);
	});

	it('cancels prior scheduled ticks when runner is rerun or cancelled', () => {
		vi.useFakeTimers();
		const updates: string[] = [];

		const runner = createSimulationRunnerWithRepo(staticRepo, {
			stepDelayMs: 100,
			onUpdate: (s) => updates.push(`${s.runId}:${s.status}:${s.currentStageIndex}`)
		});

		const state = createInitialSimulationStateWithRepo(staticRepo, 'iot', 'valid-payload');
		const first = runner.run(state);
		vi.advanceTimersByTime(100);
		expect(updates.length).toBe(2);

		runner.run(first);
		vi.advanceTimersByTime(600);
		const lastUpdate = updates[updates.length - 1];
		expect(lastUpdate).toContain(':passed:4');

		runner.cancel();
		const countAfterCancel = updates.length;
		vi.advanceTimersByTime(1000);
		expect(updates.length).toBe(countAfterCancel);

		vi.useRealTimers();
	});
});
