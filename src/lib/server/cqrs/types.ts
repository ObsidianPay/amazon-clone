/**
 * Commands change state; queries read it. Each carries a phantom `__result`
 * type so the bus can infer what a handler resolves to.
 */
export interface Command<TResult = void> {
	readonly __result?: TResult;
}

export interface Query<TResult> {
	readonly __result?: TResult;
}

export type ResultOf<T> = T extends { readonly __result?: infer R } ? R : never;

export interface CommandHandler<TCommand extends Command<unknown>> {
	execute(command: TCommand): Promise<ResultOf<TCommand>>;
}

export interface QueryHandler<TQuery extends Query<unknown>> {
	execute(query: TQuery): Promise<ResultOf<TQuery>>;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type MessageType<T> = abstract new (...args: any[]) => T;
