# Still — design direction

The founder approved the warm sage/ivory visual direction in `docs/design/home-reference.jpg`. Recreate the app area, not the surrounding ChatGPT interface or system chrome in the screenshot.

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

Use semantic aliases (background, surface, text, textMuted, primary, onPrimary, border). Check contrast on actual surfaces, including translucent ones; darken muted text if needed. Dark mode is not specified yet; do not invent a final dark palette without review.

## Home screen
- Lowercase `still.` wordmark, with a small sun icon in the header (theme action is a future decision; avoid a misleading inert control in a release).
- Simple SVG landscape: layered rolling sage hills and muted gold sun, with generous negative space.
- Headline: “There is grace for today.”
- Supporting copy: “Whatever you're carrying, you don't have to carry it alone.”
- Forest check-in card: “How is your heart today?” / “Meet God right where you are.” / ivory CTA “Find a moment of peace”.
- Keep the check-in as the primary action. Below it, show one devotional preview with a specific title and a short summary that opens Abide. This replaces the four-tile grid in the original reference. Use clearly labeled preview content during development.
- Floating navigation: Home, Abide, Breathe, Reflect.
- Typography: clean, readable sans-serif, medium/semibold headings; start with platform system fonts. Font family, exact sizes and spacing are provisional. Suggested spacing scale 4/8/12/16/24/32 and card radii 16–24.

## Required signature UI
### GlassTabBar
A floating pill above the bottom safe area with actual backdrop blur, translucent tint, subtle highlight/border, restrained shadow, and smoothly animated selected pill. Content scrolls behind it. Use accessible tab semantics, labels and optional haptics. Reserve enough bottom scroll padding for all content to remain reachable. Honor reduced motion. The founder wants the existing Shelved toolbar reproduced as closely as possible; source/recording is pending. Do not finalize animation or exact geometry until reviewed.

### GlassStatusBar
Render edge-to-edge content behind a blur overlay sized from the top safe-area inset. System time/icons remain sharp and readable; only the app content underneath is blurred. Ensure initial content is not obscured, allow scrolling beneath the overlay, and avoid intercepting touches. Configure system icon appearance for contrast. Test Android edge-to-edge behavior and iOS safe areas, including cutouts and rotation.

### Implementation guidance
Evaluate current Expo SDK blur APIs on both platforms (including any Android blur target requirements). Keep target content and overlay ordering correct. Use a translucent or opaque tint fallback where real blur is unsupported or too expensive; do not misrepresent fallback as real blur. Native Apple Liquid Glass optical effects are not guaranteed cross-platform. Prototype and measure scrolling performance on the founder's Android phone before polishing. Shared components: GlassSurface, GlassTabBar, GlassStatusBar, Screen.

## Accessibility and tone
Readable contrast, scalable text, generous touch targets (aim for 48 dp), screen reader labels, reduced motion, no forced animations, and no flashing. Calm, empathetic copy without guilt or medical promises. Keep the UI uncluttered.
