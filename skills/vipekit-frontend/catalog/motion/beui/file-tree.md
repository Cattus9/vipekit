# File Tree

ID `beui:file-tree` · React web · Navigation and wayfinding

**Use when.** Browse nested files, folders or resources.

**Fit and integration check.** Keyboard navigation and expand state matter more than the branch animation. Check long names and distinguish selection from expansion.

## Registry and API snapshot

- Registry [file-tree.json](https://beui.dev/r/file-tree.json) · 5 files.
- Entry: `components/motion/file-tree.tsx`. Selected exports: `FileTreeFolder`, `FileTreeFile`, `FileTree`.
- Packages: `clsx`, `lucide-react`, `motion`, `tailwind-merge`.
- **FileTreeProps.** Required in declaration: `children`. Selected optional props: `value`, `defaultValue`, `onValueChange`, `expandedIds`, `defaultExpandedIds`, `onExpandedChange`, `ariaLabel`.
- **FileTreeFolderProps.** Required in declaration: `value`, `name`. Selected optional props: `icon`, `disabled`, `children`.
- **FileTreeFileProps.** Required in declaration: `value`, `name`. Selected optional props: `icon`, `disabled`.

Props list selected declarations from this snapshot, so check inherited attributes and compound parts in the official examples before integrating. Review incoming files, theme dependencies, and usage terms.

[Official docs](https://beui.dev/components/motion/file-tree) · Registry snapshot checked 2026-12-15.
