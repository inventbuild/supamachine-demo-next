import type { Session } from "@supabase/supabase-js";
import type { CoreState } from "./states";
import type { AuthEvent } from "./events";
import { AuthStateStatus } from "./constants";
import type { AppState } from "./types";
import { type LogLevel } from "./logger";
export interface RuntimeOptions<C, D> {
    loadContext?: (session: Session) => Promise<C>;
    mapState?: (snapshot: Extract<CoreState<C>, {
        status: typeof AuthStateStatus.AUTH_READY;
    }>) => D;
    initializeApp?: (snapshot: {
        session: Session;
        context: C;
        updateContext: (updater: (current: C) => C | Promise<C>) => Promise<void>;
    }) => void | Promise<void>;
    loadContextTimeoutMs?: number;
    initializeAppTimeoutMs?: number;
    logLevel?: LogLevel;
}
export declare class SupamachineCore<C, D> {
    private readonly options;
    private state;
    private sessionForLoading;
    private listeners;
    private loadContextTimeoutMs;
    private initializeAppTimeoutMs;
    private log;
    constructor(options: RuntimeOptions<C, D>);
    setLogLevel(level: LogLevel): void;
    updateContext(updater: (current: C) => C | Promise<C>): Promise<void>;
    dispatch(event: AuthEvent<C>): void;
    private loadContextWithTimeout;
    private initializeAppWithTimeout;
    subscribe(fn: (coreState: CoreState<C>, appState: AppState<C, D>) => void): () => boolean;
    getSnapshot(): CoreState<C>;
    getAppState(): AppState<C, D>;
    private emit;
}
