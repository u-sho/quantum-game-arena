import { ARENA_PREVIEW_ORIGIN, VERCEL_ENV } from '$app/env/public';
import { appOrigin } from '@qgame/shared/env';

export const ARENA_ORIGIN = appOrigin('arena', VERCEL_ENV, ARENA_PREVIEW_ORIGIN);
export const REPOSITORY_URL = 'https://github.com/u-sho/quantum-game-arena';
