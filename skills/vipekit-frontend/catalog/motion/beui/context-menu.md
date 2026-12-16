# Animated Context Menu

ID `beui:context-menu` · React web · Overlays and disclosure

**Use when.** Show item-specific actions where a user invokes them.

**Fit and integration check.** Right click and long press should supplement a discoverable action trigger. Test keyboard opening, dismissal, and selection.

## Registry and API snapshot

- Registry [context-menu.json](https://beui.dev/r/context-menu.json) · 11 files.
- Entry: `components/motion/context-menu.tsx`. Selected exports: `ContextMenu`, `ContextMenuTrigger`, `ContextMenuContent`, `ContextMenuItem`, `ContextMenuCheckboxItem`, `ContextMenuRadioGroup`, `ContextMenuRadioItem`, `ContextMenuLabel`.
- Packages: `clsx`, `lucide-react`, `motion`, `tailwind-merge`.
- Registry dependencies: [theme.json](https://beui.dev/r/theme.json).
- **ContextMenuProps.** Required in declaration: `children`. Selected optional props: `open`, `defaultOpen`, `onOpenChange`.
- **ContextMenuTriggerProps.** Required in declaration: `children`. Selected optional props: `disabled`.
- **ContextMenuContentProps.** Required in declaration: `children`. Selected optional props: `ariaLabel`.

Props list selected declarations from this snapshot, so check inherited attributes and compound parts in the official examples before integrating. Review incoming files, theme dependencies, and usage terms.

[Official docs](https://beui.dev/components/motion/context-menu) · Registry snapshot checked 2026-12-15.
