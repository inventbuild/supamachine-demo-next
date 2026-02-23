import { AuthEventType } from "../core/constants";
import { createLogger } from "../core/logger";
const DEFAULT_GET_SESSION_TIMEOUT_MS = 10000;
export function attachSupabase(core, supabase, options) {
    var _a, _b;
    const timeoutMs = (_a = options === null || options === void 0 ? void 0 : options.getSessionTimeoutMs) !== null && _a !== void 0 ? _a : DEFAULT_GET_SESSION_TIMEOUT_MS;
    const log = createLogger("adapter", (_b = options === null || options === void 0 ? void 0 : options.logLevel) !== null && _b !== void 0 ? _b : 2);
    const getSessionPromise = supabase.auth.getSession();
    const timeoutPromise = new Promise((_, reject) => setTimeout(() => reject(new Error("getSession timeout")), timeoutMs));
    Promise.race([getSessionPromise, timeoutPromise])
        .then(({ data, error }) => {
        var _a;
        if (error) {
            core.dispatch({
                type: AuthEventType.ERROR_CHECKING,
                error: new Error(error.message),
            });
        }
        else {
            core.dispatch({
                type: AuthEventType.AUTH_CHANGED,
                session: (_a = data.session) !== null && _a !== void 0 ? _a : null,
            });
        }
    })
        .catch((error) => {
        core.dispatch({
            type: AuthEventType.ERROR_CHECKING,
            error: error instanceof Error ? error : new Error(String(error)),
        });
    });
    const { data: { subscription }, } = supabase.auth.onAuthStateChange((event, session) => {
        switch (event) {
            case "INITIAL_SESSION":
                break;
            case "SIGNED_IN":
            case "USER_UPDATED":
            case "PASSWORD_RECOVERY":
            case "MFA_CHALLENGE_VERIFIED":
                core.dispatch({
                    type: AuthEventType.AUTH_CHANGED,
                    session: session !== null && session !== void 0 ? session : null,
                });
                break;
            case "SIGNED_OUT":
            case "TOKEN_REFRESHED":
                core.dispatch({
                    type: AuthEventType.AUTH_CHANGED,
                    session: null,
                });
                break;
            default: {
                const _exhaustive = event;
                log.warn(`unhandled auth event: ${event}`);
            }
        }
    });
    return () => {
        subscription.unsubscribe();
    };
}
