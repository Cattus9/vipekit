# Dropdown Menu

ID `beui:dropdown-menu` · React web · Overlays and disclosure

**Use when.** Offer a compact action list under a visible trigger.

**Fit and integration check.** Use for commands rather than a value field. Verify shortcut labels, submenu keyboard navigation and trigger focus return.

## Registry and API snapshot

- Registry [dropdown-menu.json](https://beui.dev/r/dropdown-menu.json) · 20 files.
- Entry: `components/motion/dropdown-menu.tsx`. Selected exports: `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuItem`, `DropdownMenuCheckboxItem`, `DropdownMenuRadioGroup`, `DropdownMenuRadioItem`, `DropdownMenuSub`.
- Packages: `clsx`, `lucide-react`, `motion`, `tailwind-merge`.
- Registry dependencies: [theme.json](https://beui.dev/r/theme.json).
- **DropdownMenuProps.** Required in declaration: `children`. Selected optional props: `open`, `defaultOpen`, `onOpenChange`, `sound`.
- **DropdownMenuTriggerProps.** Required in declaration: `children`. Selected optional props: `disabled`.
- **DropdownMenuContentProps.** Required in declaration: `children`. Selected optional props: `side`, `align`, `sideOffset`.

Props list selected declarations from this snapshot, so check inherited attributes and compound parts in the official examples before integrating. Review incoming files, theme dependencies, and usage terms.

[Official docs](https://beui.dev/components/motion/dropdown-menu) · Registry snapshot checked 2026-12-15.
