# Inline edit

ID `arc-ui:inline-edit` · Text fields · Free

**Search terms.** inline edit, rename, click to edit, react inline edit, editable text, inline editing, rename in place, optimistic save field.

**Use case from Arc docs**

> Titles and descriptions read far more often than edited, like a project name.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/inline-edit.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### InlineEdit

| Prop | Type | Default |
| --- | --- | --- |
| `value` (required) | `string` | – |
| `onSave` (required) | `(next: string) => void \| Promise<unknown>` | – |
| `label` (required) | `string` | – |
| `validate` | `(next: string) => string \| null \| undefined` | – |
| `placeholder` | `string` | `""` |
| `multiline` | `boolean` | `false` |
| `variant` | `"title" \| "body"` | `"title"` |
| `as` | `"span" \| "p" \| "h1" \| "h2" \| "h3"` | `"span"` |
| `className` | `string` | – |

[Official preview](https://uiarc.dev/components/inline-edit) · [Official API, examples, and accessibility](https://uiarc.dev/components/inline-edit/markdown)
