<script lang="ts">
import { page } from '$app/state';
import OfflineApp from '#lib/games/quantum-tictactoe/OfflineApp.svelte';
</script>

<svelte:head>
	<meta name="robots" content="noindex" />
	<title>Quantum Tic-Tac-Toe - Quantum Game Arena</title>
	<meta property="og:url" content={`https://tictactoe.qgame.app${page.url.pathname}`} />
	<meta property="og:title" content="Quantum Tic-Tac-Toe - Quantum Game Arena" />
</svelte:head>

<main class="main">
	<h1 class="title">Quantum Tic-Tac-Toe</h1>
	<OfflineApp />
</main>

<style>
.main {
	width: 100%;
	height: 100%;
	margin-top: var(--header-height);
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: space-between;
}

.title {
	text-align: center;
}
</style>
