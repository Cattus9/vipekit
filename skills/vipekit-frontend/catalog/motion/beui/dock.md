# Dock

ID `beui:dock` · React web · Navigation and wayfinding

**Use when.** Expose a compact set of frequent tools or destinations.

**Fit and integration check.** A compact app dock needs accessible names and touch affordances. Use conventional navigation when every label needs to be visible.

## Registry and API snapshot

- Registry [dock.json](https://beui.dev/r/dock.json) · 3 files.
- Entry: `components/motion/dock.tsx`. Selected exports: `Dock`, `DockItem`, `DockSeparator`.
- Packages: `clsx`, `motion`, `tailwind-merge`.
- **DockProps.** Required in declaration: `children`. Selected optional props: `size`.
- **DockItemProps.** Required in declaration: `children`. Selected optional props: `onClick`, `active`, `aria-label`.

Props list selected declarations from this snapshot, so check inherited attributes and compound parts in the official examples before integrating. Review incoming files, theme dependencies, and usage terms.

[Official docs](https://beui.dev/components/motion/dock) · Registry snapshot checked 2026-12-15.
