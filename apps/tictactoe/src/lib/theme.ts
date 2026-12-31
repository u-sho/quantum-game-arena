import { isTheme, PORTAL_THEME_COOKIE, type Theme } from '@qgame/shared/theme';

export function gameTheme(saved: string | null, cookies: string): Theme {
	if (isTheme(saved)) return saved;
	const prefix = PORTAL_THEME_COOKIE + '=';
	const inherited = cookies
		.split(';')
		.map((item) => item.trim())
		.find((item) => item.startsWith(prefix))
		?.slice(prefix.length);
	return inherited && isTheme(inherited) ? inherited : 'auto';
}
