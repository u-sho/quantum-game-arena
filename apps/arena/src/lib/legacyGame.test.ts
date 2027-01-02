import { expect, test } from 'vitest';
import { gameDestination } from './legacyGame.ts';

const origin = 'https://tictactoe.qgame.app';
const old = '/games/quantum-tictactoe';

test.each([
	[old, '/'],
	['/games/quantum-tic-tac-toe/', '/'],
	[old + '/tutorial/', '/tutorial'],
	[old + '/play/ai', '/play/ai'],
	[old + '/play/human', '/play/human'],
	[old + '/play/room-42', '/play/room-42'],
	[old + '/play/%2F%2Fexample.org', '/play/%2F%2Fexample.org']
])('redirects %s to the configured origin with the query intact', (from, to) => {
	const query = '?next=https://example.org&key=a%2Bb&key=2';
	const url = new URL(from + query, 'https://qgame.app');
	expect(gameDestination(origin, url)?.href).toBe(origin + to + query);
});

test.each(['/manifest.webmanifest', '/play', '/play/1/2', '//example.org', '/other'])(
	'leaves %s out of the redirect',
	(suffix) => {
		expect(gameDestination(origin, new URL(old + suffix, 'https://qgame.app'))).toBeUndefined();
	}
);
