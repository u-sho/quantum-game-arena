import { legacyGamePath } from '#lib/legacyGame.ts';
import { self } from '$app/service-worker';

import { version } from '$app/env';
import { immutable, assets } from '$app/manifest';
import { asset } from '$app/paths';
import { hasNoStoreDirective } from '@qgame/shared/cache';

const ASSETS = `cache${version}`;
const OFFLINE_URL = asset('offline.html');
const cached = [
	...immutable.map(({ path }) => new URL(path, self.location.href).pathname),
	...assets.map(({ path }) => asset(path))
];

self.addEventListener('install', (event) => {
	event.waitUntil(
		caches
			.open(ASSETS)
			.then(async (cache) => cache.addAll(cached))
			.then(() => {
				void self.skipWaiting();
			})
	);
});

self.addEventListener('activate', (event) => {
	event.waitUntil(
		caches.keys().then(async (keys) => {
			// delete old caches
			for (const key of keys) {
				if (key !== ASSETS) await caches.delete(key);
			}
			void self.clients.claim();
		})
	);
});

self.addEventListener('fetch', (event) => {
	if (event.request.method !== 'GET' || event.request.headers.has('range')) return;

	const url = new URL(event.request.url);

	if (url.origin !== self.location.origin) return;
	// Allow the browser to follow the migration redirect without caching the game.
	if (legacyGamePath(url.pathname)) return;

	async function respond(): Promise<Response> {
		const cache = await caches.open(ASSETS);

		// always serve static files and bundler-generated assets from cache
		if (cached.includes(url.pathname)) {
			const response = await cache.match(event.request);
			if (response) return response;
		}

		// if (event.request.cache === 'only-if-cached') return;

		// for everything else, try the network first, falling back to
		// cache if the user is offline. (If the pages never change, you
		// might prefer a cache-first approach to a network-first one.)
		try {
			const response = await fetch(event.request);
			if (!(response instanceof Response)) {
				throw new Error('invalid response from fetch');
			}
			if (
				response.status === 200 &&
				!response.redirected &&
				!hasNoStoreDirective(response.headers.get('cache-control'))
			) {
				void cache.put(event.request, response.clone());
			}
			return response;
		} catch (err) {
			const response = await cache.match(event.request);
			if (response) return response;

			// return the offline page for navigation requests
			if (event.request.mode === 'navigate') {
				const offlineResponse = await cache.match(OFFLINE_URL);
				if (offlineResponse) return offlineResponse;
			}

			throw err;
		}
	}

	event.respondWith(respond());
});
