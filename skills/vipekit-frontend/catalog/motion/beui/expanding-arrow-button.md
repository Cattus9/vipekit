# Animated CTA Buttons

ID `beui:expanding-arrow-button` · React web · Actions and feedback

**Use when.** Emphasize a CTA or add deliberate hold or slide confirmation.

**Fit and integration check.** Keep the arrow treatment for navigation with a visible label. For hold and slide, verify keyboard, cancellation and a non-gesture route to completion.

## Registry and API snapshot

### Expanding Arrow

[Variant documentation](https://beui.dev/components/motion/expanding-arrow-button/expanding-arrow)

- Registry [expanding-arrow-button.json](https://beui.dev/r/expanding-arrow-button.json) · 4 files.
- Entry: `components/motion/expanding-arrow-button.tsx`. Selected exports: `ExpandingArrowButton`.
- Packages: `clsx`, `motion`, `tailwind-merge`.
- **ExpandingArrowButtonProps.** Required in declaration: `children`. Selected optional props: `accentClassName`, `labelClassName`.

### Hold Action

[Variant documentation](https://beui.dev/components/motion/expanding-arrow-button/hold-action)

- Registry [hold-action-button.json](https://beui.dev/r/hold-action-button.json) · 5 files.
- Entry: `components/motion/hold-action-button.tsx`. Selected exports: `HoldActionButton`.
- Packages: `clsx`, `motion`, `tailwind-merge`.
- Registry dependencies: [theme.json](https://beui.dev/r/theme.json).
- **HoldActionButtonProps.** Required in declaration: `children`. Selected optional props: `type`, `holdingLabel`, `completeLabel`, `holdDuration`, `onHoldComplete`, `fillClassName`, `labelClassName`.

### Slide Action

[Variant documentation](https://beui.dev/components/motion/expanding-arrow-button/slide-action)

- Registry [slide-action-button.json](https://beui.dev/r/slide-action-button.json) · 5 files.
- Entry: `components/motion/slide-action-button.tsx`. Selected exports: `SlideActionButton`.
- Packages: `clsx`, `motion`, `tailwind-merge`.
- Registry dependencies: [theme.json](https://beui.dev/r/theme.json).
- **SlideActionButtonProps.** Required in declaration: `children`. Selected optional props: `completeLabel`, `threshold`, `resetDelay`, `onComplete`, `thumbClassName`, `fillClassName`.

Props list selected declarations from this snapshot, so check inherited attributes and compound parts in the official examples before integrating. Review incoming files, theme dependencies, and usage terms.

[Official docs](https://beui.dev/components/motion/expanding-arrow-button) · Registry snapshot checked 2026-12-15.
