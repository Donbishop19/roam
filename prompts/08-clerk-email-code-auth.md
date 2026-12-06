# 08 · Clerk email-code authentication

Status: done

## Goal
Replace Roam's mocked authentication with Clerk while keeping the custom screens. Guests can sign up and sign in using email verification codes, keep sessions across app restarts, access protected routes only when authenticated, and sign out.

## Decisions
- Preserve Clerk as the sole authentication source and the existing `@clerk/expo` 4.17.7 integration; do not run `init`, replace keys, or change applications.
- Use passwordless email codes for both sign-up and sign-in; remove the sign-up password requirement.
- Keep Roam's current `/auth`, `/verification`, `/sign-in`, and `/home` routes and visual primitives.
- Persist native sessions with Clerk's `tokenCache`; keep the root key check and current custom routes.
- Keep the auth and protected layout guards, and retain a real Clerk sign-out action with visible failure feedback.
- Email sign-up verification codes, email-code sign-in, and Clerk Native API must be enabled in the linked Clerk instance. Use the Clerk MCP to inspect/update settings only if available and preview configuration changes before applying them; otherwise report the dashboard prerequisite.
- No auth secrets, codes, or credentials may be logged or sent anywhere except Clerk.

## Out of scope
- Social sign-in, password authentication/reset, account profile management, organization support, backend auth routes, and unrelated changes to the home screen.
- Replacing the existing Clerk application or changing environment-file values.

## Steps
### 1. Complete passwordless email auth
- Update `src/app/(auth)/auth.tsx` to start a Clerk email-address sign-up, send its verification code, handle an existing matching pending attempt without duplicating it, and surface Clerk errors.
- Keep `src/app/(auth)/verification.tsx` as the sign-up verification screen; finalize a completed Clerk sign-up before navigating to `/home`, with resend and change-email behavior intact.
- Keep `src/app/(auth)/sign-in.tsx` as the email-code sign-in flow; finalize only completed attempts and preserve resend/change-email and error feedback.
- Remove sign-up password validation/UI and any now-unused password-specific auth helpers, while retaining shared UI used elsewhere.

### 2. Verify sessions, route guards, and sign-out
- Confirm `src/app/_layout.tsx` uses the real publishable key, Clerk provider, and Clerk token cache.
- Confirm auth routes redirect signed-in users and protected routes redirect signed-out users only after Clerk finishes loading.
- Keep the home screen's Clerk user data and sign-out action; preserve explicit sign-out error feedback and return to the public entry route after successful sign-out.

### 3. Verify
- Run `npx expo lint` and `npx tsc --noEmit`.
- Exercise sign-up validation, sending/resending/verifying a sign-up code, email-code sign-in, invalid-code errors, sign-out, and both protected/public route redirects.
- Confirm the session survives a native app restart after a real Clerk sign-in; do not use or create a test account without the user's approval.
- Confirm linked-instance factor settings and Native API availability through Clerk MCP when available, otherwise identify the required dashboard checks.

## Verification
- Lint and TypeScript checks pass.
- Both sign-up and sign-in complete only after Clerk verifies the email code and finalizes the session.
- Invalid codes, Clerk API failures, and sign-out failures are presented as errors and do not look like success.
- A signed-in session persists via Clerk's token cache; unauthenticated users cannot render protected routes.
- No mock credential handling or legacy Clerk API is used.

## AGENTS.md updates
In the Auth decision, replace password-required sign-up with passwordless email-code sign-up and sign-in. Keep Clerk as the source of truth and retain the token-cache, secret-handling, and finalized-session requirements.

## Result
Replaced password-based sign-up with Clerk email-code sign-up, retained email-code sign-in, finalized sessions before navigating, and preserved the token cache, guarded route groups, and Clerk sign-out. Installed the Clerk coding-agent plugin and MCP configuration; the MCP transport could not be reached in this session, so no Clerk application settings were inspected or changed.

## Verification
- `.\node_modules\.bin\expo.cmd lint`: passed.
- `.\node_modules\.bin\tsc.cmd --noEmit`: passed.
- `git diff --check`: passed.
- Confirmed no mock auth, fixed verification codes, or legacy Clerk flow calls remain in the auth routes and shared auth UI.
- End-to-end auth, app-restart persistence, and Clerk instance factor settings were not exercised; the Clerk MCP transport was unavailable and the dashboard settings are unconfirmed.
- `.\node_modules\.bin\expo.cmd export --platform web`: not completed; Metro remained at "Starting Metro Bundler" for several minutes without further output.
