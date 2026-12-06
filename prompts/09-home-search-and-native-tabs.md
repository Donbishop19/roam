# 09 · Home search and native tabs

Status: done

## Goal
Extend the existing Roam home screen so guests can describe a stay, open a real search-results screen, and browse a realistic local sample dataset. Replace the decorative bottom bar with Expo Router native tabs while keeping the current Clerk-protected experience.

## Decisions
- The current `src/app/(protected)/home.tsx` and `src/assets/prompt-imgs/home.png` are the starting point and visual reference; `src/assets/prompt-imgs/search.png` guides the results layout.
- Keep all routes behind the existing Clerk guard. Use SDK 58's `NativeTabs` from `expo-router/native-tabs`, with Home, Search, Trips, and Profile routes.
- Keep the requested sample property records local in source; do not connect Sanity, add an API, create documents, or add dependencies.
- No property photos are present as local assets. Use the existing Unsplash placeholder-image pattern for sample stays and retain a visible fallback for image failures.
- Make the home lavender prompt an editable search field. Submitting by keyboard or arrow opens the Search tab with the query; category chips launch equivalent searches. Search filters only the local sample records and shows a useful empty state when nothing matches.
- Build the results list from local records with title, location, rating, review count, amenities, and nightly price. Keep any supported search matching deterministic and explainable; do not generate listing copy.
- Preserve the screenshot's Roam typography, palette, home hierarchy, and listing cards. The platform-native tab bar intentionally replaces the mockup's custom floating glass pill.
- Provide minimal Trips and Profile destinations so all four designed native tabs resolve. Trips is a lightweight empty state; Profile shows the current Clerk identity and existing sign-out behavior. Booking and profile editing remain out of scope.
- Animation purpose: feedback. Use the Reanimated press-feedback recipe for button-like controls only (120 ms ease-out, 0.97 scale); respect reduced motion. Do not animate tab changes or scrolling.
- Do not change project dependencies or app-wide configuration; `expo-router`, Reanimated, and Worklets are already installed for SDK 58.

## Out of scope
- Sanity integration, live inventory, bookings, favorites persistence, policy answers, advanced semantic ranking, remote search, new dependencies, and native generated-file changes.
- Changing the existing public onboarding/auth routes or Clerk configuration.

## Steps
### 1. Add local property data and search
Add a typed local stay dataset and a small deterministic search helper outside `src/app/`. Include several realistic California properties covering cabins, beach stays, city stays, villas, prices, pet-friendliness, quiet, and amenities. Parse common price-limit phrasing in code and match remaining meaningful words against local property fields. Ensure the reference prompt can return a matching cabin under $300 with a hot tub and pet-friendly amenity.

### 2. Connect Home and create results
Update `src/app/(protected)/home.tsx` to preserve the reference layout while making the lavender prompt a real accessible `TextInput`, submitting on the arrow or keyboard, and routing category selections to Search. Add a Search route that receives the query, permits editing/resubmission, renders local matching results in the companion search reference's list style, and handles no matches without hiding the query or the way back. Reuse shared theme tokens and the existing photo-failure fallback pattern.

### 3. Use native tab navigation
Update `src/app/(protected)/_layout.tsx` to retain its Clerk loading/redirect checks and render SDK 58 `NativeTabs` after authentication. Add Home, Search, Trips, and Profile tab triggers with SF Symbols and Android Material Symbols. Add the minimal Trips empty-state and Profile/Clerk sign-out routes needed to make every trigger valid. Remove the custom home-screen bottom bar so it cannot compete with the native bar.

### 4. Add restrained feedback and verify
Use the existing Reanimated press-feedback recipe for interactive search/category controls, with reduced-motion behavior and no tab-switch animation. Run lint, type-check, and the smallest available platform export; inspect the route/UI behavior at mobile and web sizes where available. Confirm that the reference query returns matching local stays, a nonmatching query yields an explicit empty state, and all four tabs resolve within the protected route group.

## Verification
- ✅ `npx expo lint` — passed.
- ✅ `npx tsc --noEmit` — passed after Expo Router generated route types for the new protected routes.
- ✅ `npx expo export --platform android` — passed; Android bundle exported with native tabs and all protected routes.
- ✅ `npx expo export --platform web` — passed; web bundles were emitted for Home, Search, Trips, and Profile.
- ✅ Local search smoke check — the example query returned only `modern-cabin-hot-tub`; “Cabins in California” returned two stays; “under $300” returned four; an unrelated query returned zero.
- ✅ `git diff --check` — passed; only line-ending normalization warnings were reported for pre-existing modified files.
- ❌ Authenticated on-device interaction and visual comparison against the Home/Search references — not run; no authenticated Clerk device session or iOS simulator was available in this Windows environment.
- ❌ Reduced-motion and physical-device animation feel check — not run for the same device/session limitation.

## Result
Connected the Home prompt and category shortcuts to a local searchable set of six California stays, added a query-editable results screen and empty state, and replaced the custom faux bottom bar with protected Expo SDK 58 native tabs for Home, Search, Trips, and Profile. Kept Clerk sign-out on Profile, remote sample-image fallbacks, and near-imperceptible Reanimated press feedback that disables scaling for reduced-motion users.

Implementation files: `src/app/(protected)/_layout.tsx`, `home.tsx`, `search.tsx`, `trips.tsx`, `profile.tsx`, `src/data/stays.ts`, `src/utils/search-stays.ts`, `src/components/feedback-pressable.tsx`, and `src/components/stay-photo.tsx`.

## AGENTS.md updates
None. Keep the existing Sanity ownership and no-generated-copy rules; this local dataset is prototype-only.
