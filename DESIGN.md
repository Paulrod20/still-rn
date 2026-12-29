# Still — design direction

The founder approved the warm sage/ivory visual direction in `docs/design/home-reference.jpg`. Recreate the app area, not the surrounding ChatGPT interface or system chrome in the screenshot.

Still uses a portrait layout on phones.

## Palette (original concept tokens)
| Token | Hex | Role |
|---|---|---|
| forest | #344D40 | Primary text, buttons, emphasis |
| sage | #9EAF96 | Secondary accents, landscape |
| softSage | #CBD4C0 | Landscape and subtle surfaces |
| ivory | #F4F1E8 | Main background, inverse button |
| linen | #E5E8DC | Secondary cards |
| gold | #DCCBA3 | Sun and restrained accents |
| mutedText | #68766A | Secondary text; verify contrast |
| hillDeep | #657F69 | Foreground landscape |

Use semantic color roles for both themes. Check contrast on actual surfaces, including translucent ones. Dark mode uses a warm forest background (`#192820`), deeper sage hills, forest surfaces (`#24382E`), and ivory text. Glass surfaces and the status-bar fade follow the active theme. Still starts in light mode on first launch and remembers the theme selected on the phone.

## Home screen
- Lowercase `still.` wordmark and a theme toggle in the header. Show a sun in light mode and a moon in dark mode.
- Simple SVG landscape: layered rolling sage hills and muted gold sun, with generous negative space.
- Headline: “There is grace for today.”
- Supporting copy: “Whatever you're carrying, you don't have to carry it alone.”
- Forest check-in card: “How is your heart today?” / “Meet God right where you are.” / ivory CTA “Find a moment of peace”.
- After an explicit save, the Home card shows “Your check-in today”, the saved mood, and its verse reference when one is available. “Revisit your check-in” reopens it. The user can change the saved mood during the same local day.
- Keep the check-in as the primary action. Below it, show one devotional preview with a specific title and a short summary that opens the full reading. This replaces the four-tile grid in the original reference. Use clearly labeled preview content during development.
- Floating navigation: Home, Scripture, Breathe, Reflect.
- Typography: clean, readable sans-serif, medium/semibold headings; start with platform system fonts. Font family, exact sizes and spacing are provisional. Suggested spacing scale 4/8/12/16/24/32 and card radii 16–24.

## Reflect

Place the monthly mood calendar directly below the Reflect heading. Display one colored square per day. Label the colors, and show the mood and verse when a saved day is selected. Changes to today’s mood update the existing square. Below the calendar, show up to five recent check-ins from the last 90 days. Include the date, mood, and verse reference. Tapping an entry reveals its full verse in place.

## Breathe

Offer one short guided session with a filling capsule, inhale and exhale cues, and visible pause and stop controls. Keep the written cues available with Reduce Motion. Place an optional “Pray quietly” card below the controls. Rotate its prayer once per local day from a seven-prayer collection.

Offer “Take a breathing pause” in the Anxious and Overwhelmed check-in responses. Use the same Breathe session and return to the originating response when the session ends or the user stops.

## Scripture

Start with a featured devotional, “When today feels heavy,” and a short list of additional readings. Open the same reading from Scripture and the Home preview. The reading includes a Bible verse with attribution, a short reflection, a question, and an optional prayer.

## Required signature UI
### GlassTabBar
A floating pill above the bottom safe area with actual backdrop blur, translucent tint, subtle highlight/border, restrained shadow, and smoothly animated selected pill. Content scrolls behind it. Use accessible tab semantics, labels and optional haptics. Reserve enough bottom scroll padding for all content to remain reachable. Honor reduced motion. The founder wants the existing Shelved toolbar reproduced as closely as possible; source/recording is pending. Do not finalize animation or exact geometry until reviewed.

### StatusBarFade
Let content scroll under the native status bar. Fade it into the active theme's page background with a full-width gradient that tapers to transparent just below the top safe-area inset. Keep the native time and icons sharp and readable, keep initial content below the inset, and let touches pass through the overlay. Test Android edge-to-edge behavior and iOS safe areas, including cutouts. Verify that the app stays in portrait on phones.

### Implementation guidance
Evaluate current Expo SDK blur APIs for the tab bar on both platforms (including any Android blur target requirements). Keep target content and overlay ordering correct. Use a translucent or opaque tint fallback where real blur is unsupported or too expensive; do not misrepresent fallback as real blur. Native Apple Liquid Glass optical effects are not guaranteed cross-platform. Prototype and measure scrolling performance on the founder's Android phone before polishing. Shared components: GlassSurface, GlassTabBar, StatusBarFade, Screen.

## Accessibility and tone
Readable contrast, scalable text, generous touch targets (aim for 48 dp), screen reader labels, reduced motion, no forced animations, and no flashing. Calm, empathetic copy without guilt or medical promises. Keep the UI uncluttered.
