import type { InjectionToken, ResolvedReflectiveProvider, Type } from "injection-js";

export { Provider } from "injection-js";

export type Token<T> = InjectionToken<T> | Type<T>;
export type ProviderResolved = ResolvedReflectiveProvider;
