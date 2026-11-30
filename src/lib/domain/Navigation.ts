export class Navigation {
	/** Only allow same-site relative paths as post-login/post-form redirect targets. */
	static safeNext(next: string | null | undefined): string {
		return next && next.startsWith('/') && !next.startsWith('//') && !next.startsWith('/\\')
			? next
			: '/';
	}
}
