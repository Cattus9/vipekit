# Timeline

ID `beui:timeline` · React web · Content and data presentation

**Use when.** Inspect dated events around a focused entry.

**Fit and integration check.** Use a text history when dense chronology matters more than the focal card. Keep dates and keyboard access visible.

## Registry and API snapshot

- Registry [timeline.json](https://beui.dev/r/timeline.json) · 4 files.
- Entry: `components/motion/timeline.tsx`. Selected exports: `Timeline`.
- Packages: `clsx`, `motion`, `tailwind-merge`.
- Registry dependencies: [theme.json](https://beui.dev/r/theme.json).
- **TimelineProps.** Required in declaration: `events`. Selected optional props: `value`, `defaultValue`, `onValueChange`, `itemWidth`, `height`, `years`, `ruler`.

Props list selected declarations from this snapshot, so check inherited attributes and compound parts in the official examples before integrating. Review incoming files, theme dependencies, and usage terms.

[Official docs](https://beui.dev/components/motion/timeline) · Registry snapshot checked 2026-12-15.
