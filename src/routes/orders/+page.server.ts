import { container } from '#lib/server/container.js';
import { ListOrdersQuery } from '#lib/server/queries/Orders.js';
import type { OrdersPageResponse } from '#lib/types/responses/orders.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }): Promise<OrdersPageResponse> => ({
	orders: await container.queries.execute(new ListOrdersQuery(locals.user!.email))
});
