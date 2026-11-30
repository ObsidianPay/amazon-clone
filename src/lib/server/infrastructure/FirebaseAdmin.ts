import { FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY } from '$app/env/private';
import { PUBLIC_FIREBASE_PROJECT_ID } from '$app/env/public';
import { cert, getApp, getApps, initializeApp, type App } from 'firebase-admin/app';
import { getAuth, type Auth } from 'firebase-admin/auth';
import { getFirestore, type Firestore } from 'firebase-admin/firestore';

/** Lazily initialises the Firebase Admin SDK from environment credentials. */
export class FirebaseAdmin {
	#app: App | undefined;

	get app(): App {
		return (this.#app ??= getApps().length
			? getApp()
			: initializeApp({
					credential: cert({
						projectId: PUBLIC_FIREBASE_PROJECT_ID,
						clientEmail: FIREBASE_CLIENT_EMAIL,
						privateKey: FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n')
					})
				}));
	}

	get auth(): Auth {
		return getAuth(this.app);
	}

	get firestore(): Firestore {
		return getFirestore(this.app);
	}
}
