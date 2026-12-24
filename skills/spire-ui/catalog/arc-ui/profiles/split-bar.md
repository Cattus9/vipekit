# Split bar

ID `arc-ui:split-bar` · Charts · Pro

**Search terms.** data, chart, motion, new, split bar, stacked bar, 100% bar, part to whole, share, proportion, percent, traffic sources, budget, storage bar, legend toggle, leader lines, segment, breakdown.

**Use case from Arc docs**

> A compact part to whole view that fits in a card row or a dashboard header.

**Licensed registry.** `@uiarc-pro/split-bar` via the [official Pro setup](https://uiarc.dev/docs/ai#pro-access).

**Packages.** motion.

## Documented props

### SplitBar

| Prop | Type | Default |
| --- | --- | --- |
| `segments` | `readonly SplitSegment[]` | – |
| `segments[].color` | `string` | – |
| `title` | `string` | – |
| `description` | `string` | – |
| `format` | `Intl.NumberFormatOptions` | – |
| `unit` | `string` | – |
| `totalLabel` | `string` | `"Total"` |
| `hidden` | `readonly string[]` | – |
| `defaultHidden` | `readonly string[]` | `[]` |
| `onHiddenChange` | `(hidden: string[]) => void` | – |
| `legend` | `boolean` | `true` |
| `locale` | `string` | `"en-US"` |
| `label` | `string` | – |
| `className` | `string` | – |
| `style` | `CSSProperties` | – |

[Official preview](https://uiarc.dev/components/split-bar) · [Official API, examples, and accessibility](https://uiarc.dev/components/split-bar/markdown)
