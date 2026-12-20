# Expandable text

ID `arc-ui:expandable-text` · Expand · Free

**Search terms.** disclosure, text, motion, new, read more, show more, show less, truncate, line clamp, clamp, collapse text, expand text, see more, review, description, fade out text.

**Use case from Arc docs**

> A list of user reviews or comments where some entries are long.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/expandable-text.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### ExpandableText

| Prop | Type | Default |
| --- | --- | --- |
| `children` (required) | `ReactNode` | – |
| `lines` | `number` | `3` |
| `expanded` | `boolean` | – |
| `defaultExpanded` | `boolean` | `false` |
| `onExpandedChange` | `(expanded: boolean) => void` | – |
| `moreLabel` | `string` | `"Read more"` |
| `lessLabel` | `string` | `"Show less"` |
| `...props` | `HTMLAttributes<HTMLDivElement>` | – |

[Official preview](https://uiarc.dev/components/expandable-text) · [Official API, examples, and accessibility](https://uiarc.dev/components/expandable-text/markdown)
