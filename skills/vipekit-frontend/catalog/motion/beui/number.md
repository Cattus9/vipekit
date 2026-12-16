# Number Animation

ID `beui:number` · React web · Content and data presentation

**Use when.** Animate a real change or a deliberate first reveal of a number.

**Fit and integration check.** Use Digit Swap for changes, Ticker for rolling digits, and Animated Number for an entry count-up. Keep a readable final value and avoid invented KPI motion.

## Registry and API snapshot

### Digit Swap

[Variant documentation](https://beui.dev/components/motion/number/digit-swap)

- Registry [digit-swap.json](https://beui.dev/r/digit-swap.json) · 3 files.
- Entry: `components/motion/digit-swap.tsx`. Selected exports: `DigitSwap`.
- Packages: `clsx`, `motion`, `tailwind-merge`.
- **DigitSwapProps.** Required in declaration: `value`. Selected optional props: `animationKey`, `direction`, `duration`, `stagger`, `suffixLength`, `glyphClassName`, `suffixClassName`.

### Ticker

[Variant documentation](https://beui.dev/components/motion/number/ticker)

- Registry [number-ticker.json](https://beui.dev/r/number-ticker.json) · 4 files.
- Entry: `components/motion/number-ticker.tsx`. Selected exports: `NumberTicker`.
- Packages: `clsx`, `motion`, `tailwind-merge`.
- **NumberTickerProps.** Required in declaration: `value`. Selected optional props: `pad`, `decimals`, `duration`, `stagger`, `startOnView`, `prefix`, `suffix`.

### Animated

[Variant documentation](https://beui.dev/components/motion/number/animated)

- Registry [animated-number.json](https://beui.dev/r/animated-number.json) · 3 files.
- Entry: `components/motion/animated-number.tsx`. Selected exports: `AnimatedNumber`.
- Packages: `clsx`, `motion`, `tailwind-merge`.
- **AnimatedNumberProps.** Required in declaration: `value`. Selected optional props: `duration`, `format`, `startOnView`.

Props list selected declarations from this snapshot, so check inherited attributes and compound parts in the official examples before integrating. Review incoming files, theme dependencies, and usage terms.

[Official docs](https://beui.dev/components/motion/number) · Registry snapshot checked 2026-12-15.
