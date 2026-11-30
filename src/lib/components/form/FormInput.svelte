<script lang="ts" generics="T extends Record<string, unknown>">
	import EyeIcon from '@lucide/svelte/icons/eye';
	import EyeOffIcon from '@lucide/svelte/icons/eye-off';
	import type { HTMLInputTypeAttribute } from 'svelte/elements';
	import { formFieldProxy, type FormPathLeaves, type SuperForm } from 'sveltekit-superforms';
	import * as Field from '#lib/components/ui/field/index.js';
	import { Input } from '#lib/components/ui/input/index.js';

	interface Props {
		form: SuperForm<T>;
		name: FormPathLeaves<T>;
		label: string;
		type?: HTMLInputTypeAttribute;
		autocomplete?: HTMLInputElement['autocomplete'];
	}

	let { form, name, label, type = 'text', autocomplete }: Props = $props();

	// svelte-ignore state_referenced_locally
	const { value, errors, constraints } = formFieldProxy(form, name);

	let revealed = $state(false);
	const inputType = $derived(type === 'password' && revealed ? 'text' : type);
	const id = $derived(`field-${String(name)}`);
</script>

<Field.Field data-invalid={$errors ? true : undefined}>
	<Field.Label for={id}>{label}</Field.Label>
	<div class="relative">
		<Input
			{id}
			name={String(name)}
			type={inputType}
			{autocomplete}
			aria-invalid={$errors ? true : undefined}
			bind:value={$value as string}
			{...$constraints}
			class="h-11 w-full bg-white font-bold sm:w-80"
		/>
		{#if type === 'password'}
			<button
				type="button"
				class="absolute top-1/2 right-3 -translate-y-1/2 opacity-50 hover:opacity-100"
				aria-label={revealed ? 'Hide password' : 'Show password'}
				onclick={() => (revealed = !revealed)}
			>
				{#if revealed}<EyeIcon class="size-5" />{:else}<EyeOffIcon class="size-5" />{/if}
			</button>
		{/if}
	</div>
	<Field.Error errors={$errors?.map((message) => ({ message }))} />
</Field.Field>
