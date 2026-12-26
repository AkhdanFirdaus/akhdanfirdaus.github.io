import { describe, expect, it } from 'vitest';
import { FORBIDDEN_CLIENT_TERMS } from '$lib/work/entities/case-study';
import {
	WORLD_CONNECTIONS,
	WORLD_ZONES,
	ZONE_ORDER,
	validateWorldZones,
	type WorldZoneSpec
} from '../entities/world-zone';
import {
	getConnectedZoneIds,
	getWorldZone,
	getZoneByShortcut,
	getZoneIndex,
	isZoneId,
	listWorldZones,
	stepZone,
	triggerZoneAction
} from './explore-world';

describe('explore bounded context', () => {
	it('passes schema, EN/ID parity, edge validity, and anonymization checks', () => {
		const result = validateWorldZones(WORLD_ZONES, WORLD_CONNECTIONS);
		expect(result.issues).toEqual([]);
		expect(result.valid).toBe(true);
	});

	it('exposes all 5 ordered zones and supports safe lookup', () => {
		const zones = listWorldZones();
		expect(zones).toHaveLength(5);
		expect(zones.map((z) => z.id)).toEqual([...ZONE_ORDER]);

		expect(isZoneId('iot')).toBe(true);
		expect(isZoneId('unknown-zone')).toBe(false);
		expect(getWorldZone('security')?.accentHex).toBe('#8CE1BC');
		expect(getWorldZone('delivery')?.accentHex).toBe('#00685B');
		expect(getWorldZone('community')?.accentHex).toBe('#CD955C');
		expect(getWorldZone('missing')).toBeUndefined();
		expect(getZoneIndex('journal')).toBe(4);
	});

	it('steps forward and backward with wrap-around across all 5 zones', () => {
		expect(stepZone('iot', 1)).toBe('delivery');
		expect(stepZone('journal', 1)).toBe('iot');
		expect(stepZone('iot', -1)).toBe('journal');
		expect(stepZone('delivery', -1)).toBe('iot');
		expect(stepZone('security', 0)).toBe('security');
		expect(stepZone('iot', 5)).toBe('iot');
		expect(stepZone('iot', -6)).toBe('journal');
	});

	it('maps keyboard shortcuts 1-5 and resolves connected neighbors', () => {
		expect(getZoneByShortcut('1')).toBe('iot');
		expect(getZoneByShortcut('2')).toBe('delivery');
		expect(getZoneByShortcut('3')).toBe('security');
		expect(getZoneByShortcut('4')).toBe('community');
		expect(getZoneByShortcut('5')).toBe('journal');
		expect(getZoneByShortcut('6')).toBeNull();
		expect(getZoneByShortcut('a')).toBeNull();

		const deliveryNeighbors = getConnectedZoneIds('delivery');
		expect(deliveryNeighbors).toContain('iot');
		expect(deliveryNeighbors).toContain('security');
		expect(deliveryNeighbors).toContain('community');
		expect(deliveryNeighbors).toContain('journal');
	});

	it('produces deterministic localized synthetic feedback when triggering zone actions', () => {
		const enResult = triggerZoneAction('iot', 'en', 0);
		expect(enResult.synthetic).toBe(true);
		expect(enResult.zoneId).toBe('iot');
		expect(enResult.runCount).toBe(1);
		expect(enResult.headline.length).toBeGreaterThan(0);
		expect(enResult.detail).toContain('Simulated');

		const idResult = triggerZoneAction('delivery', 'id', 2);
		expect(idResult.synthetic).toBe(true);
		expect(idResult.zoneId).toBe('delivery');
		expect(idResult.runCount).toBe(3);
		expect(idResult.detail).toContain('Simulasi');
		expect(idResult.metric).toContain('downtime');
	});

	it('flags invalid zone count, EN/ID mismatch, bad edges, and forbidden client names', () => {
		const brokenZones: WorldZoneSpec[] = WORLD_ZONES.map((zone, idx) => {
			if (idx === 0) {
				return {
					...zone,
					title: { en: zone.title.en, id: '' },
					highlights: { en: zone.highlights.en, id: [zone.highlights.id[0]] },
					summary: {
						en: `Internal pilot for ${FORBIDDEN_CLIENT_TERMS[0]}`,
						id: zone.summary.id
					}
				};
			}
			return zone;
		});

		const result = validateWorldZones(brokenZones.slice(0, 4), [
			{
				id: 'bad-self-loop',
				from: 'iot',
				to: 'iot',
				colorHex: '#8CE1BC',
				label: { en: 'Loop', id: 'Loop' }
			}
		]);

		expect(result.valid).toBe(false);
		const codes = result.issues.map((issue) => issue.code);
		expect(codes).toContain('INVALID_ZONE_COUNT');
		expect(codes).toContain('EMPTY_LOCALIZED_TEXT');
		expect(codes).toContain('HIGHLIGHT_PARITY_MISMATCH');
		expect(codes).toContain('FORBIDDEN_CLIENT_NAME');
		expect(codes).toContain('MISSING_ZONE_ID');
		expect(codes).toContain('INVALID_CONNECTION');
	});
});
