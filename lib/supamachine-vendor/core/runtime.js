import { AuthEventType, AuthStateStatus } from "./constants";
import { reducer, setReducerLogLevel } from "./reducer";
import { createLogger } from "./logger";
const DEFAULT_LOAD_CONTEXT_TIMEOUT_MS = 10000;
const DEFAULT_INITIALIZE_APP_TIMEOUT_MS = 30000;
function computeAppState(state, mapState) {
    if (state.status !== AuthStateStatus.AUTH_READY) {
        return state;
    }
    if (mapState && state.context != null) {
        const snapshot = {
            status: state.status,
            session: state.session,
            context: state.context,
        };
        const base = mapState(snapshot);
        return {
            ...base,
            session: state.session,
            context: state.context,
        };
    }
    return state;
}
export class SupamachineCore {
    constructor(options) {
        var _a, _b, _c;
        this.options = options;
        this.state = {
            status: AuthStateStatus.START,
            context: null,
        };
        this.sessionForLoading = null;
        this.listeners = new Set();
        this.loadContextTimeoutMs =
            (_a = options.loadContextTimeoutMs) !== null && _a !== void 0 ? _a : DEFAULT_LOAD_CONTEXT_TIMEOUT_MS;
        this.initializeAppTimeoutMs =
            (_b = options.initializeAppTimeoutMs) !== null && _b !== void 0 ? _b : DEFAULT_INITIALIZE_APP_TIMEOUT_MS;
        const level = (_c = options.logLevel) !== null && _c !== void 0 ? _c : 2;
        this.log = createLogger("core", level);
        setReducerLogLevel(level);
    }
    setLogLevel(level) {
        this.log = createLogger("core", level);
        setReducerLogLevel(level);
    }
    async updateContext(updater) {
        if (this.state.status !== AuthStateStatus.AUTH_READY) {
            return;
        }
        const current = this.state.context;
        if (current == null) {
            return;
        }
        const next = await updater(current);
        if (next !== current) {
            this.state = { ...this.state, context: next };
            this.emit();
        }
    }
    dispatch(event) {
        var _a;
        const prevState = this.state;
        this.state = reducer(this.state, event);
        if (event.type === AuthEventType.AUTH_CHANGED) {
            this.sessionForLoading = (_a = event.session) !== null && _a !== void 0 ? _a : null;
        }
        this.emit();
        if (this.state.status === AuthStateStatus.CONTEXT_LOADING &&
            prevState.status !== AuthStateStatus.CONTEXT_LOADING) {
            const session = this.sessionForLoading;
            if (session && this.options.loadContext) {
                this.log.debug("entered CONTEXT_LOADING, loading context");
                this.loadContextWithTimeout(session);
            }
            else if (session && !this.options.loadContext) {
                this.log.debug("no loadContext, resolving with empty context");
                this.dispatch({
                    type: AuthEventType.CONTEXT_RESOLVED,
                    context: {},
                });
            }
        }
        else if (this.state.status === AuthStateStatus.SIGNED_OUT &&
            prevState.status !== AuthStateStatus.SIGNED_OUT) {
            this.sessionForLoading = null;
            this.log.debug("signed out");
        }
        else if (this.state.status === AuthStateStatus.INITIALIZING &&
            prevState.status === AuthStateStatus.CONTEXT_LOADING) {
            this.log.debug("entered INITIALIZING, running initializeApp");
            this.initializeAppWithTimeout();
        }
    }
    async loadContextWithTimeout(session) {
        const loadContext = this.options.loadContext;
        if (!loadContext)
            return;
        const timeoutPromise = new Promise((_, reject) => setTimeout(() => reject(new Error("loadContext timeout")), this.loadContextTimeoutMs));
        try {
            const context = await Promise.race([
                loadContext(session),
                timeoutPromise,
            ]);
            this.dispatch({
                type: AuthEventType.CONTEXT_RESOLVED,
                context,
            });
        }
        catch (error) {
            this.log.error("loadContext failed", error);
            this.dispatch({
                type: AuthEventType.ERROR_CONTEXT,
                error: error instanceof Error ? error : new Error(String(error)),
            });
        }
    }
    async initializeAppWithTimeout() {
        const { initializeApp } = this.options;
        if (!initializeApp || this.state.status !== AuthStateStatus.INITIALIZING) {
            return;
        }
        const { session, context } = this.state;
        const timeoutPromise = new Promise((_, reject) => setTimeout(() => reject(new Error("initializeApp timeout")), this.initializeAppTimeoutMs));
        try {
            await Promise.race([initializeApp({ session, context }), timeoutPromise]);
            this.dispatch({ type: AuthEventType.INITIALIZED });
        }
        catch (error) {
            this.log.error("initializeApp failed", error);
            this.dispatch({
                type: AuthEventType.ERROR_INITIALIZING,
                error: error instanceof Error ? error : new Error(String(error)),
            });
        }
    }
    subscribe(fn) {
        this.listeners.add(fn);
        return () => this.listeners.delete(fn);
    }
    getSnapshot() {
        return this.state;
    }
    getAppState() {
        return computeAppState(this.state, this.options.mapState);
    }
    emit() {
        const appState = computeAppState(this.state, this.options.mapState);
        for (const l of this.listeners)
            l(this.state, appState);
    }
}
