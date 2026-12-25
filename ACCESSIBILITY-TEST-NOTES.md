# csorike.eu – accessibility test patch

This package is based on the `accessibility-test` branch ZIP supplied for review.
It preserves the existing Jekyll/static-site structure and adds an optional,
client-side accessibility layer.

## Added
- `a11y.css`: visible keyboard focus, skip-link styling, accessibility panel styling,
  larger text, high contrast, link underlining, simplified reading view and reduced motion.
- `a11y.js`: localized HU/PL/EN labels, persistent local preferences, accessible panel
  controls, Escape-to-close behavior, mobile-navigation expanded state, and live
  announcements for the filtered project grid.
- All 13 HTML pages now include the layer, a skip link, and a focusable main landmark.

## Important limits
This is a source-level patch, not a WCAG 2.2 AA certification.
It has been structurally checked for all 13 HTML pages and for correct relative
asset paths. It has NOT yet been tested with NVDA, VoiceOver, TalkBack, keyboard-only
navigation on every page, browser zoom, or automated axe/Lighthouse audits.
The local `file://` preview is useful for visual checks, but final validation should
also run through the same kind of HTTP/Jekyll environment used by GitHub Pages.

## Safe deployment
Keep `main` unchanged. Review and test this package on `accessibility-test`.
Only merge it into `main` after manual and automated checks have passed.


## Follow-up correction (2026-12-24)
- Text-size controls now scale text-bearing elements individually, including fixed-pixel typography; images, icons and layout dimensions are not intentionally scaled.
- Simplified reading mode no longer forces every `main`, `article` and `section` background to white. It preserves the site's card/layout structure while applying a readable text palette.
- Dynamic text added after filtering is included by a MutationObserver.
- These corrections still require visual checks on the full site at all three text sizes and with reading mode enabled. They are not a substitute for keyboard and screen-reader testing.


## Keyboard and screen-reader pass (2026-12-24)
- Navigation toggle now exposes `aria-expanded` and `aria-controls` from the actual navigation state; Escape closes the mobile navigation and returns focus to its toggle.
- Removed `aria-haspopup` from the navigation disclosure button because the site navigation is not an ARIA menu widget.
- Accessibility panel has a programmatic description, Escape-to-close, and keyboard focus cycling within its controls while open.
- Language changes are announced through a visually-hidden polite status region.
- Visible keyboard focus styling is retained in reading mode with a high-contrast outline.
- Static code checks are not equivalent to NVDA/VoiceOver/TalkBack testing. Manual assistive-technology testing remains outstanding.
