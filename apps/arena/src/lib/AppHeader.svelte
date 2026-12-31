<script lang="ts">
import { onMount } from 'svelte';
import { resolve } from '$app/paths';
import { isTheme, type Theme } from '@qgame/shared/theme';
import Header from '@qgame/ui/AppHeader.svelte';
import TitleLogo from '#lib/assets/logo-title_row-colored.svg.svelte';

let theme = $state<Theme>('auto');

function _applyTheme(value: Theme): void {
	theme = value;
	const root = document.documentElement;
	if (value === 'auto') root.removeAttribute('data-theme');
	else root.setAttribute('data-theme', value);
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
		_applyTheme('auto');
		return;
	}

	_applyTheme(isTheme(savedTheme) ? savedTheme : 'auto');
	if (theme === 'auto') _saveTheme(theme);
});

function _changeTheme(value: Theme): void {
	_applyTheme(value);
	_saveTheme(value);
}
</script>

<Header
	homeHref={resolve('/')}
	navHref={resolve('games/quantum-tictactoe')}
	navLabel="Game"
	{theme}
	onThemeChange={_changeTheme}
>
	<TitleLogo style="height: 44px; margin: 6px 12px;" />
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
