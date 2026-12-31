<script lang="ts">
import { onMount } from 'svelte';

type BeforeInstallPromptEvent = Event & {
	readonly platforms: readonly string[];
	readonly userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
	prompt: () => Promise<void>;
};

let installPrompt: BeforeInstallPromptEvent | null = $state(null);
let isInstalled = $state(false);

onMount(() => {
	const handleBeforeInstallPrompt = (event: Event): void => {
		event.preventDefault();
		installPrompt = event as BeforeInstallPromptEvent;
	};

	const handleAppInstalled = (): void => {
		installPrompt = null;
		isInstalled = true;
	};

	window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
	window.addEventListener('appinstalled', handleAppInstalled);

	return (): void => {
		window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
		window.removeEventListener('appinstalled', handleAppInstalled);
	};
});

async function _install(): Promise<void> {
	if (!installPrompt) return;
	const promptEvent = installPrompt;
	// Clear the stored event immediately to avoid reusing a single-use prompt
	installPrompt = null;
	await promptEvent.prompt();
	await promptEvent.userChoice;
}
</script>

{#if installPrompt && !isInstalled}
	<button class="install-button" onclick={_install} type="button" aria-label="アプリをインストール">
		<span>インストール</span>
		<svg
			aria-hidden="true"
			width="20"
			height="20"
			viewBox="0 0 20 20"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			stroke-linecap="round"
			stroke-linejoin="round"
		>
			<path d="M10 2v10m-4-4 4 4 4-4M3 13v4h14v-4" />
		</svg>
	</button>
{/if}

<style>
.install-button {
	display: flex;
	align-items: center;
	height: 100%;
	padding: 0 1em;
	background: none;
	border: none;
	cursor: pointer;
	color: var(--header-control-color, var(--theme-color));
	font-weight: bold;
	font-size: 16px;
	text-transform: uppercase;
	letter-spacing: 0.1em;
	transition: color 0.2s linear;
	&:hover {
		opacity: 0.85;
	}
}

.install-button svg {
	display: none;
}
@media (max-width: 580px) {
	.install-button {
		padding: 0 12px;
		& span {
			display: none;
		}
		& svg {
			display: block;
		}
	}
}
</style>
