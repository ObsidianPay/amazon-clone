import { redirect } from '@sveltejs/kit';
import type { Handle } from '@sveltejs/kit/hooks';
import { Navigation } from '#lib/domain/Navigation.js';
import type { ApiErrorResponse } from '#lib/types/responses/api.js';
import type { Middleware } from './Middleware.js';

export interface RouteGuardRules {
	/** Route ids that require a signed-in user. */
	authenticated: readonly string[];
	/** Route ids only for signed-out visitors (login, register...). */
	guestOnly: readonly string[];
}

/**
 * Guards routes by their matched `route.id` (not the raw pathname, which can be
 * encoded to bypass string checks). Pages redirect; `/api` routes get a 401.
 */
export class RouteGuardMiddleware implements Middleware {
	readonly #authenticated: Set<string>;
	readonly #guestOnly: Set<string>;

	constructor(rules: RouteGuardRules) {
		this.#authenticated = new Set(rules.authenticated);
		this.#guestOnly = new Set(rules.guestOnly);
	}

	readonly handle: Handle = ({ event, resolve }) => {
		const routeId = event.route.id ?? '';
		const { user } = event.locals;

		if (!user && this.#authenticated.has(routeId)) {
			if (routeId.startsWith('/api/')) {
				return Response.json({ message: 'You need to sign in first' } satisfies ApiErrorResponse, {
					status: 401
				});
			}

			const next = encodeURIComponent(event.url.pathname + event.url.search);
			redirect(303, `/auth/login?next=${next}`);
		}

		if (user && this.#guestOnly.has(routeId)) {
			redirect(303, Navigation.safeNext(event.url.searchParams.get('next')));
		}

		return resolve(event);
	};
}
