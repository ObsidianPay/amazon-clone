import type { Order } from '#lib/types/domain/order.js';
import type { Query, QueryHandler } from '../cqrs/types.js';
import type { OrderRepository } from '../repositories/OrderRepository.js';

export class ListOrdersQuery implements Query<Order[]> {
	declare readonly __result?: Order[];

	constructor(readonly email: string) {}
}

export class ListOrdersHandler implements QueryHandler<ListOrdersQuery> {
	constructor(private readonly orders: OrderRepository) {}

	execute({ email }: ListOrdersQuery) {
		return this.orders.findByUser(email);
	}
}
