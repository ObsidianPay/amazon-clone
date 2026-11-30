import { refreshAll } from '$app/navigation';
import {
	PUBLIC_FIREBASE_API_KEY,
	PUBLIC_FIREBASE_APP_ID,
	PUBLIC_FIREBASE_AUTH_DOMAIN,
	PUBLIC_FIREBASE_MEASUREMENT_ID,
	PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
	PUBLIC_FIREBASE_PROJECT_ID,
	PUBLIC_FIREBASE_STORAGE_BUCKET
} from '$app/env/public';
import { getApp, getApps, initializeApp } from 'firebase/app';
import {
	createUserWithEmailAndPassword,
	getAuth,
	GoogleAuthProvider,
	sendEmailVerification,
	sendPasswordResetEmail,
	signInWithEmailAndPassword,
	signInWithPopup,
	signOut,
	updateProfile,
	type Auth,
	type User
} from 'firebase/auth';
import type { LoginRequest, RegisterRequest } from '#lib/types/requests/auth.js';
import { api, type ApiClient } from './ApiClient.js';

/**
 * Browser-side authentication. Firebase verifies credentials; the resulting ID
 * token is exchanged for an httpOnly session cookie that the server trusts.
 */
export class AuthClient {
	static readonly VERIFY_EMAIL_MESSAGE =
		'Verify your email to complete registration. Check your inbox/spam for verification email.';
	static readonly PASSWORD_RESET_MESSAGE = 'Check your mail for the password reset link.';

	#auth: Auth | undefined;

	constructor(private readonly api: ApiClient) {}

	/** Lazily initialised so nothing touches Firebase during SSR. */
	private get auth(): Auth {
		return (this.#auth ??= getAuth(
			getApps().length
				? getApp()
				: initializeApp({
						apiKey: PUBLIC_FIREBASE_API_KEY,
						authDomain: PUBLIC_FIREBASE_AUTH_DOMAIN,
						projectId: PUBLIC_FIREBASE_PROJECT_ID,
						storageBucket: PUBLIC_FIREBASE_STORAGE_BUCKET,
						messagingSenderId: PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
						appId: PUBLIC_FIREBASE_APP_ID,
						measurementId: PUBLIC_FIREBASE_MEASUREMENT_ID
					})
		));
	}

	async login({ email, password }: LoginRequest) {
		const { user } = await signInWithEmailAndPassword(this.auth, email, password);

		if (!user.emailVerified) {
			await sendEmailVerification(user);
			await signOut(this.auth);
			throw new Error(
				'Email is not verified. We have sent the verification link again. Please check your inbox/spam.'
			);
		}

		await this.startSession(user);
	}

	/** Creates the account and sends a verification email; the user logs in once verified. */
	async register({ name, email, password }: RegisterRequest) {
		const { user } = await createUserWithEmailAndPassword(this.auth, email, password);

		await updateProfile(user, {
			displayName: name,
			photoURL: `https://i.pravatar.cc/150?u=${email}`
		});
		await sendEmailVerification(user);
		await signOut(this.auth);
	}

	async loginWithGoogle() {
		const { user } = await signInWithPopup(this.auth, new GoogleAuthProvider());
		await this.startSession(user);
	}

	resetPassword(email: string) {
		return sendPasswordResetEmail(this.auth, email);
	}

	async logout() {
		await signOut(this.auth);
		await this.api.deleteSession();
		await refreshAll();
	}

	private async startSession(user: User) {
		await this.api.createSession({ idToken: await user.getIdToken() });
		await refreshAll();
	}

	/** Turns Firebase error codes like `auth/invalid-credential` into readable text. */
	static messageFor(error: unknown): string {
		const code = (error as { code?: unknown } | null)?.code;

		switch (code) {
			case 'auth/invalid-credential':
			case 'auth/wrong-password':
			case 'auth/user-not-found':
				return 'Email or password is incorrect.';
			case 'auth/email-already-in-use':
				return 'An account with this email already exists.';
			case 'auth/weak-password':
				return 'Password should be at least 6 characters.';
			case 'auth/too-many-requests':
				return 'Too many attempts. Please try again later.';
			case 'auth/popup-closed-by-user':
				return 'Sign in was cancelled.';
		}

		return error instanceof Error ? error.message : 'Something went wrong. Please try again.';
	}
}

export const auth = new AuthClient(api);
