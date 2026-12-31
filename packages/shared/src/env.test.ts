import { describe, expect, it } from 'vitest';
import { parseVercelCommitSha, parseVercelEnvironment } from './env.ts';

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
