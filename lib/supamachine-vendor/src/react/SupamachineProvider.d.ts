import type { SupabaseClient } from "@supabase/supabase-js";
import type { SupamachineProviderProps } from "../core/types";
export type SupamachineOptions = {
    getSessionTimeoutMs?: number;
    loadContextTimeoutMs?: number;
    initializeAppTimeoutMs?: number;
    /** 'none' | 'error' | 'warn' | 'info' | 'debug'. Default: 'warn'. Uses [Supamachine][subsystem] format. */
    logLevel?: "none" | "error" | "warn" | "info" | "debug";
};
export interface SupamachineProviderPropsWithSupabase<C, D extends {
    status: string;
} | void = void> extends SupamachineProviderProps<C, D> {
    supabase: SupabaseClient;
}
export interface SupamachineContextValue<C, D extends {
    status: string;
} | void = void> {
    state: import("../core/types").AppState<C, D>;
    updateContext: (updater: (current: C) => C | Promise<C>) => Promise<void>;
}
export declare function SupamachineProvider<C, D extends {
    status: string;
} | void = void>({ supabase, loadContext, mapState, initializeApp, children, options: opts, }: SupamachineProviderPropsWithSupabase<C, D> & {
    options?: SupamachineOptions;
}): import("react/jsx-runtime").JSX.Element | null;
export declare function useSupamachine<C, D extends {
    status: string;
} | void = void>(): SupamachineContextValue<C, D>;
