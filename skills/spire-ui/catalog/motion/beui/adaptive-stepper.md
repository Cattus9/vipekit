# Adaptive Stepper

ID `beui:adaptive-stepper` · React web · Forms and values

**Use when.** Change an integer or fixed-step quantity within known bounds.

**Fit and integration check.** Use for repeated small changes such as quantity. Check the step, limits and value announcement. Prefer direct input for a wide range.

## Registry and API snapshot

- Registry [adaptive-stepper.json](https://beui.dev/r/adaptive-stepper.json) · 6 files.
- Entry: `components/motion/adaptive-stepper.tsx`. Selected exports: `AdaptiveStepper`, `AdaptiveStepperDecrement`, `AdaptiveStepperValue`, `AdaptiveStepperIncrement`.
- Packages: `clsx`, `lucide-react`, `motion`, `tailwind-merge`.
- **AdaptiveStepperProps.** Required in declaration: `children`. Selected optional props: `value`, `defaultValue`, `onValueChange`, `min`, `max`, `step`, `disabled`.
- **AdaptiveStepperActionProps.** Selected optional props: `children`, `onClick`, `ref`.
- **AdaptiveStepperValueProps.** Selected optional props: `children`.

Props list selected declarations from this snapshot, so check inherited attributes and compound parts in the official examples before integrating. Review incoming files, theme dependencies, and usage terms.

[Official docs](https://beui.dev/components/motion/adaptive-stepper) · Registry snapshot checked 2026-12-15.
