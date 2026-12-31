<script lang="ts">
import { onMount } from 'svelte';
import { resolve } from '$app/paths';
import { PORTAL_THEME_COOKIE, isTheme, type Theme } from '@qgame/shared/theme';
import Header from '@qgame/ui/AppHeader.svelte';
import { TICTACTOE_ORIGIN } from './links.ts';
import TitleLogo from '#lib/assets/logo-title_row-colored.svg.svelte';

let theme = $state<Theme>('auto');

function _shareTheme(value: Theme): void {
	// Local ports share cookies. Unrelated Preview hosts do not share a parent domain.
	const domain = location.hostname === 'qgame.app' ? '; Domain=qgame.app; Secure' : '';
	try {
		document.cookie = `${PORTAL_THEME_COOKIE}=${value}; Path=/; Max-Age=31536000; SameSite=Lax${domain}`;
	} catch (error) {
		console.error('テーマの共有に失敗しました:', error);
	}
}

function _saveTheme(value: Theme): void {
	try {
		localStorage.setItem('theme', value);
	} catch (error) {
		console.error('テーマの保存に失敗しました:', error);
	}
}

onMount(() => {
	let savedTheme: string | null;
	try {
		savedTheme = localStorage.getItem('theme');
	} catch (error) {
		console.error('テーマの読み込みに失敗しました:', error);
		return;
	}

	theme = isTheme(savedTheme) ? savedTheme : 'auto';
	if (theme === 'auto') _saveTheme(theme);
	_shareTheme(theme);
});

function _changeTheme(value: Theme): void {
	theme = value;
	_saveTheme(value);
	_shareTheme(value);
}
</script>

<Header
	homeHref={resolve('/')}
	navHref={TICTACTOE_ORIGIN}
	navLabel="Game"
	{theme}
	onThemeChange={_changeTheme}
>
	<TitleLogo style="height: 44px; max-width: calc(100% - 24px); margin: 6px 12px;" />
	<h1>Quantum Game Arena</h1>
</Header>

<style>
h1 {
	height: 0;
	width: 0;
	overflow: hidden;
	margin: 0;
}
</style>
