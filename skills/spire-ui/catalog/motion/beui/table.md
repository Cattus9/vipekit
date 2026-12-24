# Table

ID `beui:table` · React web · Content and data presentation

**Use when.** Scan and manipulate many records with stable columns.

**Fit and integration check.** Use virtualization when volume warrants it. Check keyboard, row identity, resizing, and accessible lookup at narrow widths.

## Registry and API snapshot

- Registry [table.json](https://beui.dev/r/table.json) · 20 files.
- Entry: `components/motion/table/index.tsx`. Selected exports: `Table`.
- Packages: `@tanstack/react-virtual`, `clsx`, `lucide-react`, `motion`, `tailwind-merge`.
- Registry dependencies: [theme.json](https://beui.dev/r/theme.json).
- **TableProps.** Required in declaration: `data`, `columns`. Selected optional props: `getRowId`, `selectable`, `selectedRowIds`, `defaultSelectedRowIds`, `onSelectionChange`, `sort`, `defaultSort`.
- Example: `<Table data={rows} columns={columns} getRowId={(row) => row.id} />`. Give rows stable IDs for selection across sorting.

Props list selected declarations from this snapshot, so check inherited attributes and compound parts in the official examples before integrating. Review incoming files, theme dependencies, and usage terms.

[Official docs](https://beui.dev/components/motion/table) · Registry snapshot checked 2026-12-15.
