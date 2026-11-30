import { error } from '@sveltejs/kit';
import { container } from '#lib/server/container.js';
import { PageLoad } from '#lib/server/http/PageLoad.js';
import { GetProductQuery, GetProductSuggestionsQuery } from '#lib/server/queries/Products.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const id = Number(params.id);
	if (!Number.isInteger(id)) error(404, 'Product not found');

	const { queries } = container;

	const [product, suggestions] = await Promise.all([
		PageLoad.unwrap(queries.execute(new GetProductQuery(id))),
		queries.execute(new GetProductSuggestionsQuery(id))
	]);

	return { product, suggestions };
};
