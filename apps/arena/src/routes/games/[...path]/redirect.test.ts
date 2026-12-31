import { expect, test } from 'vitest';
import { TICTACTOE_ORIGIN } from '#lib/links.ts';
import { GET } from './+server.ts';

test('the legacy endpoint permits a temporary redirect to this build’s game origin', () => {
	const url = new URL('https://qgame.app/games/quantum-tictactoe/play/room-42?from=pwa');
	expect(() => GET({ url })).toThrow(
		expect.objectContaining({
			status: 307,
			location: TICTACTOE_ORIGIN + '/play/room-42?from=pwa'
		})
	);
});
