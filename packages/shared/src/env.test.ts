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
	const game = { project: { id: 'prj_game' }, production: { alias: 'tictactoe.qgame.app' } };
	const other = { project: { id: 'prj_other' }, preview: { branch: 'other.vercel.app' } };

	it('uses the configured project’s branch even when another project is listed first', () => {
		const projects = JSON.stringify([
			other,
			{ ...game, preview: { branch: 'game-branch.vercel.app' } }
		]);
		const preview = parsePreviewOrigin(projects, game.project.id);
		expect(appOrigin('tictactoe', 'preview', preview)).toBe('https://game-branch.vercel.app');
	});
	it.each([undefined, JSON.stringify([other]), JSON.stringify([{ ...game, preview: {} }])])(
		'never falls back to another project or production on Preview with %j',
		(value) => {
			const preview = parsePreviewOrigin(value, game.project.id);
			expect(() => appOrigin('tictactoe', 'preview', preview)).toThrow('VERCEL_RELATED_PROJECTS');
		}
	);
	it('always uses the public domains in production', () => {
		const preview = parsePreviewOrigin(JSON.stringify([game]), game.project.id);
		expect(appOrigin('tictactoe', 'production', preview)).toBe('https://tictactoe.qgame.app');
		expect(appOrigin('arena', 'production', 'https://arena-branch.vercel.app')).toBe(
			'https://qgame.app'
		);
	});
	it.each([
		null,
		'',
		'https://test.vercel.app',
		'qgame.app',
		'a.vercel.app/redirect',
		'test.vercel.app@example.org'
	])('rejects %j as a Preview branch hostname', (branch) => {
		const projects = JSON.stringify([{ ...game, preview: { branch } }]);
		expect(() => parsePreviewOrigin(projects, game.project.id)).toThrow('Preview');
	});
});
