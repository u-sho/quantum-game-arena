import { defineEnvVars } from '@sveltejs/kit/env';
import {
	parsePreviewOrigin,
	parseVercelCommitSha,
	parseVercelEnvironment
} from '@qgame/shared/env';
// eslint-disable-next-line no-restricted-imports -- Use the project ID configured for this app's deployment.
import VercelConfig from '../vercel.json' with { type: 'json' };

export const variables = defineEnvVars({
	// eslint-disable-next-line @typescript-eslint/naming-convention -- Must match Vercel's environment variable.
	VERCEL_RELATED_PROJECTS: {
		public: true,
		static: true,
		schema: (value: string | undefined): string | undefined =>
			parsePreviewOrigin(value, VercelConfig.relatedProjects[0])
	},
	// eslint-disable-next-line @typescript-eslint/naming-convention -- Must match Vercel's environment variable.
	VERCEL_GIT_COMMIT_SHA: {
		public: true,
		static: true,
		schema: parseVercelCommitSha
	},
	// eslint-disable-next-line @typescript-eslint/naming-convention -- Must match Vercel's environment variable.
	VERCEL_ENV: {
		public: true,
		static: true,
		schema: parseVercelEnvironment
	}
});
