import type { SessionUser } from '#lib/types/domain/user.js';
import type { CartItemRequest } from '#lib/types/requests/cart.js';
import type { RecordOrderResponse } from '#lib/types/responses/payment.js';
import type { Command, CommandHandler } from '../cqrs/types.js';
import type { OrderRepository } from '../repositories/OrderRepository.js';
import type { CartPricingService } from '../services/CartPricingService.js';

export class PlaceCashOrderCommand implements Command<RecordOrderResponse> {
	declare readonly __result?: RecordOrderResponse;

	constructor(
		readonly user: SessionUser,
		readonly items: CartItemRequest[]
	) {}
}

export class PlaceCashOrderHandler implements CommandHandler<PlaceCashOrderCommand> {
	constructor(
		private readonly pricing: CartPricingService,
		private readonly orders: OrderRepository
	) {}

	async execute({ user, items }: PlaceCashOrderCommand) {
		const cart = await this.pricing.price(items);
		const orderId = await this.orders.create(user.email, {
			amount: cart.total,
			items: cart.items,
			type: 'cash'
		});

		return { orderId };
	}
}
