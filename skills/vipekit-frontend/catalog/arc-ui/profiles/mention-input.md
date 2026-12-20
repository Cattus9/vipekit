# Mention input

ID `arc-ui:mention-input` · Special inputs · Free

**Search terms.** inputs, new, react mention input, at mention textarea, mentions autocomplete, tag people in comment, channel mention, slack style mentions, mention suggestions, textarea with mentions.

**Use case from Arc docs**

> Comment and reply boxes where people are tagged with @ and should be notified by id.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/mention-input.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### MentionInput

| Prop | Type | Default |
| --- | --- | --- |
| `value` | `MentionValue` | – |
| `defaultValue` | `MentionValue` | – |
| `onChange` | `(value: MentionValue) => void` | – |
| `people` | `MentionPerson[]` | – |
| `channels` | `MentionChannel[]` | – |
| `onMentionAdd` | `(mention: Mention) => void` | – |
| `onSubmit` | `(value: MentionValue) => void` | – |
| `submitOnEnter` | `boolean` | `false` |
| `placeholder` | `string` | – |
| `minRows` | `number` | `1` |
| `maxRows` | `number` | `8` |
| `placement` | `"auto" \| "top" \| "bottom"` | `"auto"` |
| `maxSuggestions` | `number` | `6` |
| `disabled` | `boolean` | – |
| `name` | `string` | – |
| `id` | `string` | – |
| `aria-label` | `string` | – |
| `aria-describedby` | `string` | – |
| `className` | `string` | – |

### MentionInputHandle

| Prop | Type | Default |
| --- | --- | --- |
| `focus` | `() => void` | – |
| `insert` | `(text: string) => void` | – |
| `openSuggestions` | `(kind: MentionKind) => void` | – |
| `clear` | `() => void` | – |
| `textarea` | `HTMLTextAreaElement \| null` | – |

### serializeMentions

| Prop | Type | Default |
| --- | --- | --- |
| `value` (required) | `MentionValue` | – |
| `format` | `(mention: Mention) => string` | – |

### mentionText

| Prop | Type | Default |
| --- | --- | --- |
| `kind` (required) | `MentionKind` | – |
| `label` (required) | `string` | – |

[Official preview](https://uiarc.dev/components/mention-input) · [Official API, examples, and accessibility](https://uiarc.dev/components/mention-input/markdown)
