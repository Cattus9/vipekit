# Time picker

ID `arc-ui:time-picker` · Pickers · Free

**Search terms.** time, field, react time picker, time select, time input, meeting time picker, 12 hour time picker, time dropdown.

**Use case from Arc docs**

> Picking a time of day at a fixed interval, such as meetings or reminders.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/time-picker.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### TimePicker

| Prop | Type | Default |
| --- | --- | --- |
| `label` (required) | `string` | – |
| `value` | `string` | – |
| `defaultValue` | `string` | `"09:00"` |
| `onChange` | `(value: string) => void` | – |
| `description` | `string` | – |
| `placeholder` | `string` | `"Select a time"` |
| `minuteStep` | `1 \| 5 \| 10 \| 15 \| 30` | `15` |
| `format` | `"12h" \| "24h"` | `"12h"` |
| `disabled` | `boolean` | `false` |
| `className` | `string` | – |

[Official preview](https://uiarc.dev/components/time-picker) · [Official API, examples, and accessibility](https://uiarc.dev/components/time-picker/markdown)
