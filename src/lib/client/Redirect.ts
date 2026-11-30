import { goto } from '$app/navigation';
import { page } from '$app/state';
import { Navigation } from '#lib/domain/Navigation.js';

export class Redirect {
	/** Continues to the `?next=` target of the current page (or home). */
	static toNext() {
		const target = Navigation.safeNext(page.url.searchParams.get('next'));
		// eslint-disable-next-line svelte/no-navigation-without-resolve -- dynamic, validated same-site path
		return goto(target);
	}
}
