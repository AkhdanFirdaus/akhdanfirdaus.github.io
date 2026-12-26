import gsap from 'gsap';

export const WORLD_MOTION_DURATION = {
	camera: 0.92,
	nodeLift: 0.62,
	material: 0.48,
	pulseRing: 0.95,
	packet: 0.88
} as const;

export const WORLD_MOTION_EASE = {
	camera: 'power3.out',
	node: 'power2.out',
	pulse: 'power2.out',
	packet: 'power2.inOut'
} as const;

export interface WorldMotionScope {
	add(fn: () => void): void;
	revert(): void;
}

export function createWorldMotionScope(): WorldMotionScope {
	const ctx = gsap.context(() => {});
	return {
		add(fn: () => void) {
			ctx.add(fn);
		},
		revert() {
			ctx.revert();
		}
	};
}

export function tweenWorldTarget(
	target: gsap.TweenTarget,
	vars: gsap.TweenVars,
	onInvalidate: () => void
): gsap.core.Tween {
	gsap.killTweensOf(target);
	return gsap.to(target, {
		...vars,
		onUpdate: () => {
			vars.onUpdate?.();
			onInvalidate();
		}
	});
}

export function tweenWorldFromTo(
	target: gsap.TweenTarget,
	fromVars: gsap.TweenVars,
	toVars: gsap.TweenVars,
	onInvalidate: () => void
): gsap.core.Tween {
	gsap.killTweensOf(target);
	return gsap.fromTo(target, fromVars, {
		...toVars,
		onUpdate: () => {
			toVars.onUpdate?.();
			onInvalidate();
		}
	});
}

export function detectWebGL2Support(): boolean {
	if (typeof window === 'undefined' || typeof document === 'undefined') {
		return false;
	}
	try {
		const canvas = document.createElement('canvas');
		const gl = canvas.getContext('webgl2', {
			antialias: true,
			alpha: true,
			powerPreference: 'high-performance'
		});
		if (!gl) return false;
		const loseCtx = gl.getExtension('WEBGL_lose_context');
		loseCtx?.loseContext();
		return true;
	} catch {
		return false;
	}
}

export function getReducedMotionQuery(): MediaQueryList | null {
	if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
		return null;
	}
	return window.matchMedia('(prefers-reduced-motion: reduce)');
}

export function prefersReducedMotion(): boolean {
	return getReducedMotionQuery()?.matches ?? false;
}

export function getAdaptiveDpr(): number {
	if (typeof window === 'undefined') return 1;
	return Math.min(window.devicePixelRatio || 1, 2);
}
