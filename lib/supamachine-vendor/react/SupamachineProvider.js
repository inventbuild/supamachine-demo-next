import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useContext, useEffect, useRef, useState, } from "react";
import { SupamachineCore } from "../core/runtime";
import { attachSupabase } from "../supabase/adapter";
import { AuthEventType } from "../core/constants";
import { parseLogLevel, LogLevel } from "../core/logger";
const SupamachineContext = createContext(null);
export function SupamachineProvider({ supabase, loadContext, mapState, initializeApp, children, options: opts = {}, }) {
    var _a;
    const coreRef = useRef(null);
    const unsubAdapterRef = useRef(null);
    const [contextValue, setContextValue] = useState(null);
    const logLevel = typeof opts.logLevel === "string" ? parseLogLevel(opts.logLevel) : (_a = opts.logLevel) !== null && _a !== void 0 ? _a : LogLevel.WARN;
    if (!coreRef.current) {
        coreRef.current = new SupamachineCore({
            loadContext,
            mapState,
            initializeApp,
            loadContextTimeoutMs: opts.loadContextTimeoutMs,
            initializeAppTimeoutMs: opts.initializeAppTimeoutMs,
            logLevel,
        });
        unsubAdapterRef.current = attachSupabase(coreRef.current, supabase, {
            getSessionTimeoutMs: opts.getSessionTimeoutMs,
            logLevel,
        });
        coreRef.current.dispatch({ type: AuthEventType.START });
        setContextValue({
            state: coreRef.current.getAppState(),
            updateContext: (updater) => coreRef.current.updateContext(updater),
        });
    }
    useEffect(() => {
        const core = coreRef.current;
        const unsubscribe = core.subscribe(() => {
            setContextValue({
                state: core.getAppState(),
                updateContext: (updater) => core.updateContext(updater),
            });
        });
        return () => {
            var _a;
            unsubscribe();
            (_a = unsubAdapterRef.current) === null || _a === void 0 ? void 0 : _a.call(unsubAdapterRef);
        };
    }, []);
    if (!contextValue) {
        return null;
    }
    return (_jsx(SupamachineContext.Provider, { value: contextValue, children: children }));
}
export function useSupamachine() {
    const ctx = useContext(SupamachineContext);
    if (!ctx) {
        throw new Error("useSupamachine must be used within SupamachineProvider");
    }
    return ctx;
}
