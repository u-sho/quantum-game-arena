<script lang="ts">
import { dev } from '$app/env';
import { VERCEL_ENV, VERCEL_GIT_COMMIT_SHA } from '$app/env/public';
import { asset, resolve } from '$app/paths';
import SourceLinks from '@qgame/ui/SourceLinks.svelte';
import { REPOSITORY_URL, TICTACTOE_ORIGIN } from '#lib/links.ts';
import AppFooter from '#lib/AppFooter.svelte';

// eslint-disable-next-line no-restricted-imports -- Use the single MIT license at the repository root.
import MitText from '../../../../../LICENSE?raw';

// Fail prerendering instead of directing recipients to an unrelated revision.
if ((VERCEL_ENV === 'production' || VERCEL_ENV === 'preview') && !VERCEL_GIT_COMMIT_SHA) {
	throw new Error('VERCEL_GIT_COMMIT_SHA is required to publish the corresponding source.');
}

let footerHeight = $state<number>();
</script>

<svelte:head>
	<title>Licenses & Source Code - Quantum Game Arena</title>
</svelte:head>

<main style:padding-bottom={footerHeight === undefined ? undefined : `${footerHeight}px`}>
	<h1>Licenses & Source Code</h1>
	<p>Quantum Game Arena ポータルの独自コードは MIT ライセンスで配布しています。</p>
	<p>
		量子三目並べのライセンスとソースコードは<a rel="external" href={`${TICTACTOE_ORIGIN}/licenses`}>
			ゲーム側のライセンスページ
		</a>で確認できます。
	</p>
	<h2>この版のソースコード</h2>
	<p>ZIP にはライセンスの異なる両アプリと共通パッケージが含まれます。</p>
	<SourceLinks repository={REPOSITORY_URL} revision={VERCEL_GIT_COMMIT_SHA} />
	<p>展開先で package.json 指定の Node.js と npm を使い、次の順で実行します。</p>
	<pre>
npm ci
npm run sync
npm run build --workspace @qgame/arena</pre>

	<details>
		<summary lang="en">MIT License</summary>
		<pre lang="en">{MitText}</pre>
	</details>

	<h2>第三者のライセンス</h2>
	<ul>
		<li><a href={asset('third-party-notices.txt')}>Feather のテーマアイコンと Vue.js の文書</a></li>
		{#if !dev}
			<li>
				<a rel="external" href={`${resolve('/licenses')}/client.txt`}>
					クライアントの依存ライブラリ
				</a>
			</li>
			<!-- The worker build emits this file after SvelteKit crawls prerendered pages. -->
			<li>
				<a rel="external" href={`${resolve('/licenses')}/service-worker.txt`}>
					Service Worker の依存ライブラリ
				</a>
			</li>
		{/if}
	</ul>
</main>
<AppFooter bind:h={footerHeight} />

<style>
main {
	max-width: var(--contents-width);
	margin: 0 auto;
	padding: calc(var(--header-height) + 1rem) 1.25rem 16rem;
	line-height: 1.75;
	overflow-wrap: anywhere;
}
h1 {
	font-size: clamp(1.4rem, 4vw, 2rem);
}
h2 {
	margin-top: 2rem;
	font-size: 1.25rem;
}
main :global(a),
summary {
	color: var(--header-control-color);
	text-decoration: underline;
	text-underline-offset: 0.2em;
}
summary {
	cursor: pointer;
}
pre {
	padding: 1rem;
	background: var(--bg-light-color);
	white-space: pre-wrap;
}
ul {
	padding-left: 1.25rem;
	margin-bottom: 3rem;
}
</style>
