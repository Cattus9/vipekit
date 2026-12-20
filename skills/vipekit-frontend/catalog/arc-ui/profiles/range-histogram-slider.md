# Range histogram slider

ID `arc-ui:range-histogram-slider` · Sliders · Free

**Search terms.** inputs, new, range slider with histogram, price range filter, airbnb price slider, dual thumb slider, histogram slider, react range slider, min max slider, distribution filter.

**Use case from Arc docs**

> Marketplace and search filters for price, size, or distance where the distribution guides the choice.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/range-histogram-slider.json`.

**Packages.** motion.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### RangeHistogramSlider

| Prop | Type | Default |
| --- | --- | --- |
| `label` (required) | `string` | – |
| `data` (required) | `number[]` | – |
| `value` | `[number, number]` | – |
| `defaultValue` | `[number, number]` | `[min, max]` |
| `onValueChange` | `(value: [number, number]) => void` | – |
| `onValueCommit` | `(value: [number, number]) => void` | – |
| `min` | `number` | – |
| `max` | `number` | – |
| `step` | `number` | `1` |
| `bins` | `number` | `32` |
| `snapToBins` | `boolean` | `true` |
| `minStepsBetweenThumbs` | `number` | `1` |
| `format` | `(value: number) => string` | – |
| `thumbLabels` | `[string, string]` | – |
| `name` | `string` | – |
| `disabled` | `boolean` | `false` |
| `className` | `string` | – |

### histogram

| Prop | Type | Default |
| --- | --- | --- |
| `(data, min, max, bins)` | `(number[], number, number, number) => number[]` | – |

[Official preview](https://uiarc.dev/components/range-histogram-slider) · [Official API, examples, and accessibility](https://uiarc.dev/components/range-histogram-slider/markdown)
