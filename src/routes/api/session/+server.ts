import { CreateSessionCommand } from '#lib/server/commands/CreateSession.js';
import { container } from '#lib/server/container.js';
import { ApiEndpoint } from '#lib/server/http/ApiEndpoint.js';
import { SessionService } from '#lib/server/services/SessionService.js';
import { CreateSessionRequestSchema } from '#lib/types/requests/session.js';
import type { RequestHandler } from './$types';

/** Exchanges a Firebase ID token for an httpOnly session cookie. */
export const POST: RequestHandler = ApiEndpoint.handle(async ({ request, cookies }) => {
	const { idToken } = await ApiEndpoint.body(request, CreateSessionRequestSchema);
	const session = await container.commands.execute(new CreateSessionCommand(idToken));

	cookies.set(SessionService.COOKIE_NAME, session.value, {
		path: '/',
		httpOnly: true,
		sameSite: 'lax',
		maxAge: session.maxAgeSeconds
	});

	return new Response(null, { status: 204 });
});

export const DELETE: RequestHandler = ({ cookies }) => {
	cookies.delete(SessionService.COOKIE_NAME, { path: '/' });
	return new Response(null, { status: 204 });
};
