import gsap from 'gsap';

export const MOTION_DURATION = {
	camera: 0.85,
	layer: 0.78,
	scale: 0.65,
	ring: 0.9,
	material: 0.55,
	edge: 0.5,
	pulseBase: 0.7,
	pulseStagger: 0.08
} as const;

export const MOTION_EASE = {
	standard: 'power3.out',
	material: 'power2.out',
	pulse: 'power2.inOut'
} as const;

export interface MotionScope {
	add(fn: () => void): void;
	revert(): void;
}

export function createMotionScope(): MotionScope {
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

export function tweenTarget(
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

export function tweenTargetFromTo(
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
