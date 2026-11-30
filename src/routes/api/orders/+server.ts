import { RecordCardOrderCommand } from '#lib/server/commands/RecordCardOrder.js';
import { container } from '#lib/server/container.js';
import { ApiEndpoint } from '#lib/server/http/ApiEndpoint.js';
import { RecordCardOrderRequestSchema } from '#lib/types/requests/payment.js';
import type { RecordOrderResponse } from '#lib/types/responses/payment.js';
import type { RequestHandler } from './$types';

/** Records an order for a card payment the browser confirmed with Stripe. */
export const POST: RequestHandler = ApiEndpoint.handle(async (event) => {
	const user = ApiEndpoint.user(event);
	const { paymentIntentId, items } = await ApiEndpoint.body(
		event.request,
		RecordCardOrderRequestSchema
	);

	const response = await container.commands.execute(
		new RecordCardOrderCommand(user, paymentIntentId, items)
	);

	return ApiEndpoint.json<RecordOrderResponse>(response, { status: 201 });
});
