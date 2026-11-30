import { shuffle } from '#lib/domain/collections.js';
import type { Product } from '#lib/types/domain/product.js';
import type { Query, QueryHandler } from '../cqrs/types.js';
import { NotFoundError } from '../errors/DomainError.js';
import type { ProductRepository } from '../repositories/ProductRepository.js';

export class ListProductsQuery implements Query<Product[]> {
	declare readonly __result?: Product[];
}

export class ListProductsHandler implements QueryHandler<ListProductsQuery> {
	constructor(private readonly products: ProductRepository) {}

	execute() {
		return this.products.findAll();
	}
}

export class GetProductQuery implements Query<Product> {
	declare readonly __result?: Product;

	constructor(readonly id: number) {}
}

export class GetProductHandler implements QueryHandler<GetProductQuery> {
	constructor(private readonly products: ProductRepository) {}

	async execute({ id }: GetProductQuery) {
		const product = await this.products.findById(id);
		if (!product) throw new NotFoundError('Product not found');

		return product;
	}
}

export class GetProductSuggestionsQuery implements Query<Product[]> {
	declare readonly __result?: Product[];

	constructor(
		readonly excludeId: number,
		readonly count = 3
	) {}
}

export class GetProductSuggestionsHandler implements QueryHandler<GetProductSuggestionsQuery> {
	constructor(private readonly products: ProductRepository) {}

	async execute({ excludeId, count }: GetProductSuggestionsQuery) {
		const others = (await this.products.findAll()).filter((product) => product.id !== excludeId);
		return shuffle(others).slice(0, count);
	}
}
