<script lang="ts">
import type { Theme } from '@qgame/shared/theme';
import IconSun from './assets/icon-sun.svg.svelte';
import IconMoon from './assets/icon-moon.svg.svelte';
import IconAuto from './assets/icon-auto.svg.svelte';

const { theme, onThemeChange }: { theme: Theme; onThemeChange: (value: Theme) => void } = $props();

const actions = {
	auto: { next: 'dark', label: 'ダークテーマに切り替え', icon: IconMoon },
	dark: { next: 'light', label: 'ライトテーマに切り替え', icon: IconSun },
	light: { next: 'auto', label: 'ブラウザのテーマに切り替え', icon: IconAuto }
} as const;
const action = $derived(actions[theme]);

function _toggleTheme(): void {
	onThemeChange(action.next);
}
</script>

<button
	type="button"
	class="theme-toggle"
	onclick={_toggleTheme}
	aria-label={action.label}
	title={action.label}
>
	<action.icon style="width: 20px; height: 20px;" />
</button>

<style>
.theme-toggle {
	display: flex;
	height: 100%;
	align-items: center;
	padding: 0 1em;
	background: none;
	border: none;
	color: var(--header-control-color, var(--theme-color));
	cursor: pointer;
	transition: opacity 0.2s linear;
	&:hover {
		opacity: 0.85;
	}
}
</style>
