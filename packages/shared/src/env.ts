const VERCEL_ENVIRONMENTS = ['production', 'preview', 'development'] as const;
type VercelEnvironment = (typeof VERCEL_ENVIRONMENTS)[number];

export function parseVercelEnvironment(value: string | undefined): VercelEnvironment | undefined {
	if (value === undefined) return undefined;

	const environment = VERCEL_ENVIRONMENTS.find((env) => env === value);
	if (environment === undefined) {
		// Treating a typo as an unset value could silently disable production analytics.
		throw new Error(`VERCEL_ENV must be one of ${VERCEL_ENVIRONMENTS.join(', ')}.`);
	}
	return environment;
}

export function parseVercelCommitSha(value: string | undefined): string | undefined {
	if (value === undefined) return undefined;
	if (!/^[0-9a-f]{40}$/i.test(value)) {
		throw new Error('VERCEL_GIT_COMMIT_SHA must be a full Git commit SHA.');
	}
	return value;
}
