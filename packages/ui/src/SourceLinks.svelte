<script lang="ts">
const { repository, revision }: { repository: string; revision: string | undefined } = $props();
</script>

{#if revision}
	<p>
		<a rel="external" href={`${repository}/archive/${revision}.zip`}>
			ソースコードをダウンロード（ZIP）
		</a>
		<br />
		コミット
		<a rel="external" href={`${repository}/tree/${revision}`}>
			<code>{revision}</code>
		</a>
	</p>
	<p>
		<a rel="external" href={`${repository}/blob/${revision}/README.md#building`}>
			この版のビルド手順
		</a>
	</p>
{:else}
	<p>このビルドにはコミット情報がありません。<a href={repository}>開発リポジトリ</a></p>
{/if}
