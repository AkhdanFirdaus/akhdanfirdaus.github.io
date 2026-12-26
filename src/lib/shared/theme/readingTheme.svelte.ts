export type ReadingTheme = 'light' | 'dark';

const STORAGE_KEY = 'akhdan-reading-theme';

function getInitialTheme(): ReadingTheme {
	if (typeof document !== 'undefined') {
		const attr = document.documentElement.getAttribute('data-reading-theme');
		if (attr === 'dark' || attr === 'light') return attr;
	}
	return 'light';
}

let currentTheme = $state<ReadingTheme>(getInitialTheme());

function applyTheme(theme: ReadingTheme): void {
	if (typeof document !== 'undefined') {
		document.documentElement.setAttribute('data-reading-theme', theme);
	}
	if (typeof localStorage !== 'undefined') {
		try {
			localStorage.setItem(STORAGE_KEY, theme);
		} catch {
			// Ignore storage quota or private-mode errors
		}
	}
}

export const readingTheme = {
	get current(): ReadingTheme {
		return currentTheme;
	},
	get isDark(): boolean {
		return currentTheme === 'dark';
	},
	init(): void {
		if (typeof window === 'undefined') return;
		try {
			const stored = localStorage.getItem(STORAGE_KEY);
			if (stored === 'dark' || stored === 'light') {
				currentTheme = stored;
			} else {
				currentTheme = getInitialTheme();
			}
		} catch {
			currentTheme = getInitialTheme();
		}
		applyTheme(currentTheme);
	},
	set(theme: ReadingTheme): void {
		currentTheme = theme;
		applyTheme(theme);
	},
	toggle(): void {
		const next: ReadingTheme = currentTheme === 'light' ? 'dark' : 'light';
		currentTheme = next;
		applyTheme(next);
	}
};
