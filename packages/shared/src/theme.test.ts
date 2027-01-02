import { expect, test } from 'vitest';
import { isTheme } from './theme.ts';

test.each(['auto', 'dark', 'light'])('accepts the saved theme %j', (value) => {
	expect(isTheme(value)).toBe(true);
});

test.each([null, '', 'system', 'Dark'])('does not treat %j as a saved theme', (value) => {
	expect(isTheme(value)).toBe(false);
});
