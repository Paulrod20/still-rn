# Still — engineering instructions

## Read first
Read VISION.md, DESIGN.md, ROADMAP.md and docs/design/home-reference.jpg before planning UI or features. The screenshot is a reference, not a specification of the ChatGPT chrome surrounding it. Treat the founder's explicit decisions as authoritative; ask before changing product scope or visual direction.

## Stack
- React Native, Expo, TypeScript (strict), Expo Router.
- React Native StyleSheet and shared design tokens; use react-native-svg for landscape art.
- Evaluate expo-blur, react-native-reanimated, expo-haptics and react-native-safe-area-context for shared UI. Install only compatible versions using Expo's installer; verify current SDK documentation before selecting blur APIs.
- Android and iOS are first-class targets. Windows development must work; do not require Xcode for everyday work. Use Expo Go where supported, development builds where necessary, and EAS for eventual iOS cloud builds.
- No backend, authentication, analytics, AI chatbot, or subscriptions in milestone one. Supabase is an optional later decision.

## Engineering rules
- Prefer simple, readable components and typed props; avoid premature abstractions, unnecessary dependencies and `any`.
- Keep route files thin; separate reusable UI, theme, and content. Suggested directories: app/ (or src/app/ per template), src/components/{navigation,layout,ui}, src/theme, src/content. Adapt to the chosen Expo template rather than duplicating route roots.
- Use semantic design tokens; avoid scattering hardcoded colors. Use accessible labels, selected states, touch targets, font scaling and reduced-motion support.
- Shared components: GlassSurface, GlassTabBar, GlassStatusBar and Screen. Account for safe-area insets, scrolling, keyboard and platform differences. Avoid expensive blur layers and ensure readable fallbacks.
- Do not claim pixel-identical Liquid Glass on Android. Inspect the founder's Shelved toolbar source or recording before attempting exact parity; it has not been supplied yet.
- Never put secrets in source control. Do not log journal entries, prayers or emotional check-ins. Do not add telemetry without explicit approval.
- Keep Scripture and devotional content separate from UI. Verify translation permissions and content accuracy before distribution; use clearly labeled placeholders until approved.

## Workflow
1. Inspect existing files and read the project docs. If the project is empty, propose the scaffold command and SDK choice first.
2. Explain the plan, key tradeoffs and files affected; wait for approval before first implementation or material scope/dependency changes.
3. Implement one milestone at a time. Do not silently redesign or expand scope.
4. Run available type checks, lint and tests; report commands, results and anything not tested. Test on physical Android and iOS when available; never claim device verification without it.
5. Summarize changes and next steps. Update docs when decisions change with founder approval.

First task: propose the foundation and home screen implementation from ROADMAP.md; no backend or feature expansion.
