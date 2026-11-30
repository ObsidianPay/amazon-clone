<script lang="ts" generics="T extends Record<string, unknown>">
	import { formFieldProxy, type FormPathLeaves, type SuperForm } from 'sveltekit-superforms';
	import * as Field from '#lib/components/ui/field/index.js';
	import * as NativeSelect from '#lib/components/ui/native-select/index.js';

	interface Props {
		form: SuperForm<T>;
		name: FormPathLeaves<T>;
		label: string;
		options: { value: string; label: string }[];
	}

	let { form, name, label, options }: Props = $props();

	// svelte-ignore state_referenced_locally
	const { value, errors } = formFieldProxy(form, name);
	const id = $derived(`field-${String(name)}`);
</script>

<Field.Field data-invalid={$errors ? true : undefined}>
	<Field.Label for={id}>{label}</Field.Label>
	<NativeSelect.Root
		{id}
		name={String(name)}
		bind:value={$value as string}
		aria-invalid={$errors ? true : undefined}
		class="h-11 w-full bg-white font-bold sm:w-80"
	>
		<NativeSelect.Option value="">Select…</NativeSelect.Option>
		{#each options as option (option.value + option.label)}
			<NativeSelect.Option value={option.value}>{option.label}</NativeSelect.Option>
		{/each}
	</NativeSelect.Root>
	<Field.Error errors={$errors?.map((message) => ({ message }))} />
</Field.Field>
