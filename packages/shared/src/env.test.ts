import { describe, expect, it } from 'vitest';
import {
	appOrigin,
	parsePreviewOrigin,
	parseVercelCommitSha,
	parseVercelEnvironment
} from './env.ts';

describe('VERCEL_GIT_COMMIT_SHA', () => {
	it('allows an unset revision for local builds', () => {
		expect(parseVercelCommitSha(undefined)).toBeUndefined();
	});

	it('preserves a full commit SHA', () => {
		const sha = '17428cf9fc3ea4eb160b9db4051fd4f4143b5ec2';
		expect(parseVercelCommitSha(sha)).toBe(sha);
	});

	it.each(['', 'main', '17428cf', 'g'.repeat(40), 'a'.repeat(41)])('rejects %j', (input) => {
		expect(() => parseVercelCommitSha(input)).toThrow('VERCEL_GIT_COMMIT_SHA');
	});
});

describe('VERCEL_ENV', () => {
	it.each(['production', 'preview', 'development', undefined])('preserves %j', (input) => {
		expect(parseVercelEnvironment(input)).toBe(input);
	});

	it.each(['', 'Production', 'staging'])('rejects %j', (input) => {
		expect(() => parseVercelEnvironment(input)).toThrow('VERCEL_ENV');
	});
});

describe('cross-app links', () => {
	it.each(['development', undefined] as const)(
		'links the two local servers in %j',
		(environment) => {
			expect(appOrigin('arena', environment, undefined)).toBe('http://localhost:3000');
			expect(appOrigin('tictactoe', environment, undefined)).toBe('http://localhost:3001');
		}
	);
	it('uses only the configured counterpart on Preview', () => {
		const preview = parsePreviewOrigin('https://game-branch.vercel.app');
		expect(appOrigin('tictactoe', 'preview', preview)).toBe(preview);
		expect(() => appOrigin('arena', 'preview', undefined)).toThrow('ARENA_PREVIEW_ORIGIN');
	});
	it('always uses the public domains in production', () => {
		expect(appOrigin('tictactoe', 'production', undefined)).toBe('https://tictactoe.qgame.app');
		expect(appOrigin('arena', 'production', 'https://arena-branch.vercel.app')).toBe(
			'https://qgame.app'
		);
	});
	it.each([
		'',
		'http://test.vercel.app',
		'https://qgame.app',
		'https://example.org',
		'https://a.vercel.app/redirect',
		'https://test.vercel.app@example.org'
	])('rejects %j as a Preview origin', (value) => {
		expect(() => parsePreviewOrigin(value)).toThrow('Preview');
	});
});
