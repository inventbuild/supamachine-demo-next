"use client";

import { SupamachineProvider } from "@inventbuild/supamachine";
import { createClient } from "@/lib/supabase/client";
import {
  loadContext,
  mapState,
  initializeApp,
  type AppContext,
  type AppCustomState,
} from "@/lib/supamachine-config";
import { useMemo } from "react";

export function Providers({ children }: { children: React.ReactNode }) {
  const supabase = useMemo(() => createClient(), []);

  return (
    <SupamachineProvider<AppContext, AppCustomState>
      supabase={supabase}
      loadContext={loadContext}
      mapState={mapState}
      initializeApp={initializeApp}
      options={{ logLevel: "debug" }}
    >
      {children}
    </SupamachineProvider>
  );
}
