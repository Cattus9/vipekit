# Aspect Ratio

ID `beui:aspect-ratio` · React web · Media and comparison

**Use when.** Keep media layout stable as its aspect ratio changes.

**Fit and integration check.** Set intrinsic dimensions and a deliberate crop. Use CSS aspect-ratio alone if no animated transition serves the interaction.

## Registry and API snapshot

- Registry [aspect-ratio.json](https://beui.dev/r/aspect-ratio.json) · 3 files.
- Entry: `components/motion/aspect-ratio.tsx`. Selected exports: `AspectRatio`, `AspectRatioImage`.
- Packages: `clsx`, `motion`, `tailwind-merge`.
- **AspectRatioProps.** Selected optional props: `children`, `ratio`, `animated`, `contentClassName`.
- **AspectRatioImageProps.** Required in declaration: `alt`, `width`, `height`.

Props list selected declarations from this snapshot, so check inherited attributes and compound parts in the official examples before integrating. Review incoming files, theme dependencies, and usage terms.

[Official docs](https://beui.dev/components/motion/aspect-ratio) · Registry snapshot checked 2026-12-15.
