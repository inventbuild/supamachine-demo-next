"use client";

import {
  useSupamachine,
  AuthStateStatus,
  type AppState,
} from "@inventbuild/supamachine";
import type { AppContext, AppCustomState } from "@/lib/supamachine-config";
import { LoginPage } from "./(auth)/login/login-page";
import { NeedsEmailVerification } from "./(auth)/needs-email-verification";
import { OnboardingPage } from "./(auth)/onboarding-page";
import { Dashboard } from "./(protected)/dashboard/dashboard-page";

function StatusBar({ status }: { status: string }) {
  const colors: Record<string, string> = {
    CHECKING_SESSION: "bg-yellow-100 text-yellow-800",
    AUTHENTICATING: "bg-yellow-100 text-yellow-800",
    CONTEXT_LOADING: "bg-yellow-100 text-yellow-800",
    INITIALIZING: "bg-blue-100 text-blue-800",
    SIGNED_OUT: "bg-gray-100 text-gray-700",
    NEEDS_EMAIL_VERIFICATION: "bg-orange-100 text-orange-800",
    NEEDS_ONBOARDING: "bg-purple-100 text-purple-800",
    APP_READY: "bg-green-100 text-green-800",
    ERROR_CHECKING_SESSION: "bg-red-100 text-red-800",
    ERROR_CONTEXT: "bg-red-100 text-red-800",
    ERROR_INITIALIZING: "bg-red-100 text-red-800",
  };

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-50 px-4 py-1.5 text-xs font-mono text-center ${colors[status] ?? "bg-gray-100 text-gray-700"}`}
    >
      supamachine state: <strong>{status}</strong>
    </div>
  );
}

function LoadingSpinner() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600" />
        <p className="text-sm text-gray-500">Loading...</p>
      </div>
    </div>
  );
}

function ErrorDisplay({
  state,
}: {
  state: AppState<AppContext, AppCustomState>;
}) {
  const error = "error" in state ? state.error : null;
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-md rounded-lg border border-red-200 bg-red-50 p-6">
        <h2 className="text-lg font-semibold text-red-900">
          Something went wrong
        </h2>
        <p className="mt-2 text-sm text-red-700">
          {error?.message ?? "An unexpected error occurred."}
        </p>
        <button
          onClick={() => window.location.reload()}
          className="mt-4 rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
        >
          Reload page
        </button>
      </div>
    </div>
  );
}

export function AuthSwitch() {
  const { state } = useSupamachine<AppContext, AppCustomState>();

  return (
    <>
      <StatusBar status={state.status} />
      <div className="pt-7">{renderContent(state)}</div>
    </>
  );
}

function renderContent(state: AppState<AppContext, AppCustomState>) {
  switch (state.status) {
    case AuthStateStatus.START:
    case AuthStateStatus.CHECKING_SESSION:
    case AuthStateStatus.AUTHENTICATING:
    case AuthStateStatus.CONTEXT_LOADING:
    case AuthStateStatus.INITIALIZING:
      return <LoadingSpinner />;

    case AuthStateStatus.SIGNED_OUT:
      return <LoginPage />;

    case "NEEDS_EMAIL_VERIFICATION":
      return <NeedsEmailVerification />;

    case "NEEDS_ONBOARDING":
      return <OnboardingPage />;

    case "APP_READY":
      return <Dashboard />;

    case AuthStateStatus.ERROR_CHECKING_SESSION:
    case AuthStateStatus.ERROR_CONTEXT:
    case AuthStateStatus.ERROR_INITIALIZING:
      return <ErrorDisplay state={state} />;

    default:
      return <LoadingSpinner />;
  }
}
