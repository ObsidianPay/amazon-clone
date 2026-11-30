import { container } from '#lib/server/container.js';
import { UpstreamError } from '#lib/server/errors/DomainError.js';
import { ListProductsQuery } from '#lib/server/queries/Products.js';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ locals }) => {
	try {
		return {
			user: locals.user,
			products: await container.queries.execute(new ListProductsQuery()),
			catalogueError: null
		};
	} catch (error) {
		// Keep the rest of the site usable (cart, orders, account) if the catalogue is down.
		if (!(error instanceof UpstreamError)) throw error;
		console.error(error);
		return { user: locals.user, products: [], catalogueError: error.message };
	}
};
