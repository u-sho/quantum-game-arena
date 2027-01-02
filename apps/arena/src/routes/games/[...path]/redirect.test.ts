import { expect, test } from 'vitest';
import { TICTACTOE_ORIGIN } from '#lib/links.ts';
import { GET } from './+server.ts';

test('the legacy endpoint permanently redirects to this build’s game origin', () => {
	const url = new URL('https://qgame.app/games/quantum-tictactoe/play/room-42?from=pwa');
	expect(() => GET({ url })).toThrow(
		expect.objectContaining({
			status: 308,
			location: TICTACTOE_ORIGIN + '/play/room-42?from=pwa'
		})
	);
});
