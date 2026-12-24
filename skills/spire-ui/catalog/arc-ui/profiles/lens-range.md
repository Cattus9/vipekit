# Lens range

ID `arc-ui:lens-range` · Sliders · Pro

**Search terms.** input, slider, range, motion, new, range slider, dual slider, lens, magnify, fisheye, dock, ticks, presets, detents, snap, salary range, budget, value bubble, tooltip, min max.

**Use case from Arc docs**

> Setting a salary band, budget or price range against a few meaningful reference values.

**Licensed registry.** `@uiarc-pro/lens-range` via the [official Pro setup](https://uiarc.dev/docs/ai#pro-access).

## Documented props

### LensRange

| Prop | Type | Default |
| --- | --- | --- |
| `label` | `string` | `"Range"` |
| `value` | `[number, number]` | – |
| `defaultValue` | `[number, number]` | `the middle half` |
| `onValueChange` | `(value: [number, number]) => void` | – |
| `onValueCommit` | `(value: [number, number]) => void` | – |
| `min` | `number` | `0` |
| `max` | `number` | `100` |
| `step` | `number` | `1` |
| `largeStep` | `number` | `a tenth of the span` |
| `minStepsBetweenThumbs` | `number` | `0` |
| `presets` | `readonly { value: number; label: string }[]` | `[]` |
| `magnet` | `number` | `16` |
| `format` | `(value: number) => string` | – |
| `thumbLabels` | `[string, string]` | `['${label}, minimum', '${label}, maximum']` |
| `accent` | `string` | – |
| `name` | `string` | – |
| `disabled` | `boolean` | `false` |
| `className` | `string` | – |
| `style` | `CSSProperties` | – |

[Official preview](https://uiarc.dev/components/lens-range) · [Official API, examples, and accessibility](https://uiarc.dev/components/lens-range/markdown)
