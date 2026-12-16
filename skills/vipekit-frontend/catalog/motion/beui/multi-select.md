# Multi Select

ID `beui:multi-select` · React web · Forms and values

**Use when.** Choose several options and remove individual selections.

**Fit and integration check.** Search and tokens help with large option sets. Verify keyboard token removal and wrapping with long labels.

## Registry and API snapshot

- Registry [multi-select.json](https://beui.dev/r/multi-select.json) · 16 files.
- Entry: `components/motion/multi-select/index.tsx`. Selected exports: `MultiSelectContent`, `MultiSelect`, `MultiSelectEmpty`, `MultiSelectGroup`, `MultiSelectItem`, `MultiSelectLabel`, `MultiSelectList`, `MultiSelectSeparator`.
- Packages: `clsx`, `lucide-react`, `motion`, `tailwind-merge`.
- Registry dependencies: [theme.json](https://beui.dev/r/theme.json).
- **MultiSelectProps.** Required in declaration: `children`. Selected optional props: `value`, `defaultValue`, `onValueChange`, `open`, `defaultOpen`, `onOpenChange`, `query`.
- **MultiSelectTriggerProps.** Required in declaration: `children`.
- **MultiSelectValueProps.** Selected optional props: `placeholder`, `children`, `chipClassName`.

Props list selected declarations from this snapshot, so check inherited attributes and compound parts in the official examples before integrating. Review incoming files, theme dependencies, and usage terms.

[Official docs](https://beui.dev/components/motion/multi-select) · Registry snapshot checked 2026-12-15.
