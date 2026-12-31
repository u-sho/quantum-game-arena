<script lang="ts">
import type { Snippet } from 'svelte';
import LogoWhite from './assets/logo_white.svg.svelte';
import TwitterLogoWhite from './assets/twitter-logo_white.svg.svelte';
import GithubMarkWhite from './assets/github-mark-white.svg.svelte';

type AppFooterProps = {
	h: number | undefined;
	arenaHref: string;
	licensesHref: string;
	repositoryHref: string;
	twitterHref: string;
	children: Snippet;
};

let {
	h = $bindable(),
	arenaHref,
	licensesHref,
	repositoryHref,
	twitterHref,
	children
}: AppFooterProps = $props();
</script>

<footer bind:clientHeight={h}>
	<div class="footer__logo">
		<a href={arenaHref}>
			<LogoWhite
				style="height: 100%; min-height: 1.75rem; max-height: 4rem; width: 100%; min-width: calc(1.75rem * 729.84/834.83); max-width: calc(112px * 834.83/729.84);"
			/>
			<h1 class="footer__title">Quantum Game Arena</h1>
		</a>
	</div>
	<div class="footer__links">
		<a href={twitterHref} class="twitter-button" aria-label="Twitter (X) account">
			<TwitterLogoWhite style="width: 1.25rem" />
		</a>
		<a href={repositoryHref} class="github-button" aria-label="GitHub repository">
			<GithubMarkWhite style="width: 1.25rem; height: 1.25rem" />
		</a>
	</div>
	<p class="copyright">
		{@render children()}
		<br />
		<a href={licensesHref} rel="license">Licenses & Source Code</a>
	</p>
</footer>

<style>
footer {
	position: absolute;
	bottom: 0;
	width: 100%;
	box-sizing: border-box;
	display: flex;
	flex-direction: column;
	justify-content: center;
	align-items: center;
	padding: 40px;
	background-color: var(--footer-bg-color);
	color: white;
	@media (min-width: 480px) {
		padding: 40px 0;
	}
}

.footer__logo {
	margin: 0;
	padding: 0 0 0.5rem;
	display: inline-flex;
	border-bottom: 1px solid white;
	& a {
		display: flex;
		align-items: center;
		justify-content: center;
		color: white;
	}
}

.footer__title {
	margin: 0 0 0 1rem;
	padding: 0;
	font-family: 'Arial', 'Hiragino Kaku Gothic', 'Noto Sans JP', sans-serif;
	font-weight: bold;
	font-size: 2rem;
	text-wrap: nowrap;

	@media (max-width: 480px) {
		margin-left: 0.5rem;
		line-height: 1.2;
		font-size: min(1.75rem, 7.5vw);
	}
}

.footer__links {
	margin: 0;
	padding: 0.2rem;
	display: inline-flex;
	flex-direction: row;
	justify-content: center;
	align-items: center;
	& a {
		margin: 0 0.5rem;
	}
}

a.twitter-button,
a.github-button {
	color: inherit;
	font-size: 1.25rem;
	height: 1.5rem;
	padding: 0.2rem 0;
	display: block;
}

p.copyright {
	margin: 0;
	padding: 0;
	font-size: 0.75rem;
	line-height: 1.5;
	text-align: center;
	& :global(a) {
		color: inherit;
	}
	& a[rel='license'] {
		text-decoration: underline;
		font-style: italic;
	}
}
</style>
