# Scroll Animation

ID `beui:scroll-animation` · React web · Page, text and ambient motion

**Use when.** Add targeted scroll behavior or a reading cue.

**Fit and integration check.** Choose progress, reveal, parallax, scroll-to or smooth scrolling separately. Preserve anchor behavior and consult the reduced-motion mode.

## Registry and API snapshot

### Smooth Scroll

[Variant documentation](https://beui.dev/components/motion/scroll-animation/smooth-scroll)

- Registry [smooth-scroll.json](https://beui.dev/r/smooth-scroll.json) · 1 files.
- Entry: `components/motion/smooth-scroll.tsx`. Selected exports: `SmoothScroll`.
- Packages: `lenis`, `motion`.
- **SmoothScrollProps.** Required in declaration: `children`. Selected optional props: `root`, `lerp`, `duration`, `orientation`, `wheelMultiplier`, `touch`.

### Scroll Progress

[Variant documentation](https://beui.dev/components/motion/scroll-animation/scroll-progress)

- Registry [scroll-progress.json](https://beui.dev/r/scroll-progress.json) · 3 files.
- Entry: `components/motion/scroll-progress.tsx`. Selected exports: `ScrollProgress`.
- Packages: `clsx`, `lenis`, `motion`, `tailwind-merge`.
- **ScrollProgressBarProps.** Selected optional props: `variant`, `position`, `height`, `fixed`.
- **ScrollProgressCircleProps.** Required in declaration: `variant`. Selected optional props: `size`, `thickness`.
- **CommonProps.** Selected optional props: `progress`, `spring`.

### Parallax

[Variant documentation](https://beui.dev/components/motion/scroll-animation/parallax)

- Registry [parallax.json](https://beui.dev/r/parallax.json) · 2 files.
- Entry: `components/motion/parallax.tsx`. Selected exports: `Parallax`.
- Packages: `clsx`, `motion`, `tailwind-merge`.
- **ParallaxProps.** Required in declaration: `children`. Selected optional props: `speed`, `axis`, `container`, `spring`.

### Scroll To

[Variant documentation](https://beui.dev/components/motion/scroll-animation/scroll-to)

- Registry [scroll-to.json](https://beui.dev/r/scroll-to.json) · 3 files.
- Entry: `components/motion/scroll-to.tsx`. Selected exports: `ScrollTo`.
- Packages: `clsx`, `lenis`, `motion`, `tailwind-merge`.
- **ScrollToProps.** Required in declaration: `to`, `children`. Selected optional props: `offset`, `duration`.

### Scroll Reveal

[Variant documentation](https://beui.dev/components/motion/scroll-animation/scroll-reveal)

- Registry [scroll-reveal.json](https://beui.dev/r/scroll-reveal.json) · 3 files.
- Entry: `components/motion/scroll-reveal.tsx`. Selected exports: `ScrollReveal`.
- Packages: `clsx`, `motion`, `tailwind-merge`.
- **ScrollRevealProps.** Required in declaration: `children`. Selected optional props: `y`, `blur`, `duration`, `delay`, `once`, `amount`, `root`.

Props list selected declarations from this snapshot, so check inherited attributes and compound parts in the official examples before integrating. Review incoming files, theme dependencies, and usage terms.

[Official docs](https://beui.dev/components/motion/scroll-animation) · Registry snapshot checked 2026-12-15.
