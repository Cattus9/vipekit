# Slider

ID `arc-ui:slider` · Sliders · Free

**Search terms.** slider, range, input, react slider, range slider, dual thumb slider, price range slider, slider with marks, animated slider.

**Use case from Arc docs**

> Approximate values like volume, opacity, or a price range.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/slider.json`.

**Packages.** motion.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### Slider

| Prop | Type | Default |
| --- | --- | --- |
| `label` (required) | `string` | – |
| `value` | `number \| [number, number]` | – |
| `defaultValue` | `number \| [number, number]` | – |
| `onValueChange` | `(value: T) => void` | – |
| `onValueCommit` | `(value: T) => void` | – |
| `min` | `number` | `0` |
| `max` | `number` | `100` |
| `step` | `number` | `1` |
| `largeStep` | `number` | `a tenth of the range` |
| `marks` | `(number \| { value: number; label?: string })[]` | – |
| `minStepsBetweenThumbs` | `number` | `0` |
| `format` | `(value: number) => string` | – |
| `showValue` | `boolean` | `true` |
| `thumbLabels` | `[string, string]` | – |
| `start` | `ReactNode` | – |
| `end` | `ReactNode` | – |
| `name` | `string` | – |
| `disabled` | `boolean` | – |
| `className` | `string` | – |

[Official preview](https://uiarc.dev/components/slider) · [Official API, examples, and accessibility](https://uiarc.dev/components/slider/markdown)
