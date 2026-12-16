# Animated Color Selector

ID `beui:color-selector` · React web · Forms and values

**Use when.** Choose one of a finite palette of named swatches.

**Fit and integration check.** The sliding selection ring can support scanning. Give each swatch a name and verify keyboard radio behavior.

## Registry and API snapshot

- Registry [color-selector.json](https://beui.dev/r/color-selector.json) · 3 files.
- Entry: `components/motion/color-selector.tsx`. Selected exports: `ColorSelector`, `ColorSelectorLabel`, `ColorSelectorList`, `ColorSelectorItem`.
- Packages: `clsx`, `motion`, `tailwind-merge`.
- **ColorSelectorProps.** Selected optional props: `value`, `defaultValue`, `onValueChange`, `name`, `required`.
- **ColorSelectorItemProps.** Required in declaration: `value`, `color`, `label`.

Props list selected declarations from this snapshot, so check inherited attributes and compound parts in the official examples before integrating. Review incoming files, theme dependencies, and usage terms.

[Official docs](https://beui.dev/components/motion/color-selector) · Registry snapshot checked 2026-12-15.
