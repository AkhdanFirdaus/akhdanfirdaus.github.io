import { LOCALES, type LocalizedText } from '$lib/shared/i18n';
import { FORBIDDEN_CLIENT_TERMS } from '$lib/work/entities/case-study';
import type { LabScenarioId, SimulationStatus } from './simulation';

export type Vec3Tuple = readonly [number, number, number];

export interface TopologyPoint2D {
	readonly x: number;
	readonly y: number;
}

export interface LabTopologyNode {
	readonly scenarioId: LabScenarioId;
	readonly shortcut: '1' | '2' | '3';
	readonly label: LocalizedText;
	readonly shortLabel: LocalizedText;
	readonly subtitle: LocalizedText;
	readonly gateStageLabel: LocalizedText;
	readonly position3D: Vec3Tuple;
	readonly cameraPosition: Vec3Tuple;
	readonly cameraTarget: Vec3Tuple;
	readonly map2D: TopologyPoint2D;
	readonly accentHex: string;
	readonly baseHex: string;
	readonly edgeHex: string;
	readonly emissiveHex: string;
	readonly glowHex: string;
}

export interface LabGateSpec {
	readonly id: 'security-validation-gate';
	readonly label: LocalizedText;
	readonly shortLabel: LocalizedText;
	readonly subtitle: LocalizedText;
	readonly statusLabels: Record<SimulationStatus, LocalizedText>;
	readonly position3D: Vec3Tuple;
	readonly map2D: TopologyPoint2D;
}

export interface LabTopologyValidationIssue {
	readonly code: string;
	readonly message: string;
	readonly entity?: string;
}

export interface LabTopologyValidationResult {
	readonly valid: boolean;
	readonly issues: LabTopologyValidationIssue[];
}

export const LAB_SCENARIO_IDS: readonly LabScenarioId[] = [
	'release',
	'iot',
	'competition'
] as const;

export const LAB_DEFAULT_SCENARIO_ID: LabScenarioId = 'release';

export const LAB_GATE_SPEC: LabGateSpec = {
	id: 'security-validation-gate',
	label: {
		en: 'Security & Validation Gate',
		id: 'Gerbang Keamanan & Validasi'
	},
	shortLabel: {
		en: 'Gate',
		id: 'Gerbang'
	},
	subtitle: {
		en: 'Central policy, schema, and review checkpoint',
		id: 'Titik pemeriksaan kebijakan, skema, dan review terpusat'
	},
	statusLabels: {
		idle: {
			en: 'Standby',
			id: 'Siaga'
		},
		running: {
			en: 'Inspecting',
			id: 'Memeriksa'
		},
		passed: {
			en: 'Passed',
			id: 'Lolos'
		},
		blocked: {
			en: 'Blocked',
			id: 'Diblokir'
		}
	},
	position3D: [0, 0.14, -0.35],
	map2D: { x: 380, y: 122 }
};

export const LAB_TOPOLOGY_NODES: readonly LabTopologyNode[] = [
	{
		scenarioId: 'release',
		shortcut: '1',
		label: {
			en: 'Delivery Hub',
			id: 'Hub Pengiriman'
		},
		shortLabel: {
			en: 'Delivery',
			id: 'Rilis'
		},
		subtitle: {
			en: 'CI/CD · Containers · Observe',
			id: 'CI/CD · Kontainer · Observasi'
		},
		gateStageLabel: {
			en: 'Security Gate',
			id: 'Gerbang Keamanan'
		},
		position3D: [-3.35, 0, -0.85],
		cameraPosition: [-2.6, 5.15, 6.8],
		cameraTarget: [-0.85, 0.25, -0.35],
		map2D: { x: 152, y: 128 },
		accentHex: '#00685B',
		baseHex: '#12312C',
		edgeHex: '#35B49F',
		emissiveHex: '#00685B',
		glowHex: '#8CE1BC'
	},
	{
		scenarioId: 'iot',
		shortcut: '2',
		label: {
			en: 'Field Monitoring',
			id: 'Pemantauan Lapangan'
		},
		shortLabel: {
			en: 'Field IoT',
			id: 'IoT'
		},
		subtitle: {
			en: 'Sensors · Ingest · Alerts',
			id: 'Sensor · Ingesti · Peringatan'
		},
		gateStageLabel: {
			en: 'Validation Gate',
			id: 'Gerbang Validasi'
		},
		position3D: [0, 0, 2.75],
		cameraPosition: [0.3, 5.3, 8.9],
		cameraTarget: [0, 0.22, 0.65],
		map2D: { x: 380, y: 248 },
		accentHex: '#8CE1BC',
		baseHex: '#13342E',
		edgeHex: '#59B997',
		emissiveHex: '#0B4B3F',
		glowHex: '#8CE1BC'
	},
	{
		scenarioId: 'competition',
		shortcut: '3',
		label: {
			en: 'Community Automation',
			id: 'Otomasi Komunitas'
		},
		shortLabel: {
			en: 'Community',
			id: 'Komunitas'
		},
		subtitle: {
			en: 'Intake · Review · Certificates',
			id: 'Registrasi · Review · Sertifikat'
		},
		gateStageLabel: {
			en: 'Review Gate',
			id: 'Gerbang Review'
		},
		position3D: [3.35, 0, -0.85],
		cameraPosition: [2.65, 5.15, 6.8],
		cameraTarget: [0.85, 0.25, -0.35],
		map2D: { x: 608, y: 128 },
		accentHex: '#CD955C',
		baseHex: '#25261F',
		edgeHex: '#CD955C',
		emissiveHex: '#634321',
		glowHex: '#E0A96E'
	}
] as const;

