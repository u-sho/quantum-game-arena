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

export const LOCAL_PORTS = { arena: 3000, tictactoe: 3001 };
const PRODUCTION_ORIGINS = {
	arena: 'https://qgame.app',
	tictactoe: 'https://tictactoe.qgame.app'
};

export function parsePreviewOrigin(value: string | undefined): string | undefined {
	if (value === undefined) return undefined;
	// Only the paired project's configured origin may be used, never a path or user input.
	if (!/^https:\/\/[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.vercel\.app$/u.test(value)) {
		throw new Error('Expected an HTTPS Preview origin such as https://example.vercel.app.');
	}
	return value;
}

export function appOrigin(
	app: keyof typeof PRODUCTION_ORIGINS,
	environment: VercelEnvironment | undefined,
	previewOrigin: string | undefined
): string {
	if (environment === 'production') return PRODUCTION_ORIGINS[app];
	if (environment === 'preview') {
		if (!previewOrigin)
			throw new Error(`${app.toUpperCase()}_PREVIEW_ORIGIN is required on Preview.`);
		return previewOrigin;
	}
	return `http://localhost:${LOCAL_PORTS[app]}`;
}
