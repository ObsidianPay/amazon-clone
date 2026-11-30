/** Status message attached to a Superforms form (via `message(...)` / `setMessage(...)`). */
export interface FormMessage {
	type: 'success' | 'error';
	text: string;
}
