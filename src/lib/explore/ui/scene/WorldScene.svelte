<script lang="ts">
	import { T, useThrelte } from '@threlte/core';
	import { onDestroy, onMount } from 'svelte';
	import {
		BufferGeometry,
		Float32BufferAttribute,
		Raycaster,
		Vector2,
		type Group,
		type Object3D
	} from 'three';
	import { WORLD_ZONES, type ZoneId } from '../../entities/world-zone';
	import { isZoneId } from '../../use-cases/explore-world';
	import WorldCameraRig from './WorldCameraRig.svelte';
	import WorldConnections from './WorldConnections.svelte';
	import WorldZoneNode from './WorldZoneNode.svelte';

	interface Props {
		activeZoneId: ZoneId;
		pulseZoneId: ZoneId | null;
		pulseToken: number;
		pointerOffset: { readonly x: number; readonly y: number };
		onSelectZone?: (zoneId: ZoneId) => void;
		onContextLost?: () => void;
		onReady?: () => void;
	}

	let {
		activeZoneId,
		pulseZoneId,
		pulseToken,
		pointerOffset,
		onSelectZone,
		onContextLost,
		onReady
	}: Props = $props();

	const { renderer, camera, invalidate, size } = useThrelte();

	// Subtle ground grid lines matching the Dark Forest editorial theme
	const gridGeo = new BufferGeometry();
	const gridPoints: number[] = [];
	const halfExtent = 10;
	const step = 1.25;
	for (let p = -halfExtent; p <= halfExtent; p += step) {
		gridPoints.push(p, -0.35, -halfExtent, p, -0.35, halfExtent);
		gridPoints.push(-halfExtent, -0.35, p, halfExtent, -0.35, p);
	}
	gridGeo.setAttribute('position', new Float32BufferAttribute(gridPoints, 3));

	const hitGroups: Partial<Record<ZoneId, Group>> = {};
	const raycaster = new Raycaster();
	const ndc = new Vector2();

	function registerHitGroup(zoneId: ZoneId, group: Group | undefined) {
		if (group) {
			hitGroups[zoneId] = group;
		} else {
			delete hitGroups[zoneId];
		}
	}

	function resolveZoneIdFromObject(obj: Object3D | null): ZoneId | null {
		let current: Object3D | null = obj;
		while (current) {
			const candidate = current.userData?.zoneId;
			if (typeof candidate === 'string' && isZoneId(candidate)) {
				return candidate;
			}
			current = current.parent;
		}
		return null;
	}

	$effect(() => {
		void activeZoneId;
		void pulseZoneId;
		void pulseToken;
		void pointerOffset.x;
		void pointerOffset.y;
		void size.current.width;
		void size.current.height;
		invalidate();
	});

	onMount(() => {
		const canvasEl = renderer.domElement;

		const handleContextLost = (event: Event) => {
			event.preventDefault();
			onContextLost?.();
		};

		const handlePointerDown = (event: PointerEvent) => {
			if (!onSelectZone) return;
			const rect = canvasEl.getBoundingClientRect();
			if (rect.width <= 0 || rect.height <= 0) return;

			ndc.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
			ndc.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

			raycaster.setFromCamera(ndc, camera.current);
			const targets = Object.values(hitGroups).filter((group): group is Group => Boolean(group));
			const intersections = raycaster.intersectObjects(targets, true);
			if (intersections.length === 0) return;

			const zoneId = resolveZoneIdFromObject(intersections[0].object);
			if (zoneId) {
				onSelectZone(zoneId);
			}
		};

		canvasEl.addEventListener('webglcontextlost', handleContextLost, { passive: false });
		canvasEl.addEventListener('pointerdown', handlePointerDown);
		invalidate();

		const rafId = requestAnimationFrame(() => {
			onReady?.();
		});

		return () => {
			cancelAnimationFrame(rafId);
			canvasEl.removeEventListener('webglcontextlost', handleContextLost);
			canvasEl.removeEventListener('pointerdown', handlePointerDown);
		};
	});

	onDestroy(() => {
		gridGeo.dispose();
		for (const key of Object.keys(hitGroups) as ZoneId[]) {
			delete hitGroups[key];
		}
	});
</script>

<!-- Architectural Dark Forest lighting rig (zero shadow maps for fast mobile FPS) -->
<T.AmbientLight intensity={0.62} color="#dcebe4" />
<T.HemisphereLight args={['#a9f0d1', '#0f211e', 0.85]} />
<T.DirectionalLight position={[7, 11, 6]} intensity={1.7} color="#eef8f3" />
<T.DirectionalLight position={[-7, 4, -6]} intensity={0.85} color="#2f9f8f" />
<T.PointLight position={[4.5, 3.2, 2.5]} intensity={3.4} distance={14} decay={2} color="#cd955c" />
<T.PointLight position={[-4.0, 2.5, 2.2]} intensity={2.8} distance={13} decay={2} color="#8ce1bc" />

<WorldCameraRig {activeZoneId} {pointerOffset} />

<!-- Ground architectural coordinate plane -->
<T.LineSegments geometry={gridGeo}>
	<T.LineBasicMaterial color="#8ce1bc" transparent opacity={0.075} />
</T.LineSegments>

<WorldConnections {activeZoneId} {pulseZoneId} {pulseToken} />

{#each WORLD_ZONES as zone (zone.id)}
	<WorldZoneNode {zone} {activeZoneId} {pulseZoneId} {pulseToken} {registerHitGroup} />
{/each}
