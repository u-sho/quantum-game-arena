import { TICTACTOE_PREVIEW_ORIGIN, VERCEL_ENV } from '$app/env/public';
import { appOrigin } from '@qgame/shared/env';

export const TICTACTOE_ORIGIN = appOrigin('tictactoe', VERCEL_ENV, TICTACTOE_PREVIEW_ORIGIN);
export const REPOSITORY_URL = 'https://github.com/u-sho/quantum-game-arena';
