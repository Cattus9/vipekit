# Pull to Refresh

ID `beui:pull-to-refresh` · React web · Actions and feedback

**Use when.** Refresh a touch-first list without losing its place.

**Fit and integration check.** Keep a named refresh control for keyboard and desktop. Check threshold, cancellation, async error and nested scrolling.

## Registry and API snapshot

- Registry [pull-to-refresh.json](https://beui.dev/r/pull-to-refresh.json) · 5 files.
- Entry: `components/motion/pull-to-refresh.tsx`. Selected exports: `PullToRefresh`.
- Packages: `clsx`, `motion`, `tailwind-merge`.
- Registry dependencies: [theme.json](https://beui.dev/r/theme.json).
- **PullToRefreshProps.** Required in declaration: `onRefresh`, `children`. Selected optional props: `refreshing`, `disabled`, `threshold`, `maxPull`, `holdDistance`, `pullingLabel`, `releaseLabel`.

Props list selected declarations from this snapshot, so check inherited attributes and compound parts in the official examples before integrating. Review incoming files, theme dependencies, and usage terms.

[Official docs](https://beui.dev/components/motion/pull-to-refresh) · Registry snapshot checked 2026-12-15.
