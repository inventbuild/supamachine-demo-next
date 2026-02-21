"use client";

import { useState } from "react";
import { useSupamachine } from "@inventbuild/supamachine";
import { createClient } from "@/lib/supabase/client";
import type { AppContext, AppCustomState } from "@/lib/supamachine-config";

export function NeedsEmailVerification() {
  const { state } = useSupamachine<AppContext, AppCustomState>();
  const email = state.context?.profile?.email;
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleResend = async () => {
    if (!email) return;
    setLoading(true);
    setError(null);

    const supabase = createClient();
    const { error } = await supabase.auth.resend({
      type: "signup",
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      setError(error.message);
    } else {
      setSent(true);
    }
    setLoading(false);
  };

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="mb-4 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-orange-100">
            <svg
              className="h-6 w-6 text-orange-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
          </div>
          <h2 className="text-lg font-semibold text-gray-900">
            Verify your email
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            We sent a verification link to{" "}
            <strong className="text-gray-700">{email}</strong>
          </p>
        </div>

        {sent && (
          <div className="mb-4 rounded-md bg-green-50 p-3 text-center text-sm text-green-700">
            Verification email resent!
          </div>
        )}

        {error && (
          <div className="mb-4 rounded-md bg-red-50 p-3 text-center text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="space-y-3">
          <button
            onClick={handleResend}
            disabled={loading || sent}
            className="w-full rounded-md bg-orange-600 px-4 py-2 text-sm font-medium text-white hover:bg-orange-700 disabled:opacity-50"
          >
            {loading ? "Sending..." : sent ? "Email sent" : "Resend verification email"}
          </button>

          <button
            onClick={handleSignOut}
            className="w-full rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Sign out
          </button>
        </div>

        <p className="mt-4 text-center text-xs text-gray-400">
          Local dev? Check{" "}
          <a
            href="http://localhost:54324"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-gray-600"
          >
            Inbucket
          </a>{" "}
          for the email
        </p>
      </div>
    </div>
  );
}
