import type { MessageType, ResultOf } from './types.js';

interface Handler<T> {
	execute(message: T): Promise<ResultOf<T>>;
}

/** Routes a message instance to the handler registered for its class. */
abstract class MessageBus<TMessage extends object> {
	readonly #handlers = new Map<MessageType<TMessage>, Handler<TMessage>>();

	protected abstract readonly kind: string;

	register<T extends TMessage>(type: MessageType<T>, handler: Handler<T>): this {
		if (this.#handlers.has(type)) {
			throw new Error(`${this.kind} handler already registered for ${type.name}`);
		}

		this.#handlers.set(type, handler);
		return this;
	}

	execute<T extends TMessage>(message: T): Promise<ResultOf<T>> {
		const type = message.constructor as MessageType<TMessage>;
		const handler = this.#handlers.get(type);

		if (!handler) {
			throw new Error(`No ${this.kind} handler registered for ${type.name}`);
		}

		return handler.execute(message);
	}
}

export class CommandBus extends MessageBus<object> {
	protected readonly kind = 'command';
}

export class QueryBus extends MessageBus<object> {
	protected readonly kind = 'query';
}
