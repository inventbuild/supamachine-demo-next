# Supamachine Demo (Next.js)

Full-featured auth demo powered by [supamachine](../supamachine) — a deterministic auth state machine for Supabase.

Demonstrates **custom states**, **custom context**, **initializeApp**, **email verification**, and **password reset** — all wired to a real (local) Supabase instance.

## Prerequisites

- Node.js 18+
- pnpm (or whatever package manager you prefer)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (for local Supabase)
- [Supabase CLI](https://supabase.com/docs/guides/local-development/cli/getting-started)

### Install the Supabase CLI

```sh
brew install supabase/tap/supabase   # macOS
# or: npm install -g supabase
```

## Setup

```sh
# 1. Install dependencies
pnpm install

# Initialize supabase setup
supabase init

# 2. Start local Supabase (Docker must be running)
supabase start

# update .env.local with SB keys

# 3. Apply the database seed (creates profiles table + trigger)
supabase db reset

# 4. Start the dev server
pnpm dev
```

### Environment

Create `.env.local` with:

```
NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<publishable or anon key>
```

Open [http://localhost:3000](http://localhost:3000).

## Local Supabase services

| Service      | URL                        |
| ------------ | -------------------------- |
| API          | http://localhost:54321     |
| Studio       | http://localhost:54323     |
| **Inbucket** | **http://localhost:54324** |

**Inbucket** captures all emails locally — use it to click verification and password-reset links.

## Stop Supabase

```sh
supabase stop
```

## Auth flows

### Sign up + email verification

1. Go to the **Sign Up** tab and create an account.
2. Supamachine transitions: `CHECKING → CONTEXT_LOADING → NEEDS_EMAIL_VERIFICATION`
3. Open [Inbucket](http://localhost:54324), find the confirmation email, click the link.
4. After verification: `NEEDS_EMAIL_VERIFICATION → NEEDS_ONBOARDING → APP_READY`

### Forgot password

1. When signed out, on the login screen go to the **Reset** tab and enter your email.
2. Open [Inbucket](http://localhost:54324), find the reset email, click the link.
3. You'll be redirected to `/update-password` to set a new password.

_(The dashboard has a separate **Change Password** section for logged-in users — that updates the password in-place, no email.)_

## What's demonstrated

| Feature            | Where                                                                                     |
| ------------------ | ----------------------------------------------------------------------------------------- |
| Custom context     | `lib/supamachine-config.ts` — `AppContext` with profile, prefs, verification status       |
| Custom states      | `lib/supamachine-config.ts` — `NEEDS_EMAIL_VERIFICATION`, `NEEDS_ONBOARDING`, `APP_READY` |
| `loadContext`      | Fetches profile from `profiles` table, reads `email_confirmed_at` from session            |
| `mapState`         | Routes to custom states based on verification + onboarding status                         |
| `initializeApp`    | Logs session info and preferences (simulates analytics / listener setup)                  |
| `updateContext`    | Dashboard preferences (theme, notifications) + onboarding completion                      |
| Email verification | Real flow via Supabase Auth + Inbucket                                                    |
| Password reset     | Real flow: request → email → `/auth/callback` → `/update-password`                        |
| Proxy (middleware) | `proxy.ts` refreshes auth tokens on every request                                         |
