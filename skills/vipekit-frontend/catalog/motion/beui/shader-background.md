# Shader Background

ID `beui:shader-background` · React web · Page, text and ambient motion

**Use when.** Give a focal region a particular ambient texture or motion.

**Fit and integration check.** Choose a variant from the expected contrast, density and motion. Check text legibility, device cost and a stable background fallback.

## Registry and API snapshot

- Registry [shader-background.json](https://beui.dev/r/shader-background.json) · 2 files.
- Entry: `components/motion/shader-background.tsx`. Selected exports: `SHADER_BACKGROUND_VARIANTS`, `ShaderBackground`.
- Packages: `@paper-design/shaders-react`, `clsx`, `motion`, `tailwind-merge`.
- **ShaderBackgroundProps.** Choose a single `variant`, such as `dithering`, `waves`, or `static-mesh-gradient`. The allowed configuration depends on the chosen variant.

Props list selected declarations from this snapshot, so check inherited attributes and compound parts in the official examples before integrating. Review incoming files, theme dependencies, and usage terms.

[Official docs](https://beui.dev/components/motion/shader-background) · Registry snapshot checked 2026-12-15.
