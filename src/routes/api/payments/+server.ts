import { CreatePaymentIntentCommand } from '#lib/server/commands/CreatePaymentIntent.js';
import { container } from '#lib/server/container.js';
import { ApiEndpoint } from '#lib/server/http/ApiEndpoint.js';
import { CreatePaymentIntentRequestSchema } from '#lib/types/requests/payment.js';
import type { CreatePaymentIntentResponse } from '#lib/types/responses/payment.js';
import type { RequestHandler } from './$types';

/** Creates a Stripe PaymentIntent for the (server-priced) cart. */
export const POST: RequestHandler = ApiEndpoint.handle(async (event) => {
	const user = ApiEndpoint.user(event);
	const { items } = await ApiEndpoint.body(event.request, CreatePaymentIntentRequestSchema);

	const response = await container.commands.execute(new CreatePaymentIntentCommand(user, items));

	return ApiEndpoint.json<CreatePaymentIntentResponse>(response, { status: 201 });
});
