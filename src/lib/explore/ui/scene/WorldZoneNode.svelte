<script lang="ts">
	import { T, useThrelte } from '@threlte/core';
	import { onDestroy } from 'svelte';
	import {
		CylinderGeometry,
		EdgesGeometry,
		type Group,
		type LineBasicMaterial,
		type Mesh,
		type MeshBasicMaterial,
		type MeshStandardMaterial
	} from 'three';
	import {
		createWorldMotionScope,
		tweenWorldFromTo,
		tweenWorldTarget,
		WORLD_MOTION_DURATION,
		WORLD_MOTION_EASE
	} from '../../adapters/world-motion';
	import type { WorldZoneSpec, ZoneId } from '../../entities/world-zone';

	interface Props {
		zone: WorldZoneSpec;
		activeZoneId: ZoneId;
		pulseZoneId: ZoneId | null;
		pulseToken: number;
		registerHitGroup?: (zoneId: ZoneId, group: Group | undefined) => void;
	}

	let { zone, activeZoneId, pulseZoneId, pulseToken, registerHitGroup }: Props = $props();

	const { invalidate } = useThrelte();
	const isActive = $derived(activeZoneId === zone.id);

	// Procedural low-poly hexagonal island geometry shared & cleanly disposed
	const baseGeo = new CylinderGeometry(1.12, 1.32, 0.34, 6);
	const capGeo = new CylinderGeometry(0.96, 1.04, 0.12, 6);
	const baseEdgesGeo = new EdgesGeometry(baseGeo);
	const capEdgesGeo = new EdgesGeometry(capGeo);

	let rootRef = $state<Group | undefined>(undefined);
	let centerRef = $state<Group | undefined>(undefined);
	let ringRef = $state<Mesh | undefined>(undefined);
	let ringMatRef = $state<MeshBasicMaterial | undefined>(undefined);
	let baseMatRef = $state<MeshStandardMaterial | undefined>(undefined);
	let capMatRef = $state<MeshStandardMaterial | undefined>(undefined);
	let edgeMatRef = $state<LineBasicMaterial | undefined>(undefined);
	let lastHandledPulse = 0;

	const motion = createWorldMotionScope();

	$effect(() => {
		registerHitGroup?.(zone.id, rootRef);
		return () => {
			registerHitGroup?.(zone.id, undefined);
		};
	});

	$effect(() => {
		const group = rootRef;
		const baseMat = baseMatRef;
		const capMat = capMatRef;
		const edgeMat = edgeMatRef;
		const active = isActive;
		const baseY = zone.position3D[1];

		if (!group) return;

		motion.add(() => {
			tweenWorldTarget(
				group.position,
				{
					y: baseY + (active ? 0.24 : 0),
					duration: WORLD_MOTION_DURATION.nodeLift,
					ease: WORLD_MOTION_EASE.camera
				},
				invalidate
			);
			tweenWorldTarget(
				group.scale,
				{
					x: active ? 1.1 : 0.96,
					y: active ? 1.1 : 0.96,
					z: active ? 1.1 : 0.96,
					duration: WORLD_MOTION_DURATION.nodeLift,
					ease: WORLD_MOTION_EASE.camera
				},
				invalidate
			);
			if (baseMat) {
				tweenWorldTarget(
					baseMat,
					{
						emissiveIntensity: active ? 0.62 : 0.18,
						duration: WORLD_MOTION_DURATION.material,
						ease: WORLD_MOTION_EASE.node
					},
					invalidate
				);
			}
			if (capMat) {
				tweenWorldTarget(
					capMat,
					{
						emissiveIntensity: active ? 0.72 : 0.22,
						duration: WORLD_MOTION_DURATION.material,
						ease: WORLD_MOTION_EASE.node
					},
					invalidate
				);
			}
			if (edgeMat) {
				tweenWorldTarget(
					edgeMat,
					{
						opacity: active ? 1 : 0.48,
						duration: WORLD_MOTION_DURATION.material,
						ease: WORLD_MOTION_EASE.node
					},
					invalidate
				);
			}
		});

		invalidate();
	});

	$effect(() => {
		const token = pulseToken;
		const shouldPulse = token > 0 && pulseZoneId === zone.id && token !== lastHandledPulse;
		if (!shouldPulse) return;
		lastHandledPulse = token;

		const ring = ringRef;
		const ringMat = ringMatRef;
		const centerpiece = centerRef;

		motion.add(() => {
			if (ring) {
				tweenWorldFromTo(
					ring.scale,
					{ x: 0.72, y: 0.72, z: 0.72 },
					{
						x: 2.35,
						y: 2.35,
						z: 2.35,
						duration: WORLD_MOTION_DURATION.pulseRing,
						ease: WORLD_MOTION_EASE.pulse
					},
					invalidate
				);
			}
			if (ringMat) {
				tweenWorldFromTo(
					ringMat,
					{ opacity: 0.92 },
					{
						opacity: 0,
						duration: WORLD_MOTION_DURATION.pulseRing,
						ease: WORLD_MOTION_EASE.pulse
					},
					invalidate
				);
			}
			if (centerpiece) {
				tweenWorldFromTo(
					centerpiece.rotation,
					{ y: 0 },
					{
						y: Math.PI * 0.5,
						duration: WORLD_MOTION_DURATION.pulseRing * 0.78,
						ease: WORLD_MOTION_EASE.camera
					},
					invalidate
				);
			}
		});

		invalidate();
	});

	onDestroy(() => {
		motion.revert();
		baseGeo.dispose();
		capGeo.dispose();
		baseEdgesGeo.dispose();
		capEdgesGeo.dispose();
	});
