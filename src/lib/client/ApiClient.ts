import type { CartItemRequest } from '#lib/types/requests/cart.js';
import type {
	CreateCheckoutSessionRequest,
	CreatePaymentIntentRequest,
	RecordCardOrderRequest
} from '#lib/types/requests/payment.js';
import type { CreateSessionRequest } from '#lib/types/requests/session.js';
import type { ApiErrorResponse } from '#lib/types/responses/api.js';
import type {
	CreateCheckoutSessionResponse,
	CreatePaymentIntentResponse,
	RecordOrderResponse
} from '#lib/types/responses/payment.js';

export class ApiError extends Error {
	constructor(
		message: string,
		readonly status: number,
		readonly fieldErrors?: ApiErrorResponse['fieldErrors']
	) {
		super(message);
		this.name = 'ApiError';
	}
}

/** Typed wrapper around this app's `/api` endpoints. */
export class ApiClient {
	constructor(private readonly fetcher: typeof fetch = (...args) => fetch(...args)) {}

	private async request<TResponse, TBody = undefined>(
		method: 'POST' | 'DELETE',
		path: string,
		body?: TBody
	): Promise<TResponse> {
		const res = await this.fetcher(path, {
			method,
			headers: body ? { 'content-type': 'application/json' } : undefined,
			body: body ? JSON.stringify(body) : undefined
		});

		if (!res.ok) {
			const error = (await res.json().catch(() => null)) as ApiErrorResponse | null;
			throw new ApiError(error?.message ?? res.statusText, res.status, error?.fieldErrors);
		}

		return (res.status === 204 ? undefined : await res.json()) as TResponse;
	}

	createSession(body: CreateSessionRequest) {
		return this.request<void, CreateSessionRequest>('POST', '/api/session', body);
	}

	deleteSession() {
		return this.request<void>('DELETE', '/api/session');
	}

	createPaymentIntent(items: CartItemRequest[]) {
		return this.request<CreatePaymentIntentResponse, CreatePaymentIntentRequest>(
			'POST',
			'/api/payments',
			{ items }
		);
	}

	recordCardOrder(body: RecordCardOrderRequest) {
		return this.request<RecordOrderResponse, RecordCardOrderRequest>('POST', '/api/orders', body);
	}

	createCheckoutSession(items: CartItemRequest[]) {
		return this.request<CreateCheckoutSessionResponse, CreateCheckoutSessionRequest>(
			'POST',
			'/api/checkout-sessions',
			{ items }
		);
	}
}

export const api = new ApiClient();