export const LAB_TOPOLOGY_BY_ID: Record<LabScenarioId, LabTopologyNode> = {
	release: LAB_TOPOLOGY_NODES[0],
	iot: LAB_TOPOLOGY_NODES[1],
	competition: LAB_TOPOLOGY_NODES[2]
};

export function getTopologyNode(scenarioId: LabScenarioId): LabTopologyNode {
	return LAB_TOPOLOGY_BY_ID[scenarioId] ?? LAB_TOPOLOGY_BY_ID[LAB_DEFAULT_SCENARIO_ID];
}

export function stepTopologyScenario(current: LabScenarioId, delta: number): LabScenarioId {
	const count = LAB_SCENARIO_IDS.length;
	const index = LAB_SCENARIO_IDS.indexOf(current);
	const safeIndex = index === -1 ? 0 : index;
	const nextIndex = (((safeIndex + delta) % count) + count) % count;
	return LAB_SCENARIO_IDS[nextIndex];
}

export function getScenarioByShortcut(key: string): LabScenarioId | null {
	const match = LAB_TOPOLOGY_NODES.find((node) => node.shortcut === key);
	return match ? match.scenarioId : null;
}

function escapeRegExp(value: string): string {
	return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function checkLocalizedText(
	issues: LabTopologyValidationIssue[],
	entity: string,
	field: string,
	value: LocalizedText
): void {
	for (const lang of LOCALES) {
		if (typeof value?.[lang] === 'string' && value[lang].trim().length > 0) continue;
		issues.push({
			code: 'MISSING_LOCALIZED_TEXT',
			entity,
			message: `${entity}.${field}.${lang} must be a non-empty string`
		});
	}
}

function scanForForbiddenTerms(
	issues: LabTopologyValidationIssue[],
	entity: string,
	serialized: string
): void {
	for (const term of FORBIDDEN_CLIENT_TERMS) {
		const pattern = new RegExp(`\\b${escapeRegExp(term)}\\b`, 'i');
		if (!pattern.test(serialized)) continue;
		issues.push({
			code: 'FORBIDDEN_CLIENT_NAME',
			entity,
			message: `${entity} contains restricted term "${term}"`
		});
	}
}

export function validateLabTopology(
	nodes: readonly LabTopologyNode[] = LAB_TOPOLOGY_NODES,
	gate: LabGateSpec = LAB_GATE_SPEC
): LabTopologyValidationResult {
	const issues: LabTopologyValidationIssue[] = [];
	const seenIds = new Set<string>();
	const seenShortcuts = new Set<string>();

	for (const node of nodes) {
		const ref = `topology:${node.scenarioId}`;

		if (seenIds.has(node.scenarioId)) {
			issues.push({
				code: 'DUPLICATE_SCENARIO_ID',
				entity: ref,
				message: `Duplicate topology node for scenario "${node.scenarioId}"`
			});
		}
		seenIds.add(node.scenarioId);

		if (seenShortcuts.has(node.shortcut)) {
			issues.push({
				code: 'DUPLICATE_SHORTCUT',
				entity: ref,
				message: `Duplicate keyboard shortcut "${node.shortcut}"`
			});
		}
		seenShortcuts.add(node.shortcut);

		checkLocalizedText(issues, ref, 'label', node.label);
		checkLocalizedText(issues, ref, 'shortLabel', node.shortLabel);
		checkLocalizedText(issues, ref, 'subtitle', node.subtitle);
		checkLocalizedText(issues, ref, 'gateStageLabel', node.gateStageLabel);
		scanForForbiddenTerms(issues, ref, JSON.stringify(node));
	}

	if (nodes.length !== LAB_SCENARIO_IDS.length) {
		issues.push({
			code: 'PARITY_COUNT_MISMATCH',
			message: `Expected ${LAB_SCENARIO_IDS.length} topology nodes, received ${nodes.length}`
		});
	}

	for (const scenarioId of LAB_SCENARIO_IDS) {
		if (!seenIds.has(scenarioId)) {
			issues.push({
				code: 'MISSING_SCENARIO_NODE',
				entity: `topology:${scenarioId}`,
				message: `Missing topology node for scenario "${scenarioId}"`
			});
		}
	}

	checkLocalizedText(issues, 'topology:gate', 'label', gate.label);
	checkLocalizedText(issues, 'topology:gate', 'shortLabel', gate.shortLabel);
	checkLocalizedText(issues, 'topology:gate', 'subtitle', gate.subtitle);
	for (const status of Object.keys(gate.statusLabels) as SimulationStatus[]) {
		checkLocalizedText(
			issues,
			'topology:gate',
			`statusLabels.${status}`,
			gate.statusLabels[status]
		);
	}
	scanForForbiddenTerms(issues, 'topology:gate', JSON.stringify(gate));

	return {
		valid: issues.length === 0,
		issues
	};
}
