# Bookshelf

ID `beui:bookshelf` · React web · Content and data presentation

**Use when.** Browse a small collection where titles and covers are the content.

**Fit and integration check.** Use shelf motion as the focal treatment for a curated collection. Provide titles without requiring a 3D animation and test reduced motion.

## Registry and API snapshot

- Registry [bookshelf.json](https://beui.dev/r/bookshelf.json) · 8 files.
- Entry: `components/motion/bookshelf.tsx`. Selected exports: `Bookshelf`.
- Packages: `clsx`, `motion`, `tailwind-merge`.
- Registry dependencies: [theme.json](https://beui.dev/r/theme.json).
- **BookshelfProps.** Required in declaration: `books`. Selected optional props: `value`, `defaultValue`, `onValueChange`, `height`, `coverRatio`, `gap`, `openGap`.

Props list selected declarations from this snapshot, so check inherited attributes and compound parts in the official examples before integrating. Review incoming files, theme dependencies, and usage terms.

[Official docs](https://beui.dev/components/motion/bookshelf) · Registry snapshot checked 2026-12-15.
