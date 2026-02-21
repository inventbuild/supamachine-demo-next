"use client";

import { useState } from "react";
import { useSupamachine } from "@inventbuild/supamachine";
import { createClient } from "@/lib/supabase/client";
import type { AppContext, AppCustomState } from "@/lib/supamachine-config";

export function Dashboard() {
  const { state, updateContext } = useSupamachine<AppContext, AppCustomState>();
  const ctx = state.context!;
  const session = "session" in state ? state.session : null;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
          <h1 className="text-lg font-semibold text-gray-900">
            Supamachine Demo
          </h1>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-500">
              {ctx.profile.displayName ?? ctx.profile.email}
            </span>
            <SignOutButton />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-8">
        <div className="grid gap-6 md:grid-cols-2">
          <ProfileCard context={ctx} />
          <SessionCard session={session} context={ctx} />
          <PreferencesCard context={ctx} updateContext={updateContext} />
          <PasswordCard />
        </div>
      </main>
    </div>
  );
}

function SignOutButton() {
  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
  };

  return (
    <button
      onClick={handleSignOut}
      className="rounded-md border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
    >
      Sign out
    </button>
  );
}

function ProfileCard({ context }: { context: AppContext }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-500">
        Profile
      </h2>
      <dl className="space-y-3">
        <div>
          <dt className="text-xs text-gray-500">Display Name</dt>
          <dd className="text-sm font-medium text-gray-900">
            {context.profile.displayName ?? "—"}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-gray-500">Email</dt>
          <dd className="text-sm text-gray-900">{context.profile.email}</dd>
        </div>
        <div>
          <dt className="text-xs text-gray-500">Email Verified</dt>
          <dd className="text-sm">
            {context.emailVerified ? (
              <span className="inline-flex items-center gap-1 text-green-700">
                <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                Verified
              </span>
            ) : (
              <span className="text-orange-600">Unverified</span>
            )}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-gray-500">User ID</dt>
          <dd className="truncate font-mono text-xs text-gray-500">
            {context.profile.id}
          </dd>
        </div>
      </dl>
    </div>
  );
}

function SessionCard({
  session,
  context,
}: {
  session: { expires_at?: number } | null;
  context: AppContext;
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-500">
        Session
      </h2>
      <dl className="space-y-3">
        <div>
          <dt className="text-xs text-gray-500">Last Login</dt>
          <dd className="text-sm text-gray-900">
            {new Date(context.lastLoginAt).toLocaleString()}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-gray-500">Session Expires</dt>
          <dd className="text-sm text-gray-900">
            {session?.expires_at
              ? new Date(session.expires_at * 1000).toLocaleString()
              : "—"}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-gray-500">supamachine status</dt>
          <dd>
            <span className="inline-block rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
              APP_READY
            </span>
          </dd>
        </div>
      </dl>
    </div>
  );
}

function PreferencesCard({
  context,
  updateContext,
}: {
  context: AppContext;
  updateContext: (updater: (c: AppContext) => AppContext | Promise<AppContext>) => Promise<void>;
}) {
  const toggleTheme = () => {
    const themes: Array<"light" | "dark" | "system"> = [
      "light",
      "dark",
      "system",
    ];
    const current = themes.indexOf(context.preferences.theme);
    const next = themes[(current + 1) % themes.length];
    updateContext((ctx) => ({
      ...ctx,
      preferences: { ...ctx.preferences, theme: next },
    }));
  };

  const toggleNotifications = () => {
    updateContext((ctx) => ({
      ...ctx,
      preferences: {
        ...ctx.preferences,
        notificationsEnabled: !ctx.preferences.notificationsEnabled,
      },
    }));
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-500">
        Preferences
      </h2>
      <p className="mb-3 text-xs text-gray-400">
        Live context updates via <code className="text-gray-500">updateContext</code>
      </p>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-700">Theme</span>
          <button
            onClick={toggleTheme}
            className="rounded-md border border-gray-300 px-3 py-1 text-xs font-medium text-gray-700 hover:bg-gray-50"
          >
            {context.preferences.theme}
          </button>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-700">Notifications</span>
          <button
            onClick={toggleNotifications}
            className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
              context.preferences.notificationsEnabled
                ? "bg-blue-600"
                : "bg-gray-300"
            }`}
          >
            <span
              className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                context.preferences.notificationsEnabled
                  ? "translate-x-4.5"
                  : "translate-x-0.5"
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
}

function PasswordCard() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    const supabase = createClient();

    // Verify current password by re-authenticating
    const { data: { user } } = await supabase.auth.getUser();
    if (!user?.email) {
      setMessage({ type: "error", text: "Could not verify current user" });
      setLoading(false);
      return;
    }

    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: user.email,
      password: currentPassword,
    });

    if (signInError) {
      setMessage({ type: "error", text: "Current password is incorrect" });
      setLoading(false);
      return;
    }

    const { error } = await supabase.auth.updateUser({
      password: newPassword,
    });

    if (error) {
      setMessage({ type: "error", text: error.message });
    } else {
      setMessage({ type: "success", text: "Password updated!" });
      setCurrentPassword("");
      setNewPassword("");
    }
    setLoading(false);
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-500">
        Change Password
      </h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="block text-xs text-gray-500">Current Password</label>
          <input
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            required
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-1.5 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-xs text-gray-500">New Password</label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
            minLength={6}
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-1.5 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>
        {message && (
          <p
            className={`text-sm ${message.type === "success" ? "text-green-600" : "text-red-600"}`}
          >
            {message.text}
          </p>
        )}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-md bg-gray-800 px-4 py-1.5 text-sm font-medium text-white hover:bg-gray-900 disabled:opacity-50"
        >
          {loading ? "Updating..." : "Update Password"}
        </button>
      </form>
    </div>
  );
}
