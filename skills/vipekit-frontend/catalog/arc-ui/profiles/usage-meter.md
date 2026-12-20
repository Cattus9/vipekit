# Usage meter

ID `arc-ui:usage-meter` · Progress · Free

**Search terms.** meter, usage, storage, react usage meter, storage usage bar, quota meter, plan limit indicator, segmented progress bar, billing usage.

**Use case from Arc docs**

> Quota against a fixed allowance, such as storage, seats, or API calls.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/usage-meter.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### UsageMeter

| Prop | Type | Default |
| --- | --- | --- |
| `label` (required) | `string` | – |
| `segments` (required) | `{ id: string; label: string; value: number }[]` | – |
| `limit` (required) | `number` | – |
| `unit` | `string` | `""` |
| `decimals` | `number` | `1` |
| `freeLabel` | `string` | `"Free"` |
| `overLabel` | `string` | `"Over limit"` |
| `warnAt` | `number` | `0.9` |

[Official preview](https://uiarc.dev/components/usage-meter) · [Official API, examples, and accessibility](https://uiarc.dev/components/usage-meter/markdown)
