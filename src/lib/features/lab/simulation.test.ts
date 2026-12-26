import { describe, expect, it, vi } from 'vitest';
import { DEFAULT_SCENARIO_ID, getLabScenario, labScenarioOrder } from './scenarios';
import {
	advanceStep,
	createInitialState,
	createSimulationRunner,
	resetSimulation,
	selectCondition,
	selectScenario,
	startSimulation
} from './simulation';

function runToCompletion(initial: ReturnType<typeof createInitialState>) {
	let state = startSimulation(initial);
	let guard = 0;
	while (state.status === 'running' && guard < 10) {
		state = advanceStep(state);
		guard += 1;
	}
	return state;
}

describe('engineering lab simulation', () => {
	it('runs all 3 scenarios to passed state under passing condition', () => {
		for (const scenarioId of labScenarioOrder) {
			const scenario = getLabScenario(scenarioId);
			expect(scenario.stages).toHaveLength(5);
			const passCondition = scenario.conditions.find((c) => c.outcome === 'pass')!;

			const initial = createInitialState(scenarioId, passCondition.id);
			expect(initial.status).toBe('idle');
			expect(initial.didFallbackScenario).toBe(false);

			const finalState = runToCompletion(initial);
			expect(finalState.status).toBe('passed');
			expect(finalState.stageStates.every((s) => s === 'passed')).toBe(true);
		}
	});

	it('halts all 3 scenarios at the expected stage under blocked condition', () => {
		const expectedBlockStages: Record<string, number> = {
			release: 2, // Security
			iot: 2, // Validation
			competition: 2 // Review
		};

		for (const scenarioId of labScenarioOrder) {
			const scenario = getLabScenario(scenarioId);
			const blockedCondition = scenario.conditions.find((c) => c.outcome === 'blocked')!;

			const initial = createInitialState(scenarioId, blockedCondition.id);
			const finalState = runToCompletion(initial);
			const blockIdx = expectedBlockStages[scenarioId];

			expect(finalState.status).toBe('blocked');
			expect(finalState.currentStageIndex).toBe(blockIdx);
			expect(finalState.stageStates[blockIdx]).toBe('blocked');
			expect(finalState.stageStates.slice(0, blockIdx).every((s) => s === 'passed')).toBe(true);
			expect(finalState.stageStates.slice(blockIdx + 1).every((s) => s === 'skipped')).toBe(true);
		}
	});

	it('falls back to default scenario when given an invalid scenario id', () => {
		const initial = createInitialState('non-existent-scenario');
		expect(initial.scenarioId).toBe(DEFAULT_SCENARIO_ID);
		expect(initial.didFallbackScenario).toBe(true);

		const switched = selectScenario(initial, 'unknown-lab');
		expect(switched.scenarioId).toBe(DEFAULT_SCENARIO_ID);
		expect(switched.didFallbackScenario).toBe(true);
		expect(switched.status).toBe('idle');
	});

	it('supports reset, condition switch, and rerun cleanly', () => {
		let state = createInitialState('release', 'security-issue-found');
		state = runToCompletion(state);
		expect(state.status).toBe('blocked');

		const previousRunId = state.runId;
		state = resetSimulation(state);
		expect(state.status).toBe('idle');
		expect(state.currentStageIndex).toBe(-1);
		expect(state.stageStates.every((s) => s === 'pending')).toBe(true);
		expect(state.runId).toBeGreaterThan(previousRunId);

		state = selectCondition(state, 'all-checks-pass');
		state = runToCompletion(state);
		expect(state.status).toBe('passed');
	});

	it('cancels prior scheduled ticks when runner is rerun or cancelled', () => {
		vi.useFakeTimers();
		const updates: string[] = [];

		const runner = createSimulationRunner({
			stepDelayMs: 100,
			onUpdate: (s) => updates.push(`${s.runId}:${s.status}:${s.currentStageIndex}`)
		});

		const state = createInitialState('iot', 'valid-payload');
		const first = runner.run(state);
		vi.advanceTimersByTime(100);
		expect(updates.length).toBe(2);

		// Rerun cancels the first run and starts a fresh token
		runner.run(first);
		vi.advanceTimersByTime(600);
		const lastUpdate = updates[updates.length - 1];
		expect(lastUpdate).toContain(':passed:4');

		// Cancel stops any further callbacks safely
		runner.cancel();
		const countAfterCancel = updates.length;
		vi.advanceTimersByTime(1000);
		expect(updates.length).toBe(countAfterCancel);

		vi.useRealTimers();
	});
});
