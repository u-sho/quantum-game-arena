import { expect, test } from 'vitest';
import { hasNoStoreDirective } from './hasNoStoreDirective.ts';

test.each([
	[null, false],
	['max-age=60', false],
	['no-store', true],
	['private, No-Store', true],
	['NO-STORE , max-age=0', true],
	['x-no-store', false],
	['private="x, no-store, y"', false],
	['private="x, y", no-store', true]
])('Cache-Control %s has no-store: %s', (header, expected) => {
	expect(hasNoStoreDirective(header)).toBe(expected);
});
