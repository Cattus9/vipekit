# Bottom Sheet

ID `beui:bottom-sheet` · React web · Overlays and disclosure

**Use when.** Bring a short secondary task into a touch-first sheet.

**Fit and integration check.** Use snap points only when they serve distinct positions. Verify close, focus return and scroll behavior at small heights.

## Registry and API snapshot

- Registry [bottom-sheet.json](https://beui.dev/r/bottom-sheet.json) · 11 files.
- Entry: `components/motion/bottom-sheet.tsx`. Selected exports: `BottomSheet`.
- Packages: `clsx`, `motion`, `tailwind-merge`.
- Registry dependencies: [theme.json](https://beui.dev/r/theme.json).
- **BottomSheetProps.** Required in declaration: `open`, `onOpenChange`. Selected optional props: `snapPoints`, `defaultSnap`, `title`, `description`, `children`, `dismissThreshold`.

Props list selected declarations from this snapshot, so check inherited attributes and compound parts in the official examples before integrating. Review incoming files, theme dependencies, and usage terms.

[Official docs](https://beui.dev/components/motion/bottom-sheet) · Registry snapshot checked 2026-12-15.
