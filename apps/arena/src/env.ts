import { defineEnvVars } from '@sveltejs/kit/env';
import {
	parsePreviewOrigin,
	parseVercelCommitSha,
	parseVercelEnvironment
} from '@qgame/shared/env';

export const variables = defineEnvVars({
	// eslint-disable-next-line @typescript-eslint/naming-convention -- Public build-time variable.
	TICTACTOE_PREVIEW_ORIGIN: { public: true, static: true, schema: parsePreviewOrigin },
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
