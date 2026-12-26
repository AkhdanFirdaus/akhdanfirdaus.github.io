import type { Locale } from '$lib/shared';
import {
	WORLD_CONNECTIONS,
	WORLD_ZONES,
	ZONE_ORDER,
	type WorldZoneSpec,
	type ZoneActionResult,
	type ZoneId
} from '../entities/world-zone';

export function isZoneId(value: string): value is ZoneId {
	return ZONE_ORDER.includes(value as ZoneId);
}

export function listWorldZones(): readonly WorldZoneSpec[] {
	return WORLD_ZONES;
}

export function getWorldZone(id: string): WorldZoneSpec | undefined {
	return WORLD_ZONES.find((zone) => zone.id === id);
}

export function getZoneIndex(id: ZoneId): number {
	return ZONE_ORDER.indexOf(id);
}

export function stepZone(currentId: ZoneId, delta: number): ZoneId {
	const count = ZONE_ORDER.length;
	const currentIndex = getZoneIndex(currentId);
	if (currentIndex === -1) {
		return ZONE_ORDER[0];
	}
	const nextIndex = (((currentIndex + delta) % count) + count) % count;
	return ZONE_ORDER[nextIndex];
}

export function getZoneByShortcut(key: string): ZoneId | null {
	const match = WORLD_ZONES.find((zone) => zone.shortcut === key);
	return match?.id ?? null;
}

export function getConnectedZoneIds(zoneId: ZoneId): ZoneId[] {
	const connected = new Set<ZoneId>();
	for (const edge of WORLD_CONNECTIONS) {
		if (edge.from === zoneId) {
			connected.add(edge.to);
		} else if (edge.to === zoneId) {
			connected.add(edge.from);
		}
	}
	return Array.from(connected);
}

export function triggerZoneAction(
	zoneId: ZoneId,
	lang: Locale,
	previousRunCount = 0
): ZoneActionResult {
	const zone = getWorldZone(zoneId) ?? WORLD_ZONES[0];
	const nextRunCount = Math.max(0, Math.floor(previousRunCount)) + 1;

	return {
		zoneId: zone.id,
		runCount: nextRunCount,
		synthetic: true,
		headline: zone.actionHeadline[lang],
		detail: zone.actionDetail[lang],
		metric: zone.actionMetric[lang]
	};
}
