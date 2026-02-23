/**
 * Core machine states. Use these when checking state or in mapState.
 * Distinct from AuthEventType (event types that drive transitions).
 */
export declare const AuthStateStatus: {
    readonly START: "START";
    readonly CHECKING: "CHECKING";
    readonly SIGNED_OUT: "SIGNED_OUT";
    readonly CONTEXT_LOADING: "CONTEXT_LOADING";
    readonly INITIALIZING: "INITIALIZING";
    readonly AUTH_READY: "AUTH_READY";
    readonly ERROR_CHECKING: "ERROR_CHECKING";
    readonly ERROR_CONTEXT: "ERROR_CONTEXT";
    readonly ERROR_INITIALIZING: "ERROR_INITIALIZING";
};
export type AuthStateStatus = (typeof AuthStateStatus)[keyof typeof AuthStateStatus];
/**
 * Internal event types that drive the state machine.
 * Mapped from Supabase auth events by the adapter.
 */
export declare const AuthEventType: {
    readonly START: "START";
    readonly AUTH_RESOLVED: "AUTH_RESOLVED";
    readonly AUTH_CHANGED: "AUTH_CHANGED";
    readonly CONTEXT_RESOLVED: "CONTEXT_RESOLVED";
    readonly INITIALIZED: "INITIALIZED";
    readonly ERROR_CHECKING: "ERROR_CHECKING";
    readonly ERROR_CONTEXT: "ERROR_CONTEXT";
    readonly ERROR_INITIALIZING: "ERROR_INITIALIZING";
};
export type AuthEventType = (typeof AuthEventType)[keyof typeof AuthEventType];
