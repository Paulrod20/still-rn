# Still — incremental roadmap

All milestones after the first are proposals, not deadlines. Keep the scope small and enjoyable.

## M1 — Foundation and home screen (start here)
- Inspect the repository and propose a compatible Expo/TypeScript/Expo Router scaffold.
- Establish shared tokens, reusable Screen layout and SVG landscape.
- Build the approved Home layout in DESIGN.md and add four tab routes with clearly labeled development placeholders.
- Prototype GlassTabBar with real blur where supported and readable fallbacks. Add an edge-to-edge StatusBarFade with safe-area handling. Review Shelved source when supplied before finalizing exact toolbar fidelity.
- Run type checks/lint and available tests. Verify on physical Android; verify iOS on a physical device when available. Check scrolling, safe areas, font scaling, reduced motion and navigation.

**Done when:** the app launches on the founder's phone, the home matches the approved direction, tabs navigate, content scrolls beneath the status-bar fade and floating tab bar while remaining reachable, and limitations/test results are documented. No backend or account flow.

## M2 — Be Still
Build the home check-in flow with five proposed states: anxious, overwhelmed, distant from God, ashamed, needing encouragement. Provide a short curated response with Scripture, optional prayer and optional grounding. No AI-generated counseling. Keep content offline and review theological accuracy, licensing and safety before release.

## M3 — Breathe and Scripture
Add a gentle optional breathing experience with pause/stop, reduced-motion alternatives and no required breath holds. Add a small curated devotional library with Scripture context and practical reflection. No streaks or pressure.

## M4 — Reflect
Explore local-first prayer/reflection journaling. Decide secure storage, deletion, backup/export and privacy behavior before implementation. Do not assume ordinary local storage is appropriate for sensitive entries. Cloud sync and accounts remain optional and require explicit approval.

Add a private mood calendar with one square per local day. An explicit **Save for today** records the mood for that day. Saving a different mood on the same day updates the square's color and accessible mood label. Preserve earlier days when the user saves a check-in on a new day.

## M5 — Pilot and release readiness
Test with consenting users, refine accessibility and performance, review mental-health guidance and Scripture rights, verify name/trademark/store availability, establish privacy policy and store disclosures. Prepare Android and iOS builds (EAS cloud builds if developing on Windows; Apple membership required for App Store distribution). Explore revenue only after learning whether the app helps people.

## Not in initial scope
Social feed, AI chatbot, diagnostic tools, subscriptions, analytics, backend, notifications, complex CMS, or a web edition.

## Open decisions
- Exact Shelved toolbar design and animation (source/recording pending).
- Anxiety-first versus broader Christian wellness positioning (recommend anxiety-first).
- Final Bible translation and permissions, editorial review, app name availability.
- Dark theme, fonts, audio, storage and eventual monetization.
