import { ReflectiveInjector } from "injection-js";
import type { Provider, ProviderResolved, Token } from "./facade";

export interface IInjector {
	/**
	 * @description
	 * The parent injector instance.
	 */
	get parent(): IInjector | null;

	/**
	 * @description
	 * The provider instances registered in the injector.
	 */
	get providers(): ProviderResolved[];

	/**
	 * @description
	 * Retrieve an injector instance based on the provided token. Equivalent to a singleton.
	 * If not found:
	 * - Throws an error if notFoundValue is not provided.
	 * - Returns the notFoundValue otherwise.
	 */
	get<T>(token: Token<T>, notFoundValue?: T): T;

	/**
	 * @description
	 * Retrieve an instance from the injector based on the provided token.
	 */
	resolve<T>(provider: Provider): T;

	/**
	 * @description
	 * Register a provider or a list of providers.
	 */
	register(providers: Provider | Provider[]): void;

	/**
	 * @description
	 * Create a child injector instance.
	 */
	createChild(providers: Provider[]): IInjector;
}

export class Injector implements IInjector {
	public readonly parent: Injector | null;

	private _injector: ReflectiveInjector;
	public get injector(): ReflectiveInjector {
		return this._injector;
	}

	private _providers: ProviderResolved[];
	public get providers(): ProviderResolved[] {
		return this._providers;
	}

	constructor(providers?: Provider[], parent?: Injector) {
		this.parent = parent ?? null;

		this._providers = providers ? ReflectiveInjector.resolve(providers) : [];
		this._injector = ReflectiveInjector.fromResolvedProviders(this.providers, parent?.injector);
	}

	public get<T>(token: Token<T>, notFoundValue?: T): T {
		return this.injector.get(token, notFoundValue);
	}

	public resolve<T>(provider: Provider): T {
		return this.injector.resolveAndInstantiate(provider);
	}

	public register(providers: Provider | Provider[]): void {
		this._providers = this._providers.concat(
			ReflectiveInjector.resolve(Array.isArray(providers) ? providers : [providers]),
		);

		this._injector = ReflectiveInjector.fromResolvedProviders(this.providers, this.parent?.injector);
	}

	public createChild(providers: Provider[]): Injector {
		return new Injector(providers, this);
	}
}
