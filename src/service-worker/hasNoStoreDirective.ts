export function hasNoStoreDirective(cacheControl: string | null): boolean {
	if (!cacheControl) return false;

	// Quoted directive arguments can contain commas and escaped quotes.
	return cacheControl
		.replace(/"(?:[^"\\]|\\.)*"/g, '""')
		.split(',')
		.some((directive) => directive.trim().toLowerCase() === 'no-store');
}
