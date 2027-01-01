import { VERCEL_ENV, VERCEL_RELATED_PROJECTS as previewOrigin } from '$app/env/public';
import { appOrigin } from '@qgame/shared/env';

export const ARENA_ORIGIN = appOrigin('arena', VERCEL_ENV, previewOrigin);
export const REPOSITORY_URL = 'https://github.com/u-sho/quantum-game-arena';
