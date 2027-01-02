import { expect, test } from 'vitest';
import { gameTheme } from './theme.ts';

const portal = 'other=1; qgame-arena-theme=dark; next=2';

test.each([
	[null, portal, 'dark'],
	['unexpected', portal, 'dark'],
	['light', portal, 'light'],
	['auto', portal, 'auto'],
	[null, 'qgame-arena-theme=invalid', 'auto'],
	[null, 'other-qgame-arena-theme=light', 'auto'],
	[null, '', 'auto']
])('game preference %j with cookies %j displays %s', (saved, cookies, expected) => {
	expect(gameTheme(saved, cookies)).toBe(expected);
});
