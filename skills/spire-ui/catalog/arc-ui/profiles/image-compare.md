# Image compare

ID `arc-ui:image-compare` · Media · Free

**Search terms.** before after, comparison, image, react image compare, before after slider, image comparison slider, compare images, photo diff slider.

**Use case from Arc docs**

> Before and after visuals such as photo edits, redesigns, or cleanup results.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/image-compare.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### ImageCompare

| Prop | Type | Default |
| --- | --- | --- |
| `before` (required) | `ReactNode` | – |
| `after` (required) | `ReactNode` | – |
| `position` | `number` | – |
| `defaultPosition` | `number` | `50` |
| `onPositionChange` | `(position: number) => void` | – |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` |
| `labels` | `[string, string] \| false` | `["Before", "After"]` |
| `label` | `string` | `"Before and after"` |
| `aspectRatio` | `string` | `"3 / 2"` |
| `className` | `string` | – |

[Official preview](https://uiarc.dev/components/image-compare) · [Official API, examples, and accessibility](https://uiarc.dev/components/image-compare/markdown)
