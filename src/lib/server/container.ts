import {
	CreateCheckoutSessionCommand,
	CreateCheckoutSessionHandler
} from './commands/CreateCheckoutSession.js';
import {
	CreatePaymentIntentCommand,
	CreatePaymentIntentHandler
} from './commands/CreatePaymentIntent.js';
import { CreateSessionCommand, CreateSessionHandler } from './commands/CreateSession.js';
import { PlaceCashOrderCommand, PlaceCashOrderHandler } from './commands/PlaceCashOrder.js';
import { RecordCardOrderCommand, RecordCardOrderHandler } from './commands/RecordCardOrder.js';
import { SaveUserDetailsCommand, SaveUserDetailsHandler } from './commands/SaveUserDetails.js';
import { CommandBus, QueryBus } from './cqrs/MessageBus.js';
import { FAKESTORE_API_URL } from '$app/env/private';
import { FakeStoreApi } from './infrastructure/FakeStoreApi.js';
import { FirebaseAdmin } from './infrastructure/FirebaseAdmin.js';
import { StripeClient } from './infrastructure/StripeClient.js';
import { AuthenticationMiddleware } from './middleware/AuthenticationMiddleware.js';
import type { Middleware } from './middleware/Middleware.js';
import { RouteGuardMiddleware } from './middleware/RouteGuardMiddleware.js';
import { ListOrdersHandler, ListOrdersQuery } from './queries/Orders.js';
import {
	GetProductHandler,
	GetProductQuery,
	GetProductSuggestionsHandler,
	GetProductSuggestionsQuery,
	ListProductsHandler,
	ListProductsQuery
} from './queries/Products.js';
import {
	AuthenticateSessionHandler,
	AuthenticateSessionQuery,
	GetUserDetailsHandler,
	GetUserDetailsQuery
} from './queries/Users.js';
import { OrderRepository } from './repositories/OrderRepository.js';
import { ProductRepository } from './repositories/ProductRepository.js';
import { UserRepository } from './repositories/UserRepository.js';
import { CartPricingService } from './services/CartPricingService.js';
import { PaymentService } from './services/PaymentService.js';
import { SessionService } from './services/SessionService.js';

/**
 * Composition root. Everything is built lazily so that secrets and SDKs are
 * only touched when a request actually needs them (not during `vite build`).
 */
class Container {
	#lazy = new Map<string, unknown>();

	private single<T>(key: string, factory: () => T): T {
		if (!this.#lazy.has(key)) this.#lazy.set(key, factory());
		return this.#lazy.get(key) as T;
	}

	// Infrastructure
	get firebase() {
		return this.single('firebase', () => new FirebaseAdmin());
	}
	get stripe() {
		return this.single('stripe', () => new StripeClient());
	}
	get fakeStore() {
		return this.single('fakeStore', () => new FakeStoreApi(FAKESTORE_API_URL));
	}

	// Repositories
	get products() {
		return this.single('products', () => new ProductRepository(this.fakeStore));
	}
	get users() {
		return this.single('users', () => new UserRepository(this.firebase));
	}
	get orders() {
		return this.single('orders', () => new OrderRepository(this.firebase));
	}

	// Services
	get sessions() {
		return this.single('sessions', () => new SessionService(this.firebase));
	}
	get cartPricing() {
		return this.single('cartPricing', () => new CartPricingService(this.products));
	}
	get payments() {
		return this.single('payments', () => new PaymentService(this.stripe));
	}

	// CQRS
	get commands() {
		return this.single('commands', () =>
			new CommandBus()
				.register(CreateSessionCommand, new CreateSessionHandler(this.sessions))
				.register(SaveUserDetailsCommand, new SaveUserDetailsHandler(this.users))
				.register(
					CreatePaymentIntentCommand,
					new CreatePaymentIntentHandler(this.cartPricing, this.payments)
				)
				.register(
					RecordCardOrderCommand,
					new RecordCardOrderHandler(this.payments, this.cartPricing, this.orders)
				)
				.register(PlaceCashOrderCommand, new PlaceCashOrderHandler(this.cartPricing, this.orders))
				.register(
					CreateCheckoutSessionCommand,
					new CreateCheckoutSessionHandler(this.users, this.cartPricing, this.payments)
				)
		);
	}

	get queries() {
		return this.single('queries', () =>
			new QueryBus()
				.register(ListProductsQuery, new ListProductsHandler(this.products))
				.register(GetProductQuery, new GetProductHandler(this.products))
				.register(GetProductSuggestionsQuery, new GetProductSuggestionsHandler(this.products))
				.register(GetUserDetailsQuery, new GetUserDetailsHandler(this.users))
				.register(ListOrdersQuery, new ListOrdersHandler(this.orders))
				.register(AuthenticateSessionQuery, new AuthenticateSessionHandler(this.sessions))
		);
	}

	// Middleware (order matters: authenticate before guarding)
	get middleware(): Middleware[] {
		return this.single('middleware', () => [
			new AuthenticationMiddleware(() => this.queries),
			new RouteGuardMiddleware({
				authenticated: [
					'/orders',
					'/payment',
					'/auth/profile',
					'/auth/welcome',
					'/auth/admin',
					'/api/payments',
					'/api/orders',
					'/api/checkout-sessions'
				],
				guestOnly: ['/auth/login', '/auth/register', '/auth/password-reset']
			})
		]);
	}
}

export const container = new Container();
