# Timeline

ID `arc-ui:timeline` · Activity · Free

**Search terms.** data, feed, activity, react timeline, activity feed, audit log, vertical timeline, event feed, changelog timeline.

**Use case from Arc docs**

> Project history, audit logs, and deploy streams where recency matters.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/timeline.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### Timeline

| Prop | Type | Default |
| --- | --- | --- |
| `events` (required) | `{ id: string; at: string \| number; actor?: string; title: string; meta?: string; detail?: ReactNode; avatar?: string; icon?: ReactNode; tone?: "neutral" \| "success" \| "danger" }[]` | – |
| `now` (required) | `number` | – |
| `label` (required) | `string` | – |
| `timeZone` | `string` | `"UTC"` |
| `locale` | `string` | `"en-US"` |
| `maxHeight` | `number \| string` | – |
| `scrollToNew` | `boolean` | `true` |
| `defaultExpanded` | `string[]` | `[]` |
| `headingLevel` | `2 \| 3 \| 4 \| 5 \| 6` | `3` |
| `className` | `string` | – |

[Official preview](https://uiarc.dev/components/timeline) · [Official API, examples, and accessibility](https://uiarc.dev/components/timeline/markdown)
