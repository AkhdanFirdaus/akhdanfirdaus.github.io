import type { LabScenario, LabScenarioId } from '../entities/simulation';

export interface ScenarioRepository {
	list(): readonly LabScenario[];
	findById(id: string): LabScenario | undefined;
	getDefaultId(): LabScenarioId;
}
