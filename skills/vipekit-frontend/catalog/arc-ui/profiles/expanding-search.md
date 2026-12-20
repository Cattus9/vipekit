# Expanding search

ID `arc-ui:expanding-search` · Text fields · Free

**Search terms.** search, field, motion, react expanding search, search icon expand, animated search bar, header search, search with results dropdown, collapsible search.

**Use case from Arc docs**

> Header or toolbar search where a full field would crowd the layout.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/expanding-search.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### ExpandingSearch

| Prop | Type | Default |
| --- | --- | --- |
| `label` (required) | `string` | – |
| `items` (required) | `ExpandingSearchItem[]` | – |
| `suggestions` | `ExpandingSearchItem[]` | `[]` |
| `suggestionsLabel` | `string` | `"Recent"` |
| `placeholder` | `string` | – |
| `onSelect` | `(item: ExpandingSearchItem) => void` | – |
| `onExpandedChange` | `(expanded: boolean) => void` | – |
| `expandedWidth` | `number` | `360` |
| `maxResults` | `number` | `6` |
| `anchor` | `"start" \| "center" \| "end"` | `"end"` |
| `emptyHint` | `string` | `"Try a shorter word or check the spelling."` |
| `className` | `string` | – |

[Official preview](https://uiarc.dev/components/expanding-search) · [Official API, examples, and accessibility](https://uiarc.dev/components/expanding-search/markdown)
