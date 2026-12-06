# 03 · NativeWind V5 setup

Status: done

## Goal
Configure this Expo SDK 58 app to use the NativeWind 5.0.0-rc.0 and Tailwind CSS 4.1.12 toolchain, then verify a native and web-capable className-based screen.

## Decisions
- Use NativeWind V5 RC0, not the v4 stable toolchain.
- Pin `nativewind@5.0.0-rc.0`, `react-native-css@3.1.0-rc.0`, `tailwindcss@4.1.12`, `@tailwindcss/postcss@4.1.12`, and `lightningcss@1.30.1` as specified by the V5 installation guide.
- Keep the existing Expo SDK 58 native dependency versions aligned by running `npx expo install` for Reanimated, Worklets, Safe Area Context, and `expo-system-ui`.
- Use the npm lockfile already present in the repository.
- Import `global.css` once from `src/app/_layout.tsx`.
- Preserve React 19.3.0, React Native 0.88.1, and the existing Expo Router setup rather than changing SDK or framework versions.
- Add a minimal className example to the existing index screen only to verify setup; do not introduce a design system or migrate unrelated styling.
- Treat the project as pre-release RC work and report compatibility caveats explicitly.

## Out of scope
- Migrating NativeWindUI or other components (none are present).
- Upgrading Expo, React Native, or Tailwind outside the setup guidance.
- Replacing the full app styling or adding a theme.
- Native directory generation or native rebuild configuration beyond Expo package installation.

## Steps
### 1. Preserve the package baseline
Run targeted package and config inspection, and record the exact starting versions and git diff. Do not change dependency versions before the install plan is approved.

### 2. Install the V5 and Expo-compatible dependencies
Using npm and the Expo package manager convention, install:
- `nativewind@5.0.0-rc.0 react-native-css@3.1.0-rc.0`
- `tailwindcss@4.1.12 @tailwindcss/postcss@4.1.12 lightningcss@1.30.1` as exact dev dependencies
- `postcss` if it is not already available
- Expo-selected `react-native-reanimated react-native-worklets react-native-safe-area-context expo-system-ui`

Add the Lightning CSS override to `package.json` with exact version `1.30.1`.

### 3. Configure Tailwind and Metro
Add `postcss.config.mjs` with `@tailwindcss/postcss`.

Add `global.css` at the project root with the V5 imports:
- `tailwindcss/theme.css`
- `tailwindcss/preflight.css`
- `tailwindcss/utilities.css`
- `nativewind/theme`

Keep utilities unlayered as required by the V5 setup.

Create `metro.config.js` if absent, or minimally update it, with:
- `getDefaultConfig` from `expo/metro-config`
- `withNativewind` from `nativewind/metro`

### 4. Connect CSS and types
Import `global.css` at the top of `src/app/_layout.tsx`, before defining the root layout.

Add `nativewind-env.d.ts` containing only:
- `/// <reference types="react-native-css/types" />`

Add `declare module "*.css";` only if TypeScript still reports an unresolved CSS side effect after the type reference is present.

Set `userInterfaceStyle` in `app.json` to `automatic`, if it is not already set.

### 5. Add a setup verification example
Replace the current index screen's `StyleSheet` implementation with a concise NativeWind V5 test using `className` on React Native `View` and `Text`.

Suggested content: a full-screen white view centered on a blue, bold text label reading `Welcome to Roam`.

Do not alter the root layout navigator or remove existing app behavior.

### 6. Verify
Clear Metro cache and run:
- `npx tsc --noEmit`
- `npx expo lint`
- `npx expo start --clear`
- `npx expo export --platform web`

For native verification, start Expo and open the app in iOS or Android. For web verification, open the web build and confirm the className styles render. Stop the server after checks.

## Verification
- Dependency resolution and exact package versions are inspectable in `package.json` and `package-lock.json`.
- TypeScript and lint pass.
- Metro starts with the V5 CSS and PostCSS configuration.
- The index screen renders with a white background, centered layout, and blue bold text on every available target.
- No `.env`, secret, or native generated folder changes are introduced.
- The working diff contains only setup/config/screen verification changes.

## AGENTS.md updates
Add a lasting Roam project rule that NativeWind V5 setup uses the pinned React Native CSS engine and Tailwind/PostCSS versions from this plan, and that future styling changes use `className` only after the setup is verified.

## Result
Status: done

NativeWind V5 RC0 and Tailwind CSS 4 are configured for Expo SDK 58. The existing index screen now uses a minimal className verification example.
