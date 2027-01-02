<script lang="ts">
import { resolve } from '$app/paths';
import Footer from '@qgame/ui/AppFooter.svelte';
import { ARENA_ORIGIN, REPOSITORY_URL } from './links.ts';

let { h = $bindable() }: { h: number | undefined } = $props();
</script>

<Footer
	bind:h
	arenaHref={ARENA_ORIGIN}
	licensesHref={resolve('/licenses')}
	repositoryHref={REPOSITORY_URL}
	twitterHref="https://twitter.com/QGameArena"
>
	&copy; 2021-{new Date().getFullYear()}
	<a rel="author" href="https://github.com/u-sho">Shouhei Uechi</a> & Takuma Nishimura.
</Footer>
