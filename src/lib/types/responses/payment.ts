export interface CreatePaymentIntentResponse {
	clientSecret: string;
	paymentIntentId: string;
	amount: number;
}

export interface RecordOrderResponse {
	orderId: string;
}

export interface CreateCheckoutSessionResponse {
	url: string;
}
