# Animated Avatar Group

ID `beui:avatar-group` · React web · Content and data presentation

**Use when.** Summarize a known set of members or collaborators.

**Fit and integration check.** Keep names and the hidden count reachable without hover alone. Avoid decorative people lists without real identities.

## Registry and API snapshot

- Registry [avatar-group.json](https://beui.dev/r/avatar-group.json) · 17 files.
- Entry: `components/motion/avatar-group.tsx`. Selected exports: `Avatar`, `AvatarGroup`.
- Packages: `@floating-ui/dom`, `clsx`, `motion`, `tailwind-merge`.
- Registry dependencies: [theme.json](https://beui.dev/r/theme.json).
- **AvatarGroupProps.** Required in declaration: `members`. Selected optional props: `max`, `size`, `expanded`, `defaultExpanded`, `onExpandedChange`, `label`.
- **AvatarProps.** Required in declaration: `name`. Selected optional props: `src`, `size`.

Props list selected declarations from this snapshot, so check inherited attributes and compound parts in the official examples before integrating. Review incoming files, theme dependencies, and usage terms.

[Official docs](https://beui.dev/components/motion/avatar-group) · Registry snapshot checked 2026-12-15.
