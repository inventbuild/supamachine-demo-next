import type { SupamachineCore } from "../core/runtime";
import type { SupabaseClient } from "@supabase/supabase-js";
import { type LogLevel } from "../core/logger";
export declare function attachSupabase<C, D>(core: SupamachineCore<C, D>, supabase: SupabaseClient, options?: {
    getSessionTimeoutMs?: number;
    logLevel?: LogLevel;
}): () => void;
