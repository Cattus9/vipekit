# Animated Pagination

ID `beui:pagination` · React web · Navigation and wayfinding

**Use when.** Navigate a stable sequence of result pages.

**Fit and integration check.** Sync the selected page with the data and URL when shareable. Verify first, last, and ellipsis behavior.

## Registry and API snapshot

- Registry [pagination.json](https://beui.dev/r/pagination.json) · 5 files.
- Entry: `components/motion/pagination.tsx`. Selected exports: `Pagination`.
- Packages: `clsx`, `lucide-react`, `motion`, `tailwind-merge`.
- **PaginationProps.** Required in declaration: `totalPages`. Selected optional props: `page`, `defaultPage`, `onPageChange`, `siblings`, `boundaries`, `jump`, `getHref`.

Props list selected declarations from this snapshot, so check inherited attributes and compound parts in the official examples before integrating. Review incoming files, theme dependencies, and usage terms.

[Official docs](https://beui.dev/components/motion/pagination) · Registry snapshot checked 2026-12-15.
