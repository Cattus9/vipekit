# Presence stack

ID `arc-ui:presence-stack` · Avatars · Pro

**Search terms.** data, avatar, realtime, new, presence, avatars, avatar stack, facepile, who is here, online, collaboration, multiplayer, typing indicator, idle, status, join, leave, overflow, roster.

**Use case from Arc docs**

> A document, board or design file header that shows who is here right now.

**Licensed registry.** `@uiarc-pro/presence-stack` via the [official Pro setup](https://uiarc.dev/docs/ai#pro-access).

**Packages.** motion, @radix-ui/react-popover.

## Documented props

### PresenceStack

| Prop | Type | Default |
| --- | --- | --- |
| `people` (required) | `readonly PresencePerson[]` | – |
| `max` | `number` | `4` |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` |
| `align` | `"start" \| "end"` | `"start"` |
| `selfId` | `string` | – |
| `label` | `string` | `"People here now"` |
| `heading` | `string` | `"Here now"` |
| `open` | `boolean` | – |
| `defaultOpen` | `boolean` | `false` |
| `onOpenChange` | `(open: boolean) => void` | – |
| `onPersonSelect` | `(person: PresencePerson) => void` | – |
| `announce` | `boolean` | `true` |
| `className` | `string` | – |
| `style` | `CSSProperties` | – |

[Official preview](https://uiarc.dev/components/presence-stack) · [Official API, examples, and accessibility](https://uiarc.dev/components/presence-stack/markdown)
