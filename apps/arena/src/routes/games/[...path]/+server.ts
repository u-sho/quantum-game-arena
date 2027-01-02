import { error, redirect, type RequestEvent } from '@sveltejs/kit';
import { gameDestination } from '#lib/legacyGame.ts';
import { TICTACTOE_ORIGIN } from '#lib/links.ts';

export const prerender = false;
export const trailingSlash = 'ignore';

export const GET = ({ url }: Pick<RequestEvent, 'url'>): never => {
	const destination = gameDestination(TICTACTOE_ORIGIN, url);
	if (!destination) error(404);
	redirect(308, destination, { external: [TICTACTOE_ORIGIN] });
};
