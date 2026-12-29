import { describe, expect, it } from 'vitest';
import { variables } from './env.ts';

describe('VERCEL_GIT_COMMIT_SHA', () => {
	const { validate } = variables.VERCEL_GIT_COMMIT_SHA.schema['~standard'];

	it('allows an unset revision for local builds', async () => {
		expect(await validate(undefined)).toEqual({ value: undefined });
	});

	it('preserves a full commit SHA', async () => {
		const sha = '17428cf9fc3ea4eb160b9db4051fd4f4143b5ec2';
		expect(await validate(sha)).toEqual({ value: sha });
	});

	it.each(['', 'main', '17428cf', 'g'.repeat(40), 'a'.repeat(41)])('rejects %j', async (input) => {
		expect((await validate(input)).issues).toBeDefined();
	});
});
