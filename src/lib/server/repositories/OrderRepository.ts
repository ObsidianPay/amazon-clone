import { FieldValue, type Timestamp } from 'firebase-admin/firestore';
import type { NewOrder, Order } from '#lib/types/domain/order.js';
import type { FirebaseAdmin } from '../infrastructure/FirebaseAdmin.js';

interface OrderDocument extends NewOrder {
	created: Timestamp;
}

export class OrderRepository {
	constructor(private readonly firebase: FirebaseAdmin) {}

	private collection(email: string) {
		return this.firebase.firestore.collection('users').doc(email).collection('orders');
	}

	async findByUser(email: string): Promise<Order[]> {
		const snapshot = await this.collection(email).orderBy('created', 'desc').get();

		return snapshot.docs.map((doc) => {
			const data = doc.data() as OrderDocument;
			return { ...data, id: doc.id, created: data.created?.seconds ?? 0 };
		});
	}

	async exists(email: string, id: string): Promise<boolean> {
		return (await this.collection(email).doc(id).get()).exists;
	}

	/** Creates an order; pass `id` to make the write idempotent (e.g. a PaymentIntent id). */
	async create(email: string, order: NewOrder, id?: string): Promise<string> {
		const ref = id ? this.collection(email).doc(id) : this.collection(email).doc();
		await ref.set({ ...order, created: FieldValue.serverTimestamp() });
		return ref.id;
	}
}
