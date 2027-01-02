<script lang="ts">
import AppHeader from '#lib/AppHeader.svelte';
import '@qgame/ui/global.css';

import { VERCEL_ENV } from '$app/env/public';
import { injectAnalytics } from '@vercel/analytics/sveltekit-next';
import { injectSpeedInsights } from '@vercel/speed-insights/sveltekit-next';
import type { Snippet } from 'svelte';

const { children }: { children: Snippet } = $props();

injectAnalytics({ mode: VERCEL_ENV === 'production' ? 'production' : 'development' });
injectSpeedInsights();
</script>

<AppHeader />
{@render children()}
