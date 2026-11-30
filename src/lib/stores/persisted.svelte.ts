import { browser } from '$app/env';
import { SvelteMap } from 'svelte/reactivity';

/**
 * A reactive Map that is mirrored to localStorage under `key`.
 * On the server it always starts empty; the browser hydrates it from storage.
 */
export const persistedMap = <K, V>(key: string) => {
	let entries: [K, V][] = [];

	if (browser) {
		try {
			entries = JSON.parse(localStorage.getItem(key) ?? '[]') as [K, V][];
		} catch {
			entries = [];
		}
	}

	const map = new SvelteMap<K, V>(entries);

	if (browser) {
		$effect.root(() => {
			$effect(() => {
				localStorage.setItem(key, JSON.stringify(Array.from(map.entries())));
			});
		});
	}

	return map;
};
