# Action Swap

ID `beui:action-swap` · React web · Actions and feedback

**Use when.** Switch the label or icon of an action after real state changes.

**Fit and integration check.** Cascade, blur or roll can confirm a completed copy or save. Keep a stable accessible name and announce the outcome separately when needed.

## Registry and API snapshot

The three button exports accept `items` and support `value`, `defaultValue`, and `onValueChange` for selection. The standalone text and icon exports use `value` as the key for the transition and `children` as the content. Drive the displayed key from the app's result when the action can fail.

### Cascade

[Variant documentation](https://beui.dev/components/motion/action-swap/cascade)

- Registry [action-swap-cascade.json](https://beui.dev/r/action-swap-cascade.json) · 4 files.
- Entry: `components/motion/action-swap-cascade.tsx`. Selected exports: `ActionSwapCascadeButton`, `ActionSwapCascadeText`, `ActionSwapCascadeIcon`.
- Packages: `clsx`, `motion`, `tailwind-merge`.

### Blur

[Variant documentation](https://beui.dev/components/motion/action-swap/blur)

- Registry [action-swap-blur.json](https://beui.dev/r/action-swap-blur.json) · 4 files.
- Entry: `components/motion/action-swap-blur.tsx`. Selected exports: `ActionSwapBlurButton`, `ActionSwapBlurText`, `ActionSwapBlurIcon`.
- Packages: `clsx`, `motion`, `tailwind-merge`.

### Roll

[Variant documentation](https://beui.dev/components/motion/action-swap/roll)

- Registry [action-swap-roll.json](https://beui.dev/r/action-swap-roll.json) · 4 files.
- Entry: `components/motion/action-swap-roll.tsx`. Selected exports: `ActionSwapRollButton`, `ActionSwapRollText`, `ActionSwapRollIcon`.
- Packages: `clsx`, `motion`, `tailwind-merge`.

Props list selected declarations from this snapshot, so check inherited attributes and compound parts in the official examples before integrating. Review incoming files, theme dependencies, and usage terms.

[Official docs](https://beui.dev/components/motion/action-swap) · Registry snapshot checked 2026-12-15.
