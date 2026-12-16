# Preview Rail

ID `beui:preview-rail` · React web · Navigation and wayfinding

**Use when.** Scan destinations with optional visual previews.

**Fit and integration check.** Keep named navigation usable when the preview is unavailable, including touch and keyboard. Use when previews help distinguish destinations.

## Registry and API snapshot

- Registry [preview-rail.json](https://beui.dev/r/preview-rail.json) · 9 files.
- Entry: `components/motion/preview-rail.tsx`. Selected exports: `PreviewRail`.
- Packages: `clsx`, `motion`, `tailwind-merge`.
- Registry dependencies: [theme.json](https://beui.dev/r/theme.json).
- **PreviewRailProps.** Required in declaration: `items`. Selected optional props: `label`, `orientation`, `activeId`, `defaultActiveId`, `onActiveChange`, `onItemSelect`, `renderPreview`.

Props list selected declarations from this snapshot, so check inherited attributes and compound parts in the official examples before integrating. Review incoming files, theme dependencies, and usage terms.

[Official docs](https://beui.dev/components/motion/preview-rail) · Registry snapshot checked 2026-12-15.
