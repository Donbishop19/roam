# 05 · Roam home screen from reference

Status: done

## Goal
Replace the minimal index placeholder with the Roam home screen shown in `src/assets/prompt-imgs/home.png`, using `src/assets/prompt-imgs/design.png` as its visual-system reference. Hide the default stack header so the screen composes the existing brand, typography, and colors into the intended mobile home/search experience in Expo Go.

## Decisions
- The user selected the Roam home/search screen, not a component-showcase page.
- `src/assets/prompt-imgs/home.png` is the primary layout reference; `src/assets/prompt-imgs/design.png` is the token and component reference.
- Match the reference’s content: wordmark and profile affordance, greeting and display heading, lavender natural-language search prompt, stay-category chips, featured cabin listing and rating, and floating Home/Search/Trips/Profile navigation.
- Treat the reference as a phone screen, not a rendered image: do not reproduce the gray mockup background or device frame.
- Keep the page self-contained and use local sample content; do not connect search, filters, favorites, or navigation to APIs or add routes.
- Reuse the installed `expo-image` and `expo-symbols` packages. Use sample remote imagery with a visible fallback; do not add dependencies or copy/crop photos or icons from a screenshot.
- Update the existing CSS and TypeScript theme values to the reference palette; keep Plus Jakarta Sans and the current NativeWind setup.
- The bottom bar will use a translucent glass-like surface without adding a blur dependency; preserve the reference’s visual treatment as closely as Android allows.
- No lasting project-wide rule change is needed; the existing `AGENTS.md` already records the shared-theme and component conventions.

## Out of scope
- Search results, live property data, authentication, booking, and real filter behavior.
- Building every numbered component from the design board as a separate showcase.
- Adding dependencies, routes, or native generated files.

## Steps
### 1. Apply the reference palette
Update `global.css` and `src/theme/index.ts` so shared color values match the design board (primary yellow, lavender, ink, secondary text, white/surface gray, and borders). Keep tokens synchronized and preserve the existing NativeWind setup.

### 2. Compose the home route
Hide the default stack header in `src/app/_layout.tsx`. Replace the placeholder in `src/app/index.tsx` with the mobile layout from `src/assets/prompt-imgs/home.png`. Reuse `Wordmark`, `ThemedText`, `Button` where suitable, and the theme tokens. Add screen-local pieces only where needed for the search prompt, selectable category styling, featured listing, and bottom navigation.

### 3. Verify on Android and web
Run lint, type-check, and Android bundling. Start the app in Expo Go and compare a screenshot of the home screen against `src/assets/prompt-imgs/home.png`; check that the full layout is visible, the bottom bar does not cover the listing content, and fallback content appears if remote imagery fails. Check the web route for responsive overflow.

## Verification
- `npx expo lint` and `npx tsc --noEmit` pass.
- `npx expo export --platform android` passes.
- Android Expo Go renders the implemented home screen rather than the previous wordmark/intro placeholder.
- Compare a device screenshot with `src/assets/prompt-imgs/home.png` and record any differences that cannot be matched due to platform limitations.
- Web rendering has no horizontal overflow.

## AGENTS.md updates
None; the existing memory already defines the design-token and shared-component rules.

## Result
Implemented the Roam home screen from the attached home reference: greeting, search prompt, selectable stay categories, photo-led listings, rating/location overlays, and a floating four-item bottom bar. Hid the default Expo Router header and synchronized the reference palette in CSS and TypeScript theme tokens. Content is local/sample; search and navigation are visual-only.

## Verification
- `npx expo lint`: passed.
- `npx tsc --noEmit`: passed.
- `npx expo export --platform android`: passed before the final overlay token synchronization; a post-sync rerun was declined.
- `npx expo export --platform web`: passed.
- Expo web preview rendered the home heading, search prompt, all five category buttons, both listing cards, and all four navigation items at a 390x844 viewport.
- Expo Metro responds at `http://192.168.18.4:8082/status`; the Wi-Fi address changed from the earlier session.
- No Android device screenshot was captured, so final pixel comparison on Android remains for the user to confirm in Expo Go.
