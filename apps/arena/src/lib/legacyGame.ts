const GAME_PATH = '/games/quantum-tictactoe';

export function legacyGamePath(pathname: string): string | undefined {
	const path = pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
	if (path === GAME_PATH || path === '/games/quantum-tic-tac-toe') return '/';
	if (path === GAME_PATH + '/tutorial') return '/tutorial';
	if (!path.startsWith(GAME_PATH + '/play/')) return undefined;

	// Keep the original escaping of the single room segment.
	const room = path.slice((GAME_PATH + '/play/').length);
	if (!room || room.includes('/') || room.includes('\\')) return undefined;
	return '/play/' + room;
}

export function gameDestination(origin: string, url: URL): URL | undefined {
	const path = legacyGamePath(url.pathname);
	if (!path) return undefined;
	const destination = new URL(origin);
	destination.pathname = path;
	destination.search = url.search;
	return destination;
}
