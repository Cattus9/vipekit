# Radio group

ID `arc-ui:radio-group` · Toggles · Free

**Search terms.** field, choice, react radio group, radio buttons, radio cards, plan picker, animated radio, radio with description.

**Use case from Arc docs**

> Two to six mutually exclusive options that need descriptions, such as plans.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/radio-group.json`.

**Packages.** motion.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### RadioGroup

| Prop | Type | Default |
| --- | --- | --- |
| `label` (required) | `string` | – |
| `options` (required) | `{ value: string; label: string; description?: string }[]` | – |
| `value` (required) | `string` | – |
| `onValueChange` (required) | `(value: string) => void` | – |
| `name` | `string` | – |

[Official preview](https://uiarc.dev/components/radio-group) · [Official API, examples, and accessibility](https://uiarc.dev/components/radio-group/markdown)
