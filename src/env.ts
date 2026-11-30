import { building } from '$app/env';
import { defineEnvVars } from '@sveltejs/kit/env';

/** Required when the app runs, but allowed to be missing while building. */
const required = (value: string | undefined) => {
	if (value) return value;
	if (building) return '';
	throw new Error('missing required environment variable (see .env.example)');
};

const optional = (value: string | undefined) => value ?? '';

export const variables = defineEnvVars({
	PUBLIC_FIREBASE_API_KEY: { public: true, schema: required },
	PUBLIC_FIREBASE_AUTH_DOMAIN: { public: true, schema: required },
	PUBLIC_FIREBASE_PROJECT_ID: { public: true, schema: required },
	PUBLIC_FIREBASE_STORAGE_BUCKET: { public: true, schema: optional },
	PUBLIC_FIREBASE_MESSAGING_SENDER_ID: { public: true, schema: optional },
	PUBLIC_FIREBASE_APP_ID: { public: true, schema: required },
	PUBLIC_FIREBASE_MEASUREMENT_ID: { public: true, schema: optional },
	PUBLIC_STRIPE_PUBLIC_KEY: { public: true, schema: required },

	FIREBASE_CLIENT_EMAIL: {
		description: 'Service account email used by firebase-admin',
		schema: required
	},
	FIREBASE_PRIVATE_KEY: {
		description: 'Service account private key used by firebase-admin (\\n escapes allowed)',
		schema: required
	},
	FAKESTORE_API_URL: {
		description: 'Base URL of the product catalogue API',
		schema: (value) => value || 'https://fakestoreapi.com'
	},
	STRIPE_SECRET_KEY: { schema: required },
	STRIPE_TAX_RATE_ID: {
		description: 'Optional Stripe tax rate applied to hosted Checkout line items',
		schema: optional
	},
	STRIPE_SHIPPING_RATE_ID: {
		description: 'Optional Stripe shipping rate offered in hosted Checkout',
		schema: optional
	}
});
