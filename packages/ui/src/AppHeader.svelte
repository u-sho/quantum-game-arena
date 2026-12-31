<script lang="ts">
import type { Snippet } from 'svelte';
import type { Theme } from '@qgame/shared/theme';
import ButtonThemeToggle from './ButtonThemeToggle.svelte';
import ButtonInstallPWA from './ButtonInstallPWA.svelte';

type AppHeaderProps = {
	homeHref: string;
	navHref: string;
	navLabel: string;
	theme: Theme;
	onThemeChange: (value: Theme) => void;
	children: Snippet;
};

const { homeHref, navHref, navLabel, theme, onThemeChange, children }: AppHeaderProps = $props();

$effect(() => {
	const root = document.documentElement;
	if (theme === 'auto') root.removeAttribute('data-theme');
	else root.setAttribute('data-theme', theme);
});
</script>

<header>
	<hgroup>
		<a href={homeHref}>{@render children()}</a>
	</hgroup>

	<nav>
		<ul>
			<li><a href={navHref}>{navLabel}</a></li>
			<li>
				<ButtonInstallPWA />
			</li>
			<li>
				<ButtonThemeToggle {theme} {onThemeChange} />
			</li>
		</ul>
	</nav>
</header>

<style>
header {
	position: fixed;
	top: 0;
	display: flex;
	justify-content: space-between;
	width: 100%;
	height: 56px;
	background-color: var(--header-bg-color);
	border-top: 4px solid var(--theme-color);
	border-bottom: 4px solid var(--theme-color);
	z-index: 100;

	& hgroup {
		min-width: 0;
	}
	& hgroup,
	& hgroup a {
		box-sizing: border-box;
	}
}

nav {
	display: flex;
	justify-content: center;

	& ul {
		position: relative;
		padding: 0;
		margin: 0;
		height: 54px;
		display: flex;
		justify-content: center;
		align-items: center;
		list-style: none;
		background-size: contain;

		& li {
			position: relative;
			height: 100%;
			&::before {
				--size: 6px;
				content: '';
				width: 0;
				height: 0;
				position: absolute;
				top: 0;
				left: calc(50% - var(--size));
				border: var(--size) solid transparent;
				border-top: var(--size) solid var(--accent-color);
			}
			&:not(:has(*))::before {
				display: none;
			}

			& a {
				display: flex;
				height: 100%;
				align-items: center;
				padding: 0 1em;
				@media (max-width: 420px) {
					padding: 0 0.5em;
					font-size: 14px;
				}
				color: var(--header-control-color, var(--theme-color));
				font-weight: bold;
				font-size: 16px;
				text-transform: uppercase;
				letter-spacing: 10%;
				text-decoration: none;
				transition: color 0.2s linear;
				&:hover {
					opacity: 0.85;
				}
			}
		}
	}
}
</style>
