/** The signed-in user, as decoded from the session cookie. */
export interface SessionUser {
	uid: string;
	email: string;
	name: string;
	picture: string | null;
}

/** Profile and shipping details stored in Firestore at `users/{email}`. */
export interface UserDetails {
	name: string;
	email: string;
	photoURL: string;
	address: string;
	state: string;
	country: string;
	zip: string;
	birth: string;
	phone: string;
}
