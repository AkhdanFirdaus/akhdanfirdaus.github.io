import { describe, expect, it } from 'vitest';
import { staticScenarioOrder, staticScenarios } from '../adapters/static-scenario-repository';
import {
	getScenarioByShortcut,
	getTopologyNode,
	LAB_GATE_SPEC,
	LAB_SCENARIO_IDS,
	LAB_TOPOLOGY_NODES,
	stepTopologyScenario,
	validateLabTopology,
	type LabTopologyNode
} from './topology';

describe('lab topology entities', () => {
	it('maintains 1-to-1 parity with static lab scenarios and passes validation', () => {
		const result = validateLabTopology();
		expect(result.valid).toBe(true);
		expect(result.issues).toEqual([]);

		expect(LAB_SCENARIO_IDS).toEqual(staticScenarioOrder);
		expect(LAB_TOPOLOGY_NODES.map((node) => node.scenarioId)).toEqual(Object.keys(staticScenarios));
		expect(LAB_TOPOLOGY_NODES).toHaveLength(3);
	});

	it('maps shortcuts 1, 2, 3 and rejects unknown keys', () => {
		expect(getScenarioByShortcut('1')).toBe('release');
		expect(getScenarioByShortcut('2')).toBe('iot');
		expect(getScenarioByShortcut('3')).toBe('competition');
		expect(getScenarioByShortcut('4')).toBeNull();
		expect(getScenarioByShortcut('a')).toBeNull();
	});

	it('steps forward and backward cyclically across all scenarios', () => {
		expect(stepTopologyScenario('release', 1)).toBe('iot');
		expect(stepTopologyScenario('iot', 1)).toBe('competition');
		expect(stepTopologyScenario('competition', 1)).toBe('release');

		expect(stepTopologyScenario('release', -1)).toBe('competition');
		expect(stepTopologyScenario('competition', -1)).toBe('iot');
		expect(stepTopologyScenario('iot', -1)).toBe('release');
	});

	it('returns bilingual metadata and distinct coordinates for each system island and central gate', () => {
		for (const id of LAB_SCENARIO_IDS) {
			const node = getTopologyNode(id);
			expect(node.scenarioId).toBe(id);
			expect(node.label.en.length).toBeGreaterThan(0);
			expect(node.label.id.length).toBeGreaterThan(0);
			expect(node.position3D).toHaveLength(3);
			expect(node.cameraPosition).toHaveLength(3);
			expect(node.cameraTarget).toHaveLength(3);
			expect(node.map2D.x).toBeGreaterThan(0);
			expect(node.map2D.y).toBeGreaterThan(0);
		}

		expect(LAB_GATE_SPEC.label.en).toBe('Security & Validation Gate');
		expect(LAB_GATE_SPEC.position3D).toHaveLength(3);
	});

	it('detects missing scenarios, duplicate shortcuts, and forbidden client terms', () => {
		const missingNodes = LAB_TOPOLOGY_NODES.slice(0, 2);
		const missingResult = validateLabTopology(missingNodes);
		expect(missingResult.valid).toBe(false);
		expect(missingResult.issues.some((issue) => issue.code === 'MISSING_SCENARIO_NODE')).toBe(true);

		const poisonedNodes: LabTopologyNode[] = [
			{
				...LAB_TOPOLOGY_NODES[0],
				label: { en: 'GHM Delivery Hub', id: 'Hub GHM' }
			},
			{
				...LAB_TOPOLOGY_NODES[1],
				shortcut: '1'
			},
			LAB_TOPOLOGY_NODES[2]
		];
		const poisonedResult = validateLabTopology(poisonedNodes);
		expect(poisonedResult.valid).toBe(false);
		expect(poisonedResult.issues.some((issue) => issue.code === 'FORBIDDEN_CLIENT_NAME')).toBe(
			true
		);
		expect(poisonedResult.issues.some((issue) => issue.code === 'DUPLICATE_SHORTCUT')).toBe(true);
	});
});
