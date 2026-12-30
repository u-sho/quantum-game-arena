<script lang="ts">
import { dev } from '$app/env';
import { VERCEL_ENV, VERCEL_GIT_COMMIT_SHA } from '$app/env/public';
import { asset, resolve } from '$app/paths';
import AppFooter from '#lib/AppFooter.svelte';
import GplText from '#lib/games/quantum-tictactoe/LICENSE?raw';
// eslint-disable-next-line no-restricted-imports -- Use the single MIT license at the repository root.
import MitText from '../../../../../LICENSE?raw';

// Fail prerendering instead of directing recipients to an unrelated revision.
if ((VERCEL_ENV === 'production' || VERCEL_ENV === 'preview') && !VERCEL_GIT_COMMIT_SHA) {
	throw new Error('VERCEL_GIT_COMMIT_SHA is required to publish the corresponding source.');
}

const repository = 'https://github.com/u-sho/quantum-game-arena';
let footerHeight = $state<number>();
</script>

<svelte:head>
	<title>Licenses & Source Code - Quantum Game Arena</title>
</svelte:head>

<main style:padding-bottom={footerHeight === undefined ? undefined : `${footerHeight}px`}>
	<h1>Licenses & Source Code</h1>
	<p>
		量子三目並べを含む Quantum Game Arena は、GNU General Public License
		第3版（GPL-3.0-only）で配布しています。
		本プログラムは無保証です。GPL 第3版の条件に従って改変・再配布できます。
	</p>
	<details>
		<summary lang="en">GNU General Public License v3.0</summary>
		<pre lang="en">{GplText}</pre>
	</details>

	<h2>この版のソースコード</h2>
	{#if VERCEL_GIT_COMMIT_SHA}
		<p>
			<a rel="external" href={`${repository}/archive/${VERCEL_GIT_COMMIT_SHA}.zip`}>
				ソースコードをダウンロード（ZIP）
			</a>
			<br />
			コミット
			<a rel="external" href={`${repository}/tree/${VERCEL_GIT_COMMIT_SHA}`}>
				<code>{VERCEL_GIT_COMMIT_SHA}</code>
			</a>
		</p>
		<p>
			<a rel="external" href={`${repository}/blob/${VERCEL_GIT_COMMIT_SHA}/README.md#building`}>
				この版のビルド手順
			</a>
		</p>
	{:else}
		<p>このビルドにはコミット情報がありません。<a href={repository}>開発リポジトリ</a></p>
	{/if}
	<p>展開先で package.json 指定の Node.js と npm を使い、次の順で実行します。</p>
	<pre>
npm ci
npm run sync
npm run build</pre>

	<h2>量子三目並べ</h2>
	<p>
		<a
			href="https://github.com/rohanp/QuantumTicTacToe/tree/96a61a0925d3c614ca6cd41a22a143cf4860bc4e"
		>
			原作 QuantumTicTacToe
		</a>
		&copy; 2017 Rohan Pandit
	</p>
	<ul>
		<li>2021-06-10 Svelte と TypeScript への移植・改変（&copy; 2021 Shouhei Uechi）</li>
		<li>2021-06-17 対局メッセージの日本語訳（&copy; 2021 Takuma Nishimura）</li>
		<li>2024-05-04 AI 対局を追加</li>
		<li>2026-12-29 SvelteKit 3 への移行とライセンス表示の更新</li>
	</ul>

	<h2>独自コード</h2>
	<p>
		原作に由来しない独自コードは、個別に MIT
		ライセンスでも利用できます。再配布の際は著作権表示と許諾文を保持してください。
	</p>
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
a,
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
