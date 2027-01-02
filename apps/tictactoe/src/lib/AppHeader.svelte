<script lang="ts">
import { onMount } from 'svelte';
import { resolve } from '$app/paths';
import type { Theme } from '@qgame/shared/theme';
import Header from '@qgame/ui/AppHeader.svelte';
import { gameTheme } from './theme.ts';
import { ARENA_ORIGIN } from './links.ts';

let theme = $state<Theme>('auto');

onMount(() => {
	let saved: string | null = null;
	try {
		saved = localStorage.getItem('theme');
	} catch (error) {
		console.error('テーマの読み込みに失敗しました:', error);
	}
	let cookies = '';
	try {
		cookies = document.cookie;
	} catch (error) {
		console.error('ポータルのテーマを読み込めませんでした:', error);
	}
	theme = gameTheme(saved, cookies);
});

function _changeTheme(value: Theme): void {
	theme = value;
	try {
		localStorage.setItem('theme', value);
	} catch (error) {
		console.error('テーマの保存に失敗しました:', error);
	}
}
</script>

<Header
	homeHref={resolve('/')}
	navHref={ARENA_ORIGIN}
	navLabel="Arena"
	{theme}
	onThemeChange={_changeTheme}
>
	<h1>Quantum Tic-Tac-Toe</h1>
</Header>

<style>
h1 {
	margin: 0 0.75rem;
	font-size: clamp(0.95rem, 4.6vw, 1.4rem);
	line-height: 1.15;
	height: 56px;
	display: flex;
	align-items: center;
	color: var(--header-control-color);
}
</style>
