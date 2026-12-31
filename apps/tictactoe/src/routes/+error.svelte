<script lang="ts">
import { page } from '$app/state';
</script>

<svelte:head>
	<link rel="canonical" href="https://tictactoe.qgame.app/" />
	<title>Quantum Tic-Tac-Toe</title>
	<meta property="og:url" content="https://tictactoe.qgame.app/" />
	<meta property="og:title" content="Quantum Tic-Tac-Toe" />
</svelte:head>

<main style:padding="var(--header-height) 1rem 0">
	<h1>{page.status}: {page.error?.message}</h1>
</main>
