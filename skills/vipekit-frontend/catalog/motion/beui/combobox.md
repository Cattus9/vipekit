# Combobox

ID `beui:combobox` · React web · Forms and values

**Use when.** Search a list of options and choose a result.

**Fit and integration check.** Use when search materially reduces scanning. Check empty results, keyboard selection, long labels and focus on close.

## Registry and API snapshot

- Registry [combobox.json](https://beui.dev/r/combobox.json) · 23 files.
- Entry: `components/motion/combobox.tsx`. Selected exports: `ComboboxContent`, `Combobox`, `ComboboxEmpty`, `ComboboxGroup`, `ComboboxItem`, `ComboboxLabel`, `ComboboxList`, `ComboboxSeparator`.
- Packages: `clsx`, `lucide-react`, `motion`, `tailwind-merge`.
- Registry dependencies: [theme.json](https://beui.dev/r/theme.json).
- **ComboboxProps.** Required in declaration: `children`. Selected optional props: `value`, `defaultValue`, `onValueChange`, `open`, `defaultOpen`, `onOpenChange`, `query`.
- **ComboboxContentProps.** Required in declaration: `children`.
- **ComboboxListProps.** Required in declaration: `children`. Selected optional props: `ariaLabel`.

Props list selected declarations from this snapshot, so check inherited attributes and compound parts in the official examples before integrating. Review incoming files, theme dependencies, and usage terms.

[Official docs](https://beui.dev/components/motion/combobox) · Registry snapshot checked 2026-12-15.
