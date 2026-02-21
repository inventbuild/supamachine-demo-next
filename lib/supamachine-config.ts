import type { Session } from "@supabase/supabase-js";
import type { MapStateSnapshot } from "@inventbuild/supamachine";
import { createClient } from "@/lib/supabase/client";

export type AppContext = {
  profile: {
    id: string;
    email: string;
    displayName: string | null;
    avatarUrl: string | null;
  };
  emailVerified: boolean;
  preferences: {
    theme: "light" | "dark" | "system";
    notificationsEnabled: boolean;
  };
  lastLoginAt: string;
};

export type AppCustomState =
  | { status: "NEEDS_EMAIL_VERIFICATION" }
  | { status: "NEEDS_ONBOARDING" }
  | { status: "APP_READY" };

export async function loadContext(session: Session): Promise<AppContext> {
  const user = session.user;

  const emailVerified = user.email_confirmed_at != null;

  const supabase = createClient();
  const { data: profile } = await supabase
    .from("profiles")
    .select("id, email, display_name, avatar_url")
    .eq("id", user.id)
    .single();

  return {
    profile: {
      id: user.id,
      email: user.email ?? "",
      displayName: profile?.display_name ?? null,
      avatarUrl: profile?.avatar_url ?? null,
    },
    emailVerified,
    preferences: {
      theme: "system",
      notificationsEnabled: true,
    },
    lastLoginAt: new Date().toISOString(),
  };
}

export function mapState(
  snapshot: MapStateSnapshot<AppContext>
): AppCustomState {
  const { context } = snapshot;

  if (!context.emailVerified) {
    return { status: "NEEDS_EMAIL_VERIFICATION" };
  }

  if (!context.profile.displayName) {
    return { status: "NEEDS_ONBOARDING" };
  }

  return { status: "APP_READY" };
}

export function initializeApp({
  session,
  context,
}: {
  session: Session;
  context: AppContext;
}) {
  console.log(
    `[initializeApp] User ${context.profile.email} signed in at ${context.lastLoginAt}`
  );
  console.log(
    `[initializeApp] Preferences:`,
    context.preferences
  );
  console.log(
    `[initializeApp] Session expires at:`,
    session.expires_at
      ? new Date(session.expires_at * 1000).toLocaleString()
      : "unknown"
  );
}
