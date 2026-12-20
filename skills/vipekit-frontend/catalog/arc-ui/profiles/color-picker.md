# Color picker

ID `arc-ui:color-picker` · Pickers · Free

**Search terms.** inputs, new, react color picker, hex color input, oklch color picker, hsl picker, eyedropper, color contrast checker, color swatches, alpha color picker.

**Use case from Arc docs**

> Theme editors and brand settings where users choose an exact color.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/color-picker.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json), [text-morph.json](https://uiarc.dev/r/text-morph.json).

## Documented props

### ColorPicker

| Prop | Type | Default |
| --- | --- | --- |
| `value` | `string` | – |
| `defaultValue` | `string` | `"#2F6BFF"` |
| `onValueChange` | `(hex: string) => void` | – |
| `background` | `string` | `"#FFFFFF"` |
| `label` | `string` | `"Color"` |
| `swatches` | `ColorSwatch[]` | – |
| `defaultSwatches` | `ColorSwatch[]` | – |
| `onSwatchesChange` | `(swatches: ColorSwatch[]) => void` | – |
| `maxSwatches` | `number` | `7` |
| `defaultFormat` | `"hex" \| "rgb" \| "hsl" \| "oklch"` | `"hex"` |
| `className` | `string` | – |

### parseColor

| Prop | Type | Default |
| --- | --- | --- |
| `input` (required) | `string` | – |
| `hue` | `number` | `0` |

### toHex

| Prop | Type | Default |
| --- | --- | --- |
| `hsva` (required) | `Hsva` | – |

[Official preview](https://uiarc.dev/components/color-picker) · [Official API, examples, and accessibility](https://uiarc.dev/components/color-picker/markdown)
