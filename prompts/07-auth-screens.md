# 07 · Sign-up, verification, and sign-in screens

Status: done

## Goal
Build a connected, UI-only authentication flow based on `src/assets/prompt-imgs/auth.png`. Users can create an account, verify it with an explicitly documented demo code, or sign in; all credential handling stays local and mocked.

## Decisions
- Keep `/auth` as the sign-up destination so the existing onboarding entry point remains valid; add `/verification` and `/sign-in` routes.
- Match the reference's white canvas, Roam wordmark, large dark title, muted supporting copy, soft-gray rounded fields, yellow primary action, outlined social actions, and bottom account-switch link.
- The reference only specifies sign-up visually. Verification and sign-in use the same header, typography, spacing, field, and button language, without copying unsupported screen details.
- Use the existing theme, `ThemedText`, wordmark, Expo Symbols, and React Native form controls; add no dependencies or provider SDK.
- Sign-up validates a non-empty name, valid email, and password of at least eight characters before navigating to verification.
- Because there is no verification service, clearly show the mock code `123456`; accept only that code and display an inline error for other values. Successful verification navigates to sign-in with a confirmation message.
- Sign-in is mocked: any valid email plus non-empty password advances to the existing `/home` route. No credentials are sent, stored, or logged.
- Google and Apple actions, and password reset, explain that the related service is not connected instead of implying success.
- Forms use scrollable layouts, native keyboard types, appropriate return-key behavior, accessible labels, visible validation, and an accessible password visibility toggle.

## Out of scope
- Clerk setup, real email delivery, OAuth, password reset, session persistence, account storage, and protected routes.
- Changes to the onboarding or home experience beyond preserving the existing `/auth` entry path and using `/home` as the mock sign-in destination.
- Additional dependencies, services, schemas, or generated native files.

## Steps
### 1. Build the sign-up screen
- Replace the current `/auth` UI with the reference-matched sign-up form: full name, email, password with visibility toggle, create-account action, Google and Apple options, and sign-in link.
- Keep the form on the existing route so onboarding navigation is unchanged. Show field-level validation and only proceed when inputs are valid.

### 2. Add verification and sign-in routes
- Add `/verification` with clear demo-code instructions, numeric code input, validation, and navigation to sign-in on successful verification.
- Add `/sign-in` with email and password fields, visibility toggle, mock submit, unavailable password-reset feedback, Google/Apple unavailable feedback, and a create-account link back to `/auth`.
- Use native back navigation and preserve the existing root stack's hidden-header behavior.

### 3. Verify
- Run `npx expo lint`, `npx tsc --noEmit`, and `npx expo export --platform web`.
- Exercise sign-up validation, sign-up → verification, invalid and valid demo codes, verification → sign-in, sign-in validation and mocked success → home, and links between sign-in and sign-up.
- Check the web rendering at phone-sized viewport widths for keyboard-safe scrolling, visible actions, and layout overflow. Compare the sign-up screen to the attached reference.

## Verification
- Lint and TypeScript checks pass.
- Web export passes.
- Invalid form values show actionable validation and do not navigate.
- Only demo code `123456` advances verification; other codes show an error.
- Valid mocked sign-in routes to `/home`; social and reset controls do not claim authentication occurred.
- Signup matches the provided visual reference and all routes remain usable on narrow screens.

## AGENTS.md updates
Record that authentication is currently a local mock only: never send, store, or log auth form credentials; do not imply an auth provider or verification service is connected.

## Result
Built the sign-up screen to match the attached reference, added matching verification and sign-in screens, and connected the UI-only mock flow. Form data is validated locally and never sent, stored, or logged.

## Verification
- `npx tsc --noEmit`: passed after implementation and again after the field-layout refinement.
- Targeted ESLint on all changed auth screens, components, and validation utility: passed.
- `npx expo lint`: passed before the final field-layout refinement; that refinement also passed targeted ESLint.
- Browser flow: empty sign-up validation, valid sign-up to verification, invalid code rejection, demo code `123456`, verified sign-in confirmation, mock sign-in to `/home`, social/reset unavailable messages, and the sign-in/create-account link passed.
- Responsive browser checks at 390x844 and 430x932: document width matched viewport width.
- Visual comparison at 390x844: the sign-up hierarchy, wordmark, gray icon-led fields, yellow primary action, outlined social actions, and account link follow the attached screen.
- `npx expo export --platform web`: not completed; Metro startup/bundling stalled for more than seven minutes and was stopped. The Expo web dev server did bundle and render the auth flow.
- iOS simulator screenshot: not run; this environment is Windows.
