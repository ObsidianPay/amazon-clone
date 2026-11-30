<script lang="ts">
	import { asset } from '$app/paths';
	import { toast } from 'svelte-sonner';
	import { auth, AuthClient } from '#lib/client/AuthClient.js';
	import { Redirect } from '#lib/client/Redirect.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import { ui } from '#lib/stores/ui.svelte.js';

	let pending = $state(false);

	const signIn = async () => {
		pending = true;
		try {
			await ui.track(auth.loginWithGoogle());
			await Redirect.toNext();
		} catch (error) {
			toast.error(AuthClient.messageFor(error));
		} finally {
			pending = false;
		}
	};
</script>

<Button
	variant="outline"
	size="lg"
	class="mt-4 w-full font-medium text-navy/60 uppercase"
	disabled={pending}
	onclick={signIn}
>
	<img src={asset('logos/google.svg')} alt="" class="size-5" />
	Sign in with Google
</Button>
