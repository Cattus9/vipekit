# Animated Sidebar

ID `beui:animated-sidebar` · React web · Navigation and wayfinding

**Use when.** Navigate a multi-area app with nested destinations and compact states.

**Fit and integration check.** Use when repeated destinations earn a persistent shell. Test the icon rail labels and mobile sheet focus return.

## Registry and API snapshot

- Registry [animated-sidebar.json](https://beui.dev/r/animated-sidebar.json) · 15 files.
- Entry: `components/motion/animated-sidebar.tsx`. Selected exports: `AnimatedSidebarMenuSubButton`, `AnimatedSidebarMenuButton`, `AnimatedSidebarProvider`, `AnimatedSidebar`, `AnimatedSidebarTrigger`, `AnimatedSidebarClose`, `AnimatedSidebarRail`, `AnimatedSidebarInset`.
- Packages: `clsx`, `lucide-react`, `motion`, `tailwind-merge`.
- **AnimatedSidebarProps.** Selected optional props: `children`, `side`, `variant`, `collapsible`, `ariaLabel`, `panelClassName`.
- **AnimatedSidebarProviderProps.** Selected optional props: `open`, `defaultOpen`, `onOpenChange`, `openMobile`, `defaultOpenMobile`, `onOpenMobileChange`.
- **AnimatedSidebarMenuSubProps.** Required in declaration: `open`. Selected optional props: `children`.

Props list selected declarations from this snapshot, so check inherited attributes and compound parts in the official examples before integrating. Review incoming files, theme dependencies, and usage terms.

[Official docs](https://beui.dev/components/motion/animated-sidebar) · Registry snapshot checked 2026-12-15.
