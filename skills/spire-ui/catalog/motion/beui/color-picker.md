# Color Picker

ID `beui:color-picker` · React web · Forms and values

**Use when.** Edit a custom color with hue, opacity, text fields or presets.

**Fit and integration check.** Use for precise color editing. Use swatches for a finite palette and verify text input, keyboard and eyedropper fallback.

## Registry and API snapshot

- Registry [color-picker.json](https://beui.dev/r/color-picker.json) · 9 files.
- Entry: `components/motion/color-picker.tsx`. Selected exports: `ColorPicker`, `ColorPickerArea`, `ColorPickerHue`, `ColorPickerAlpha`, `ColorPickerSwatch`, `ColorPickerHexInput`, `ColorPickerChannels`, `ColorPickerEyeDropper`.
- Packages: `clsx`, `lucide-react`, `motion`, `tailwind-merge`.
- Registry dependencies: [theme.json](https://beui.dev/r/theme.json).
- **ColorPickerProps.** Selected optional props: `value`, `defaultValue`, `onValueChange`, `onValueCommit`, `alpha`, `name`, `open`.
- **ColorPickerAreaProps.** Selected optional props: `label`.
- **ColorPickerHueProps.** Selected optional props: `label`.

Props list selected declarations from this snapshot, so check inherited attributes and compound parts in the official examples before integrating. Review incoming files, theme dependencies, and usage terms.

[Official docs](https://beui.dev/components/motion/color-picker) · Registry snapshot checked 2026-12-15.
