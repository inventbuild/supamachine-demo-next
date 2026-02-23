import type { CoreState } from "./states";
import type { AuthEvent } from "./events";
import { type LogLevel } from "./logger";
export declare function setReducerLogLevel(level: LogLevel): void;
export declare function reducer<C>(state: CoreState<C>, event: AuthEvent<C>): CoreState<C>;
