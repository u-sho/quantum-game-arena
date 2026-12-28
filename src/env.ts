import { defineEnvVars } from '@sveltejs/kit/env';

const VERCEL_ENVIRONMENTS = ['production', 'preview', 'development'] as const;
type VercelEnvironment = (typeof VERCEL_ENVIRONMENTS)[number];

export const variables = defineEnvVars({
	// eslint-disable-next-line @typescript-eslint/naming-convention -- Must match Vercel's environment variable.
	VERCEL_ENV: {
		public: true,
		static: true,
		schema: (value): VercelEnvironment | undefined => {
			if (value === undefined) return undefined;

			const environment = VERCEL_ENVIRONMENTS.find((env) => env === value);
			if (environment === undefined) {
				// Treating a typo as an unset value could silently disable production analytics.
				throw new Error(`VERCEL_ENV must be one of ${VERCEL_ENVIRONMENTS.join(', ')}.`);
			}
			return environment;
		}
	}
});
