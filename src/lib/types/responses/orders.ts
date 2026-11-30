import type { Order } from '../domain/order.js';

export interface OrdersPageResponse {
	orders: Order[];
}
