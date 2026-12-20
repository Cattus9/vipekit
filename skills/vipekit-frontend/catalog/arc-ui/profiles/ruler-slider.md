# Ruler slider

ID `arc-ui:ruler-slider` · Sliders · Free

**Search terms.** inputs, new, ruler slider, tape measure input, height picker, weight picker, scrollable ruler, momentum slider, measurement input, react ruler picker.

**Use case from Arc docs**

> Onboarding and profile flows that ask for body measurements or goals.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/ruler-slider.json`.

**Packages.** motion.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### RulerSlider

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
| `majorEvery` | `number` | `10` |
| `spacing` | `number` | `10` |
| `format` | `(value: number) => string` | – |
| `unit` | `string` | – |
| `name` | `string` | – |
| `disabled` | `boolean` | `false` |
| `className` | `string` | – |

[Official preview](https://uiarc.dev/components/ruler-slider) · [Official API, examples, and accessibility](https://uiarc.dev/components/ruler-slider/markdown)
