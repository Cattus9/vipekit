# Hover card

ID `arc-ui:hover-card` · Overlays · Free

**Search terms.** preview, people, popover, react hover card, profile preview, user hover card, mention preview, link preview popup, radix hover card.

**Use case from Arc docs**

> Previews of people behind mentions, avatars, or author names.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/hover-card.json`.

**Packages.** @radix-ui/react-popover, motion.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### HoverCard

| Prop | Type | Default |
| --- | --- | --- |
| `children` (required) | `ReactElement` | – |
| `content` (required) | `ReactNode` | – |
| `side` | `"top" \| "bottom" \| "left" \| "right"` | `"bottom"` |
| `align` | `"start" \| "center" \| "end"` | `"start"` |
| `openDelay` | `number` | `500` |
| `closeDelay` | `number` | `140` |
| `className` | `string` | – |

### HoverCardProfile

| Prop | Type | Default |
| --- | --- | --- |
| `name` (required) | `string` | – |
| `role` | `string` | – |
| `avatar` | `string \| ReactNode` | – |
| `bio` | `string` | – |
| `stats` | `{ label: string; value: string \| number }[]` | `[]` |
| `meta` | `ReactNode` | – |

[Official preview](https://uiarc.dev/components/hover-card) · [Official API, examples, and accessibility](https://uiarc.dev/components/hover-card/markdown)
