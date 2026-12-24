# Animated Alert

ID `beui:alert` · React web · Actions and feedback

**Use when.** Show persistent feedback or a problem near the affected work.

**Fit and integration check.** Use a clear message and recovery action for errors. Prefer a toast for transient confirmation that needs no follow-up.

## Registry and API snapshot

- Registry [alert.json](https://beui.dev/r/alert.json) · 5 files.
- Entry: `components/motion/alert.tsx`. Selected exports: `Alert`, `AlertIcon`, `AlertContent`, `AlertTitle`, `AlertDescription`, `AlertAction`, `AlertClose`.
- Packages: `clsx`, `lucide-react`, `motion`, `tailwind-merge`.
- **AlertProps.** Selected optional props: `variant`, `open`, `defaultOpen`, `onOpenChange`, `returnFocusRef`, `contentClassName`, `role`.

Props list selected declarations from this snapshot, so check inherited attributes and compound parts in the official examples before integrating. Review incoming files, theme dependencies, and usage terms.

[Official docs](https://beui.dev/components/motion/alert) · Registry snapshot checked 2026-12-15.
