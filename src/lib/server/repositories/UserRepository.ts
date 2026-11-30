import type { UserDetails } from '#lib/types/domain/user.js';
import type { FirebaseAdmin } from '../infrastructure/FirebaseAdmin.js';

export class UserRepository {
	constructor(private readonly firebase: FirebaseAdmin) {}

	private doc(email: string) {
		return this.firebase.firestore.collection('users').doc(email);
	}

	async findByEmail(email: string): Promise<UserDetails | null> {
		const snapshot = await this.doc(email).get();
		return snapshot.exists ? (snapshot.data() as UserDetails) : null;
	}

	async upsert(email: string, details: Partial<UserDetails>): Promise<void> {
		await this.doc(email).set(details, { merge: true });
	}
}
