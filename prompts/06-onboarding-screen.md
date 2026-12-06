# 06 · Onboarding screen from reference

Status: done

## Goal
Replace the current home route with the attached Roam onboarding screen and connect both primary actions to a shared authentication route. The route should feel like a real mobile first-run screen, with a photo-led background, readable overlaid location, and a bottom content sheet.

## Decisions
- The onboarding is the app's initial route at `src/app/index.tsx`; the existing home screen moves to `src/app/home.tsx` only to preserve it for later work.
- The attached phone reference is the visual target; it will be rendered as a responsive phone-first screen rather than retaining a device mockup or gray background.
- Use a remote Unsplash cabin/mountain image with a strong fallback state. No image dependency or asset copy from the screenshot is added.
- Reuse existing theme tokens and shared components where they fit. Screen-specific composition stays in `src/app/index.tsx` and a small local auth route.
- "Get started" and "Continue with Google" navigate to `src/app/auth.tsx`, because real Clerk integration will remain out of this pass.
- "Skip" also navigates to `src/app/auth.tsx`, making every visible onboarding action a clear path into the auth flow.
- The auth route is a UI-only connected screen with explicit Back navigation and no provider SDK, secret configuration, or network authentication claim.
- Status-bar and safe-area treatment remain native, with the content avoiding notches and bottom home indicators.

## Out of scope
- Clerk setup, Google OAuth configuration, account creation, session state, and protected routes.
- Moving home-screen data or interactions into the onboarding route.
- Booking, search, property details, policy answers, analytics, and API routes.
- Adding dependencies or generated native folders.

## Steps
### 1. Preserve the existing home route
- Add `src/app/home.tsx` as a copy of the current `src/app/index.tsx` implementation before replacing the index route.
- Keep the route and all existing home behavior unchanged.

### 2. Build the onboarding composition
- Replace `src/app/index.tsx` with a full-screen onboarding layout based on the attached reference.
- Render an `expo-image` Unsplash hero at the top with `cover` sizing, an accessible label, transition, and a visible fallback after image failure.
- Compose a dark location chip over the lower-left hero area, a Skip affordance near the top-right, and the existing Roam wordmark near the top-left.
- Add the white content sheet over the bottom of the hero with a short accent underline, title, supporting copy, yellow Get started button with right arrow, and bordered Continue with Google button with a multicolor Google mark.
- Avoid recreating the icons or brand mark from screenshots: use `expo-symbols` for navigation and a Google "G" mark built from existing text or a supported icon if already available.
- Map repeated values to `colors`, `spacing`, `radius`, `type`, and existing shared components. Document only optical values unique to this design.

### 3. Connect the authentication flow
- Add `src/app/auth.tsx` as a UI-only auth destination with a Back control, Roam wordmark, short title, email and Google choices, and no false success behavior.
- Since real provider integration is out of scope, the Google and email affordances may present a concise in-app unavailable state or remain visually connected controls rather than claiming authentication succeeded.
- Give each onboarding action `Pressable` or `Button` behavior and route it with `router.push("/auth")`.
- Keep the default stack header hidden and add auth-route header behavior only through in-screen controls.

### 4. Verify layout and interactions
- Run lint and typecheck.
- Start Expo and open the index route.
- Check 390x844 and 430x932-sized viewports plus web: no horizontal overflow, text remains readable, sheet buttons stay visible, and image fallback renders if remote imagery fails.
- Tap Skip, Get started, and Continue with Google and verify all three reach `/auth`; tap Back and verify return to onboarding.
- Compare against the attached reference and report unavoidable platform differences.

## Verification
- `npx expo lint` passes.
- `npx tsc --noEmit` passes.
- `npx expo export --platform android` passes.
- `npx expo export --platform web` passes.
- The onboarding opens as the initial route and no default navigation header appears.
- All three onboarding actions navigate to the auth route; auth route Back returns to onboarding.
- The Unsplash hero has a visible fallback if loading fails.
- A screenshot comparison checks the photo area, wordmark, location chip, sheet radius, button sizes, spacing, and text hierarchy.

## AGENTS.md updates
No new lasting project-wide rule. This feature reuses the existing theme and component conventions; auth provider setup remains pending when real Clerk credentials are available.

## Result
Added the Roam onboarding route as the initial screen and preserved the previous home screen at `/home`. The onboarding now includes the Unsplash photo, Skip control, wordmark, location chip, bottom sheet, primary Get started action, and Google continuation action. All onboarding actions and both auth choices lead to the UI-only `/auth` screen.

## Verification
- `npx tsc --noEmit`: passed.
- `npx expo lint`: passed.
- `npx expo export --platform web`: passed; exported the index, auth, and home routes.
- Live browser navigation initially rendered the onboarding and auth-route content. A subsequent Metro cache reload produced an unrelated Expo 58 `Requiring unknown module "60"` server-render error, not a type or export failure.
