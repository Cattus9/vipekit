# Search field

ID `arc-ui:search-field` · Text fields · Free

**Search terms.** field, search, react search input, search field, search bar with clear button, filter input, list filter search.

**Use case from Arc docs**

> Filtering a visible list or table in place.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/search-field.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### SearchField

| Prop | Type | Default |
| --- | --- | --- |
| `label` (required) | `string` | – |
| `value` (required) | `string` | – |
| `onValueChange` (required) | `(value: string) => void` | – |
| `...props` | `Omit<InputHTMLAttributes<HTMLInputElement>, "type">` | – |

[Official preview](https://uiarc.dev/components/search-field) · [Official API, examples, and accessibility](https://uiarc.dev/components/search-field/markdown)
