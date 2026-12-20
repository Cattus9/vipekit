# Elastic slider

ID `arc-ui:elastic-slider` · Sliders · Free

**Search terms.** inputs, new, elastic slider, rubber band slider, react slider, volume slider, slider with detents, stretchy slider, ios slider, animated range input.

**Use case from Arc docs**

> A single setting people drag to taste, such as volume, brightness, or opacity.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/elastic-slider.json`.

**Packages.** motion.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### ElasticSlider

| Prop | Type | Default |
| --- | --- | --- |
| `label` (required) | `string` | – |
| `value` | `number` | – |
| `defaultValue` | `number` | `min` |
| `onValueChange` | `(value: number) => void` | – |
| `onValueCommit` | `(value: number) => void` | – |
| `min` | `number` | `0` |
| `max` | `number` | `100` |
| `step` | `number` | `1` |
| `largeStep` | `number` | – |
| `marks` | `(number \| { value: number; label?: string })[]` | – |
| `format` | `(value: number) => string` | – |
| `showValue` | `boolean` | `true` |
| `startIcon` | `ReactNode` | – |
| `endIcon` | `ReactNode` | – |
| `name` | `string` | – |
| `disabled` | `boolean` | `false` |
| `className` | `string` | – |

[Official preview](https://uiarc.dev/components/elastic-slider) · [Official API, examples, and accessibility](https://uiarc.dev/components/elastic-slider/markdown)
