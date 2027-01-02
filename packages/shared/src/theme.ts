const THEMES = ['auto', 'dark', 'light'] as const;
export type Theme = (typeof THEMES)[number];

export function isTheme(value: string | null): value is Theme {
	return THEMES.some((theme) => theme === value);
}

export const PORTAL_THEME_COOKIE = 'qgame-arena-theme';
