# Rating

ID `arc-ui:rating` · Toggles · Free

**Search terms.** input, feedback, react star rating, rating component, half star rating, review stars, accessible rating, 5 star rating.

**Use case from Arc docs**

> Collecting a 1 to N score in reviews or feedback forms.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/rating.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### Rating

| Prop | Type | Default |
| --- | --- | --- |
| `label` (required) | `string` | – |
| `value` | `number` | – |
| `defaultValue` | `number` | `0` |
| `onChange` | `(value: number) => void` | – |
| `max` | `number` | `5` |
| `readOnly` | `boolean` | `false` |
| `disabled` | `boolean` | `false` |
| `description` | `string` | – |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` |
| `allowHalf` | `boolean` | `false` |
| `allowClear` | `boolean` | `true` |
| `showValue` | `boolean` | `true` |
| `valueLabels` | `readonly string[]` | – |
| `emptyLabel` | `string` | `"Not rated"` |
| `name` | `string` | – |
| `className` | `string` | – |

[Official preview](https://uiarc.dev/components/rating) · [Official API, examples, and accessibility](https://uiarc.dev/components/rating/markdown)
