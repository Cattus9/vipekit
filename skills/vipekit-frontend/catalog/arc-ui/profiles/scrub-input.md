# Scrub input

ID `arc-ui:scrub-input` · Special inputs · Free

**Search terms.** inputs, new, react scrub input, drag to change number, scrubbable number field, inspector input, figma number input, math expression input, unit input.

**Use case from Arc docs**

> Position, size, rotation, and opacity fields in an inspector panel.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/scrub-input.json`.

**Packages.** motion.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### ScrubInput

| Prop | Type | Default |
| --- | --- | --- |
| `label` (required) | `ReactNode` | – |
| `value` | `number` | – |
| `defaultValue` | `number` | `0` |
| `onValueChange` | `(value: number, details: ScrubInputChangeDetails) => void` | – |
| `onValueCommit` | `(value: number, details: ScrubInputChangeDetails) => void` | – |
| `min` | `number` | `-Infinity` |
| `max` | `number` | `Infinity` |
| `step` | `number` | `1` |
| `fineStep` | `number` | `step / 10` |
| `coarseStep` | `number` | `step * 10` |
| `precision` | `number` | – |
| `pixelsPerStep` | `number` | `2` |
| `wrap` | `boolean` | `false` |
| `unit` | `string` | – |
| `defaultUnit` | `string` | – |
| `units` | `readonly string[]` | – |
| `onUnitChange` | `(unit: string) => void` | – |
| `resetValue` | `number` | – |
| `track` | `boolean` | `true when min and max are set` |
| `size` | `"sm" \| "md"` | `"md"` |
| `pointerLock` | `boolean` | `true` |
| `className` | `string` | – |
| `...props` | `InputHTMLAttributes<HTMLInputElement>` | – |
| `ref` | `Ref<HTMLInputElement>` | – |

### evaluateScrubExpression

| Prop | Type | Default |
| --- | --- | --- |
| `text` (required) | `string` | – |
| `units` (required) | `readonly string[]` | – |

[Official preview](https://uiarc.dev/components/scrub-input) · [Official API, examples, and accessibility](https://uiarc.dev/components/scrub-input/markdown)
