# Text Animation

ID `beui:text-animation` · React web · Page, text and ambient motion

**Use when.** Introduce a short title or signal one intentional state change.

**Fit and integration check.** Select a variant by reading cost and purpose. Keep the final text accessible and avoid using the effect on essential instructions or frequently read labels.

## Registry and API snapshot

### Text Scramble

[Variant documentation](https://beui.dev/components/motion/text-animation/text-scramble)

- Registry [text-scramble.json](https://beui.dev/r/text-scramble.json) · 2 files.
- Entry: `components/motion/text-scramble.tsx`. Selected exports: `TextScramble`.
- Packages: `clsx`, `motion`, `tailwind-merge`.
- **TextScrambleProps.** Required in declaration: `text`. Selected optional props: `duration`, `glyphs`.

### Chromatic Reveal

[Variant documentation](https://beui.dev/components/motion/text-animation/chromatic-reveal)

- Registry [chromatic-text-reveal.json](https://beui.dev/r/chromatic-text-reveal.json) · 3 files.
- Entry: `components/motion/chromatic-text-reveal.tsx`. Selected exports: `ChromaticTextReveal`.
- Packages: `clsx`, `motion`, `tailwind-merge`.
- **ChromaticTextRevealProps.** Required in declaration: `prefix`, `words`. Selected optional props: `colors`, `foregroundColor`, `duration`, `delay`, `pauseDuration`, `loop`, `startOnView`.

### Reveal

[Variant documentation](https://beui.dev/components/motion/text-animation/reveal)

- Registry [text-reveal.json](https://beui.dev/r/text-reveal.json) · 3 files.
- Entry: `components/motion/text-reveal.tsx`. Selected exports: `TextReveal`.
- Packages: `clsx`, `motion`, `tailwind-merge`.
- **TextRevealProps.** Required in declaration: `text`. Selected optional props: `as`, `split`, `stagger`, `delay`, `blur`, `yOffset`, `spring`.

### Shimmer

[Variant documentation](https://beui.dev/components/motion/text-animation/shimmer)

- Registry [text-shimmer.json](https://beui.dev/r/text-shimmer.json) · 3 files.
- Entry: `components/motion/text-shimmer.tsx`. Selected exports: `TextShimmer`.
- Packages: `clsx`, `tailwind-merge`.
- **TextShimmerProps.** Required in declaration: `children`. Selected optional props: `as`, `duration`.

### Cascade

[Variant documentation](https://beui.dev/components/motion/text-animation/cascade)

- Registry [text-cascade.json](https://beui.dev/r/text-cascade.json) · 4 files.
- Entry: `components/motion/text-cascade.tsx`. Selected exports: `TextCascade`.
- Packages: `clsx`, `motion`, `tailwind-merge`.
- **TextCascadeProps.** Required in declaration: `text`.

Props list selected declarations from this snapshot, so check inherited attributes and compound parts in the official examples before integrating. Review incoming files, theme dependencies, and usage terms.

[Official docs](https://beui.dev/components/motion/text-animation) · Registry snapshot checked 2026-12-15.
