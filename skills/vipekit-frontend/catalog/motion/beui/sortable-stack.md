# Sortable List

ID `beui:sortable-stack` · React web · Content and data presentation

**Use when.** Let users change the actual order of items.

**Fit and integration check.** Provide a keyboard reorder path and test persistence and undo where offered. Use plain sorting controls when order is computed from a column.

## Registry and API snapshot

- Registry [sortable-stack.json](https://beui.dev/r/sortable-stack.json) · 5 files.
- Entry: `components/motion/sortable-stack.tsx`. Selected exports: `SortableList`, `SortableStack`, `SortableListGroup`, `SortableListItem`, `SortableListHandle`, `SortableListItemContent`, `SortableListUndo`.
- Packages: `clsx`, `lucide-react`, `motion`, `tailwind-merge`.
- **SortableListProps.** Provide a stable `id` per item and a `getItemLabel` function. Pass `items` and `onItemsChange` for controlled ordering, or seed the list with `defaultItems`. Use `renderItem` or compose the list parts.

Props list selected declarations from this snapshot, so check inherited attributes and compound parts in the official examples before integrating. Review incoming files, theme dependencies, and usage terms.

[Official docs](https://beui.dev/components/motion/sortable-stack) · Registry snapshot checked 2026-12-15.