</script>

<T.Group
	bind:ref={rootRef}
	position={[zone.position3D[0], zone.position3D[1], zone.position3D[2]]}
	userData={{ zoneId: zone.id }}
>
	<!-- Low-poly hexagonal island base -->
	<T.Mesh geometry={baseGeo} rotation={[0, Math.PI / 6, 0]} userData={{ zoneId: zone.id }}>
		<T.MeshStandardMaterial
			bind:ref={baseMatRef}
			color={zone.slabHex}
			emissive={zone.emissiveHex}
			emissiveIntensity={isActive ? 0.62 : 0.18}
			roughness={0.48}
			metalness={0.22}
		/>
	</T.Mesh>

	<!-- Top platform terrace -->
	<T.Mesh
		geometry={capGeo}
		position={[0, 0.22, 0]}
		rotation={[0, Math.PI / 6, 0]}
		userData={{ zoneId: zone.id }}
	>
		<T.MeshStandardMaterial
			bind:ref={capMatRef}
			color="#183630"
			emissive={zone.emissiveHex}
			emissiveIntensity={isActive ? 0.72 : 0.22}
			roughness={0.36}
			metalness={0.28}
		/>
	</T.Mesh>

	<!-- Crisp perimeter wireframes -->
	<T.LineSegments geometry={baseEdgesGeo} rotation={[0, Math.PI / 6, 0]}>
		<T.LineBasicMaterial
			bind:ref={edgeMatRef}
			color={zone.edgeHex}
			transparent
			opacity={isActive ? 1 : 0.48}
		/>
	</T.LineSegments>
	<T.LineSegments geometry={capEdgesGeo} position={[0, 0.22, 0]} rotation={[0, Math.PI / 6, 0]}>
		<T.LineBasicMaterial color={zone.glowHex} transparent opacity={isActive ? 0.92 : 0.4} />
	</T.LineSegments>

	<!-- Active pedestal beacon ring -->
	<T.Mesh position={[0, 0.29, 0]} rotation={[-Math.PI / 2, 0, 0]}>
		<T.TorusGeometry args={[0.82, 0.018, 10, 48]} />
		<T.MeshStandardMaterial
			color={zone.glowHex}
			emissive={zone.glowHex}
			emissiveIntensity={isActive ? 1.2 : 0.28}
			transparent
			opacity={isActive ? 0.95 : 0.35}
		/>
	</T.Mesh>

	<!-- One-shot expanding pulse ring when mini-action runs -->
	<T.Mesh bind:ref={ringRef} position={[0, 0.32, 0]} rotation={[-Math.PI / 2, 0, 0]}>
		<T.RingGeometry args={[0.62, 0.78, 36]} />
		<T.MeshBasicMaterial
			bind:ref={ringMatRef}
			color={zone.glowHex}
			transparent
			opacity={0}
			depthWrite={false}
			side={2}
		/>
	</T.Mesh>

	<!-- Zone-specific low-poly centerpiece sculpture -->
	<T.Group bind:ref={centerRef} position={[0, 0.28, 0]}>
		{#if zone.id === 'iot'}
			<!-- Sensor tower mast + 3 field telemetry spheres -->
			<T.Mesh position={[0, 0.48, 0]} userData={{ zoneId: zone.id }}>
				<T.CylinderGeometry args={[0.045, 0.09, 0.96, 8]} />
				<T.MeshStandardMaterial color="#1f4c43" emissive="#0b4b3f" emissiveIntensity={0.4} />
			</T.Mesh>
			<T.Mesh position={[0, 0.98, 0]} userData={{ zoneId: zone.id }}>
				<T.OctahedronGeometry args={[0.16, 0]} />
				<T.MeshStandardMaterial
					color="#8CE1BC"
					emissive="#8CE1BC"
					emissiveIntensity={isActive ? 1.35 : 0.55}
				/>
			</T.Mesh>
			<T.Mesh position={[-0.46, 0.2, 0.24]} userData={{ zoneId: zone.id }}>
				<T.SphereGeometry args={[0.11, 14, 14]} />
				<T.MeshStandardMaterial color="#8CE1BC" emissive="#59B997" emissiveIntensity={0.9} />
			</T.Mesh>
			<T.Mesh position={[0.42, 0.16, 0.28]} userData={{ zoneId: zone.id }}>
				<T.SphereGeometry args={[0.09, 14, 14]} />
				<T.MeshStandardMaterial color="#8CE1BC" emissive="#59B997" emissiveIntensity={0.75} />
			</T.Mesh>
			<T.Mesh position={[0.12, 0.18, -0.44]} userData={{ zoneId: zone.id }}>
				<T.SphereGeometry args={[0.095, 14, 14]} />
				<T.MeshStandardMaterial color="#59B997" emissive="#0B4B3F" emissiveIntensity={0.8} />
			</T.Mesh>
		{:else if zone.id === 'delivery'}
			<!-- CI/CD pipeline gate arches + deployment core cube -->
			<T.Mesh position={[0, 0.34, 0]} rotation={[0, Math.PI / 4, 0]} userData={{ zoneId: zone.id }}>
				<T.BoxGeometry args={[0.42, 0.42, 0.42]} />
				<T.MeshStandardMaterial
					color="#00685B"
					emissive="#35B49F"
					emissiveIntensity={isActive ? 0.95 : 0.38}
					roughness={0.28}
					metalness={0.35}
				/>
			</T.Mesh>
			<T.Mesh position={[-0.42, 0.28, 0]} rotation={[0, Math.PI / 2, 0]}>
				<T.TorusGeometry args={[0.26, 0.032, 8, 24, Math.PI]} />
				<T.MeshStandardMaterial color="#35B49F" emissive="#00685B" emissiveIntensity={0.8} />
			</T.Mesh>
			<T.Mesh position={[0.42, 0.28, 0]} rotation={[0, Math.PI / 2, 0]}>
				<T.TorusGeometry args={[0.26, 0.032, 8, 24, Math.PI]} />
				<T.MeshStandardMaterial color="#8CE1BC" emissive="#00685B" emissiveIntensity={0.7} />
			</T.Mesh>
			<T.Mesh position={[0, 0.72, 0]} userData={{ zoneId: zone.id }}>
				<T.CylinderGeometry args={[0.12, 0.12, 0.08, 6]} />
				<T.MeshStandardMaterial color="#8CE1BC" emissive="#35B49F" emissiveIntensity={1.1} />
			</T.Mesh>
		{:else if zone.id === 'security'}
			<!-- DPoS consensus ring + 4 cardinal validators + central shield prism -->
			<T.Mesh position={[0, 0.56, 0]} userData={{ zoneId: zone.id }}>
				<T.OctahedronGeometry args={[0.24, 0]} />
				<T.MeshStandardMaterial
					color="#8CE1BC"
					emissive="#00A691"
					emissiveIntensity={isActive ? 1.25 : 0.45}
					roughness={0.22}
					metalness={0.48}
				/>
			</T.Mesh>
			<T.Mesh position={[0, 0.46, 0]} rotation={[Math.PI / 2, 0, 0]}>
				<T.TorusGeometry args={[0.56, 0.025, 10, 40]} />
				<T.MeshStandardMaterial color="#8CE1BC" emissive="#43C5A3" emissiveIntensity={0.9} />
			</T.Mesh>
			<T.Mesh position={[0.56, 0.46, 0]}>
				<T.OctahedronGeometry args={[0.085, 0]} />
				<T.MeshStandardMaterial color="#8CE1BC" emissive="#8CE1BC" emissiveIntensity={0.9} />
			</T.Mesh>
			<T.Mesh position={[-0.56, 0.46, 0]}>
				<T.OctahedronGeometry args={[0.085, 0]} />
				<T.MeshStandardMaterial color="#8CE1BC" emissive="#8CE1BC" emissiveIntensity={0.9} />
			</T.Mesh>
			<T.Mesh position={[0, 0.46, 0.56]}>
				<T.OctahedronGeometry args={[0.085, 0]} />
				<T.MeshStandardMaterial color="#43C5A3" emissive="#43C5A3" emissiveIntensity={0.9} />
			</T.Mesh>
			<T.Mesh position={[0, 0.46, -0.56]}>
				<T.OctahedronGeometry args={[0.085, 0]} />
				<T.MeshStandardMaterial color="#43C5A3" emissive="#43C5A3" emissiveIntensity={0.9} />
			</T.Mesh>
		{:else if zone.id === 'community'}
			<!-- Tiered copper competition podium & certificate beacon -->
			<T.Mesh position={[-0.28, 0.16, 0.16]} userData={{ zoneId: zone.id }}>
				<T.BoxGeometry args={[0.3, 0.32, 0.3]} />
				<T.MeshStandardMaterial color="#CD955C" emissive="#5E4020" emissiveIntensity={0.65} />
			</T.Mesh>
			<T.Mesh position={[0, 0.28, -0.05]} userData={{ zoneId: zone.id }}>
				<T.BoxGeometry args={[0.32, 0.56, 0.32]} />
				<T.MeshStandardMaterial
					color="#E0A96E"
					emissive="#CD955C"
					emissiveIntensity={isActive ? 0.95 : 0.42}
				/>
			</T.Mesh>
			<T.Mesh position={[0.3, 0.12, 0.18]} userData={{ zoneId: zone.id }}>
				<T.BoxGeometry args={[0.28, 0.24, 0.28]} />
				<T.MeshStandardMaterial color="#B57F47" emissive="#5E4020" emissiveIntensity={0.55} />
			</T.Mesh>
			<T.Mesh position={[0, 0.72, -0.05]}>
				<T.SphereGeometry args={[0.12, 16, 16]} />
				<T.MeshStandardMaterial color="#F1C794" emissive="#CD955C" emissiveIntensity={1.2} />
			</T.Mesh>
		{:else}
			<!-- Archive monoliths for About, CV & Nodes & Narratives -->
			<T.Mesh position={[-0.28, 0.36, -0.08]} userData={{ zoneId: zone.id }}>
				<T.BoxGeometry args={[0.22, 0.72, 0.42]} />
				<T.MeshStandardMaterial color="#CD955C" emissive="#5E4020" emissiveIntensity={0.5} />
			</T.Mesh>
			<T.Mesh position={[0.04, 0.28, 0.1]} userData={{ zoneId: zone.id }}>
				<T.BoxGeometry args={[0.22, 0.56, 0.38]} />
				<T.MeshStandardMaterial
					color="#E0A96E"
					emissive="#CD955C"
					emissiveIntensity={isActive ? 0.85 : 0.35}
				/>
			</T.Mesh>
			<T.Mesh position={[0.34, 0.2, -0.14]} userData={{ zoneId: zone.id }}>
				<T.BoxGeometry args={[0.22, 0.4, 0.36]} />
				<T.MeshStandardMaterial color="#35B49F" emissive="#00685B" emissiveIntensity={0.55} />
			</T.Mesh>
			<T.Mesh position={[0.04, 0.74, 0.1]}>
				<T.OctahedronGeometry args={[0.11, 0]} />
				<T.MeshStandardMaterial color="#8CE1BC" emissive="#8CE1BC" emissiveIntensity={1.0} />
			</T.Mesh>
		{/if}
	</T.Group>
</T.Group>
