<script lang="ts" generics="T extends Record<string, unknown>">
	import { formFieldProxy, type FormPathLeaves, type SuperForm } from 'sveltekit-superforms';
	import { Checkbox } from '#lib/components/ui/checkbox/index.js';
	import * as Field from '#lib/components/ui/field/index.js';

	interface Props {
		form: SuperForm<T>;
		name: FormPathLeaves<T, boolean>;
		label: string;
	}

	let { form, name, label }: Props = $props();

	// svelte-ignore state_referenced_locally
	const { value, errors } = formFieldProxy(form, name);
	const id = $derived(`field-${String(name)}`);
</script>

<Field.Field orientation="horizontal" data-invalid={$errors ? true : undefined}>
	<Checkbox
		{id}
		name={String(name)}
		bind:checked={$value as boolean}
		aria-invalid={$errors ? true : undefined}
	/>
	<Field.Label for={id} class="font-bold">{label}</Field.Label>
</Field.Field>
<Field.Error errors={$errors?.map((message) => ({ message }))} />
