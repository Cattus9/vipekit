# Reactions

ID `arc-ui:reactions` · Gestures · Free

**Search terms.** reactions, social, comments, react reactions, emoji reactions, reaction picker, like button with count, slack reactions, comment reactions.

**Use case from Arc docs**

> Lightweight acknowledgement on comments, posts, or release notes.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/reactions.json`.

**Packages.** @radix-ui/react-popover, motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### Reactions

| Prop | Type | Default |
| --- | --- | --- |
| `options` (required) | `ReactionOption[]` | – |
| `value` | `Reaction[]` | – |
| `defaultValue` | `Reaction[]` | `[]` |
| `onValueChange` | `(next: Reaction[], change: { id: string; reacted: boolean }) => void` | – |
| `label` | `string` | `"Reactions"` |
| `className` | `string` | – |

[Official preview](https://uiarc.dev/components/reactions) · [Official API, examples, and accessibility](https://uiarc.dev/components/reactions/markdown)
