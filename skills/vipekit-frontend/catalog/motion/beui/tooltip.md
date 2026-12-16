# Tooltip

ID `beui:tooltip` · React web · Overlays and disclosure

**Use when.** Explain an already identifiable control or show a short supplemental detail.

**Fit and integration check.** Keep essential instructions and interactive actions in the main UI. Check keyboard focus, tap and collision handling.

## Registry and API snapshot

- Registry [tooltip.json](https://beui.dev/r/tooltip.json) · 14 files.
- Entry: `components/motion/tooltip.tsx`. Selected exports: `TooltipProvider`, `TooltipTrigger`, `TooltipContent`, `Tooltip`.
- Packages: `@floating-ui/dom`, `clsx`, `motion`, `tailwind-merge`.
- Registry dependencies: [theme.json](https://beui.dev/r/theme.json).
- **TooltipProps.** Selected optional props: `content`.
- **TooltipProviderProps.** Required in declaration: `children`.
- **TooltipRootProps.** Selected optional props: `children`, `open`, `defaultOpen`, `onOpenChange`, `delay`, `closeDelay`, `disabled`.

Props list selected declarations from this snapshot, so check inherited attributes and compound parts in the official examples before integrating. Review incoming files, theme dependencies, and usage terms.

[Official docs](https://beui.dev/components/motion/tooltip) · Registry snapshot checked 2026-12-15.
