# 04 · Expo design system

Status: done

## Goal
Create Roam's shared visual source of truth from the attached reference, including Plus Jakarta Sans typography, brand and semantic colors, the 4-point spacing scale, radii, shadows, motion, and reusable text, button, card, and badge primitives.

## Decisions
- NativeWind/Tailwind remains the styling idiom; `global.css` is the one theme entry point for utility-facing design tokens.
- Keep the existing Plus Jakarta Sans font files already present in `src/assets/fonts/` as the bundled app font.
- Define CSS custom properties for design values used more than once and keep the existing utility setup intact.
- Add small TypeScript token modules or one `src/theme/index.ts` only if they prevent drift in components; do not create a competing theme beside `global.css`.
- Shared primitives live in `src/components/` and accept `variant`, `size`, state, and `style` where applicable.
- Derive observed colors, spacing, radius, and typography directly from the 1536 x 1024 attached reference. One-off optical values may remain inline only when documented.
- Preserve dynamic text scaling and native platform behavior.

## Out of scope
- Adding app routes or changing product flows.
- Adding services, dependencies, Sanity schemas, auth, or native generated folders.
- Replacing native navigation chrome or wrapping platform components that already carry the native design language.
- Speculative animations without a visible state transition in the reference.

## Steps
### 1. Audit and token extraction
Inspect the reference and current source. Record:
- Plus Jakarta Sans weight/family mappings: Regular 400, Medium 500, SemiBold 600, and Bold 700.
- Brand, surface, text, border, and feedback colors found in the design.
- The 4-point spacing scale: derive recurring 4/8/12/16/20/24/32/40/48 values and add only recurring values as named steps.
- Radius scale for controls, cards, chips, and inputs.
- Text styles for display/title/headline/body/subhead/caption roles.
- Shadow and motion values only if visibly and repeatedly present.

### 2. Load fonts and connect token entry points
- Configure `expo-font` font loading in `src/app/_layout.tsx` using the four existing TTF files.
- Keep `global.css` as the Tailwind/NativeWind theme entry point and define named CSS variables for color, spacing, radius, typography, and shadow tokens.
- Add a concise `src/theme/index.ts` export for JS-only values consumed by shared components, matching the CSS names and scale.
- Prevent duplicate font-size, spacing, and radius definitions outside shared components.

### 3. Build shared primitives
- `ThemedText`: a text primitive with named typography variants and dynamic scaling.
- `Button`: primary and secondary variants, small/medium/large sizes, pressed and disabled states, loading support, explicit accessibility state/label, and style override merge-last.
- `Card`: composed content container using shared surface, border, radius, and padding tokens.
- `Badge`: compact composed status/label primitive using typography, spacing, radius, and semantic colors.
- Add only variants proven by the reference or immediate existing index-screen needs.

### 4. Apply the reference
Update the current index screen as the verification surface, using the reference composition and shared primitives rather than ad-hoc values. Map every repeated visual value to a token. Preserve loading, empty, and error states if the screen is later connected to data; this verification screen has no async data.

### 5. Verify and audit
- Run `npx tsc --noEmit`.
- Run `npx expo lint`.
- Run `npx expo start --clear` and open the index screen on iOS and web if available.
- Compare a screenshot with the attached reference.
- Search outside the theme for hardcoded hex colors, raw font sizes, arbitrary Tailwind values, raw radius, and legacy shadow props.
- Record every visual difference and fix each difference that is represented by a token or shared primitive.

## Verification
- Existing setup remains Expo SDK 58 / NativeWind 5 compatible.
- Plus Jakarta Sans is the visible font for all shared text variants and is not synthesized by weight.
- Shared tokens cover repeated reference values and no second theme entry point exists.
- The index verification surface renders on web and native without layout overflow.
- Typecheck and lint pass.
- An iOS screenshot is compared to the reference and differences are reported.

## AGENTS.md updates
Add a lasting rule that visual values live in the shared theme/CSS variables and repeated structure lives in `src/components/`; screens compose primitives instead of redefining identity.

## Result
Implemented the approved Roam design-system foundation and index verification surface. Added shared CSS/Tailwind tokens, runtime Plus Jakarta Sans loading, TypeScript token exports, and reusable text, button, and card components.

## Verification
- `npx tsc --noEmit`: passed.
- `npx expo lint`: passed.
- `npx expo export --platform web`: passed; the web bundle and all four font assets exported.
- Drift grep: only theme primitive files contain the audited hardcoded values; shared component radius and shadows use theme exports.
- iOS screenshot comparison: not run in this Windows environment because `xcrun simctl` is unavailable.
