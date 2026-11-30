import type { UserDetails } from '#lib/types/domain/user.js';

export class UserProfile {
	/** An account only counts as complete once shipping details are filled in. */
	static isComplete(details: UserDetails | null): details is UserDetails {
		return !!details?.address && !!details.email;
	}
}
