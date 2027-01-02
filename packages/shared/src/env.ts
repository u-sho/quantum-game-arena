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

function _isObject(value: unknown): value is object {
	return typeof value === 'object' && value !== null;
}

// Only expose the paired project's branch origin to the client, never the full deployment metadata.
export function parsePreviewOrigin(
	value: string | undefined,
	projectId: string
): string | undefined {
	if (value === undefined) return undefined;
	const projects: unknown = JSON.parse(value);
	if (!Array.isArray(projects)) throw new Error('VERCEL_RELATED_PROJECTS must be an array.');
	for (const entry of projects) {
		if (!_isObject(entry) || !('project' in entry)) continue;
		const { project } = entry;
		if (!_isObject(project) || !('id' in project) || project.id !== projectId) continue;
		if (!('preview' in entry) || !_isObject(entry.preview) || !('branch' in entry.preview)) {
			return undefined;
		}
		const { branch } = entry.preview;
		if (
			typeof branch !== 'string' ||
			!/^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.vercel\.app$/u.test(branch)
		) {
			throw new Error('Expected a Preview branch hostname such as example.vercel.app.');
		}
		return `https://${branch}`;
	}
	return undefined;
}

export function appOrigin(
	app: keyof typeof PRODUCTION_ORIGINS,
	environment: VercelEnvironment | undefined,
	previewOrigin: string | undefined
): string {
	if (environment === 'production') return PRODUCTION_ORIGINS[app];
	if (environment === 'preview') {
		if (!previewOrigin)
			throw new Error(`VERCEL_RELATED_PROJECTS must include a Preview branch for ${app}.`);
		return previewOrigin;
	}
	return `http://localhost:${LOCAL_PORTS[app]}`;
}
