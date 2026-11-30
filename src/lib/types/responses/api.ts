/** Body returned by every JSON API endpoint on failure. */
export interface ApiErrorResponse {
	message: string;
	fieldErrors?: Record<string, string[] | undefined>;
}
