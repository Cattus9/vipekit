# Select

ID `beui:select` · React web · Forms and values

**Use when.** Choose one option from a compact predefined list.

**Fit and integration check.** Use default or morph based on density and motion. Prefer Combobox when search matters. Check popup positioning and labels.

## Registry and API snapshot

### Default

[Variant documentation](https://beui.dev/components/motion/select/default)

- Registry [select.json](https://beui.dev/r/select.json) · 15 files.
- Entry: `components/motion/select.tsx`. Selected exports: `Select`, `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectItem`.
- Packages: `clsx`, `lucide-react`, `motion`, `tailwind-merge`.
- Registry dependencies: [theme.json](https://beui.dev/r/theme.json).
- **SelectProps.** Required in declaration: `children`. Selected optional props: `value`, `defaultValue`, `onValueChange`, `open`, `defaultOpen`, `onOpenChange`, `disabled`.
- **SelectTriggerProps.** Required in declaration: `children`.
- **SelectValueProps.** Selected optional props: `placeholder`.

### Morph

[Variant documentation](https://beui.dev/components/motion/select/morph)

- Registry [select-morph.json](https://beui.dev/r/select-morph.json) · 16 files.
- Entry: `components/motion/select-morph.tsx`. Selected exports: `MorphSelect`, `MorphSelectValue`, `MorphSelectTrigger`, `MorphSelectContent`, `MorphSelectItem`.
- Packages: `clsx`, `lucide-react`, `motion`, `tailwind-merge`.
- Registry dependencies: [theme.json](https://beui.dev/r/theme.json).
- **MorphSelectProps.** Required in declaration: `children`. Selected optional props: `value`, `defaultValue`, `onValueChange`, `disabled`, `sound`.
- **MorphSelectValueProps.** Selected optional props: `placeholder`.
- **MorphSelectTriggerProps.** Required in declaration: `children`.

Props list selected declarations from this snapshot, so check inherited attributes and compound parts in the official examples before integrating. Review incoming files, theme dependencies, and usage terms.

[Official docs](https://beui.dev/components/motion/select) · Registry snapshot checked 2026-12-15.
