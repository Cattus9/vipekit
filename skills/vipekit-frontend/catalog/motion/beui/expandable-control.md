# Expandable Control

ID `beui:expandable-control` · React web · Actions and feedback

**Use when.** Reveal a label or secondary action in limited toolbar space.

**Fit and integration check.** Reserve room for the expanded control. Keep the initial control named and verify the expansion works by keyboard.

## Registry and API snapshot

- Registry [expandable-control.json](https://beui.dev/r/expandable-control.json) · 2 files.
- Entry: `components/motion/expandable-control.tsx`. Selected exports: `ExpandableButton`, `ExpandableChip`.
- Packages: `clsx`, `motion`, `tailwind-merge`.
- **ExpandableButtonProps.** Required in declaration: `icon`, `label`.
- **ExpandableChipProps.** Required in declaration: `label`, `actionIcon`, `actionLabel`. Selected optional props: `onAction`, `collapseOnAction`, `disabled`, `labelClassName`, `actionClassName`.
- **ExpandableStateProps.** Selected optional props: `expanded`, `defaultExpanded`, `onExpandedChange`.

Props list selected declarations from this snapshot, so check inherited attributes and compound parts in the official examples before integrating. Review incoming files, theme dependencies, and usage terms.

[Official docs](https://beui.dev/components/motion/expandable-control) · Registry snapshot checked 2026-12-15.
