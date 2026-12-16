# Tabs

ID `beui:tabs` · React web · Navigation and wayfinding

**Use when.** Switch among related views within the same context.

**Fit and integration check.** Use a tab indicator for selection with keyboard and panel semantics. Use routes for distinct destinations and preserve state when useful.

## Registry and API snapshot

- Registry [tabs.json](https://beui.dev/r/tabs.json) · 8 files.
- Entry: `components/motion/tabs.tsx`. Selected exports: `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`.
- Packages: `clsx`, `motion`, `tailwind-merge`.

- **Tabs inputs.** Supply the tab list and panels as `children`. Select an initial tab with `defaultValue`, or use `value` and `onValueChange` to control selection. `variant` accepts `pill`, `underline`, or `segment`.

Props list selected declarations from this snapshot, so check inherited attributes and compound parts in the official examples before integrating. Review incoming files, theme dependencies, and usage terms.

[Official docs](https://beui.dev/components/motion/tabs) · Registry snapshot checked 2026-12-15.
