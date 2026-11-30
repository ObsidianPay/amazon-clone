import type { Handle } from '@sveltejs/kit/hooks';
import type { QueryBus } from '../cqrs/MessageBus.js';
import { AuthenticateSessionQuery } from '../queries/Users.js';
import { SessionService } from '../services/SessionService.js';
import type { Middleware } from './Middleware.js';

/** Resolves the session cookie into `event.locals.user`. */
export class AuthenticationMiddleware implements Middleware {
	constructor(private readonly queries: () => QueryBus) {}

	readonly handle: Handle = async ({ event, resolve }) => {
		event.locals.user = null;

		const cookie = event.cookies.get(SessionService.COOKIE_NAME);

		if (cookie) {
			event.locals.user = await this.queries().execute(new AuthenticateSessionQuery(cookie));

			if (!event.locals.user) {
				event.cookies.delete(SessionService.COOKIE_NAME, { path: '/' });
			}
		}

		return resolve(event);
	};
}
