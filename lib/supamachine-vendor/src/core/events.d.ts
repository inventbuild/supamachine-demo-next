import type { Session } from "@supabase/supabase-js";
import { AuthEventType } from "./constants";
export type AuthEvent<C> = {
    type: typeof AuthEventType.START;
} | {
    type: typeof AuthEventType.AUTH_RESOLVED;
    session: Session | null;
} | {
    type: typeof AuthEventType.AUTH_CHANGED;
    session: Session | null;
} | {
    type: "CONTEXT_RESOLVED";
    context: C;
} | {
    type: "INITIALIZED";
} | {
    type: "ERROR_CHECKING";
    error: Error;
} | {
    type: "ERROR_CONTEXT";
    error: Error;
} | {
    type: "ERROR_INITIALIZING";
    error: Error;
};
