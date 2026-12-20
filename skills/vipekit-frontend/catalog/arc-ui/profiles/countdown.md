# Countdown

ID `arc-ui:countdown` · Progress · Free

**Search terms.** feedback, new, react countdown, countdown timer, launch countdown, event timer, digit roll animation, deadline timer, time zone countdown.

**Use case from Arc docs**

> A launch page or event hero counting to a keynote.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/countdown.json`.

**Packages.** motion.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### Countdown

| Prop | Type | Default |
| --- | --- | --- |
| `target` (required) | `Date \| number \| string` | – |
| `timeZone` | `string` | – |
| `units` | `CountdownUnit[]` | `["days", "hours", "minutes", "seconds"]` |
| `variant` | `"large" \| "compact"` | `"large"` |
| `completeLabel` | `ReactNode` | `"Live now"` |
| `onComplete` | `() => void` | – |
| `label` | `string` | `"Time remaining"` |
| `clock` | `() => number` | `Date.now` |
| `ref` | `Ref<HTMLDivElement>` | – |
| `className` | `string` | – |

### toEpoch

| Prop | Type | Default |
| --- | --- | --- |
| `target` (required) | `Date \| number \| string` | – |
| `timeZone` | `string` | – |

[Official preview](https://uiarc.dev/components/countdown) · [Official API, examples, and accessibility](https://uiarc.dev/components/countdown/markdown)
