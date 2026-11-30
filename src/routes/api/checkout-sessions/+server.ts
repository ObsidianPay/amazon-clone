import { CreateCheckoutSessionCommand } from '#lib/server/commands/CreateCheckoutSession.js';
import { container } from '#lib/server/container.js';
import { ApiEndpoint } from '#lib/server/http/ApiEndpoint.js';
import { CreateCheckoutSessionRequestSchema } from '#lib/types/requests/payment.js';
import type { CreateCheckoutSessionResponse } from '#lib/types/responses/payment.js';
import type { RequestHandler } from './$types';

/** Starts a Stripe-hosted Checkout session and returns its URL. */
export const POST: RequestHandler = ApiEndpoint.handle(async (event) => {
	const user = ApiEndpoint.user(event);
	const { items } = await ApiEndpoint.body(event.request, CreateCheckoutSessionRequestSchema);

	const response = await container.commands.execute(
		new CreateCheckoutSessionCommand(user, items, event.url.origin)
	);

	return ApiEndpoint.json<CreateCheckoutSessionResponse>(response, { status: 201 });
});
