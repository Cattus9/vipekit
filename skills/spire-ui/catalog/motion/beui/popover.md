# Popover

ID `beui:popover` · React web · Overlays and disclosure

**Use when.** Expose lightweight adjacent controls or context.

**Fit and integration check.** Choose gooey or morph based on visual emphasis. Verify positioning, trigger and close behavior. Use a dialog when the task must interrupt.

## Registry and API snapshot

### Gooey

[Variant documentation](https://beui.dev/components/motion/popover/gooey)

- Registry [popover.json](https://beui.dev/r/popover.json) · 9 files.
- Entry: `components/motion/popover.tsx`. Selected exports: `Popover`, `PopoverTrigger`, `PopoverContent`.
- Packages: `clsx`, `motion`, `tailwind-merge`.
- Registry dependencies: [theme.json](https://beui.dev/r/theme.json).
- **PopoverProps.** Required in declaration: `children`. Selected optional props: `open`, `defaultOpen`, `onOpenChange`, `trigger`, `side`, `align`, `sideOffset`.
- **PopoverTriggerProps.** Required in declaration: `children`.
- **PopoverContentProps.** Required in declaration: `children`.

### Morph

[Variant documentation](https://beui.dev/components/motion/popover/morph)

- Registry [popover-morph.json](https://beui.dev/r/popover-morph.json) · 8 files.
- Entry: `components/motion/popover-morph.tsx`. Selected exports: `MorphPopover`, `MorphPopoverTrigger`, `MorphPopoverContent`.
- Packages: `clsx`, `motion`, `tailwind-merge`.
- **MorphPopoverProps.** Required in declaration: `children`. Selected optional props: `open`, `defaultOpen`, `onOpenChange`.
- **MorphPopoverTriggerProps.** Required in declaration: `children`.
- **MorphPopoverContentProps.** Required in declaration: `children`. Selected optional props: `side`, `align`, `sideOffset`, `radius`, `shadow`, `onOpenAutoFocus`, `initialFocus`.

Props list selected declarations from this snapshot, so check inherited attributes and compound parts in the official examples before integrating. Review incoming files, theme dependencies, and usage terms.

[Official docs](https://beui.dev/components/motion/popover) · Registry snapshot checked 2026-12-15.
