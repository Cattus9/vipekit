# Avatar group

ID `arc-ui:avatar-group` · Avatars · Free

**Search terms.** identity, people, react avatar group, avatar stack, overlapping avatars, team members avatars, avatar overflow count, collaborators list.

**Use case from Arc docs**

> Showing who owns or edits something in a header, card, or table cell.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/avatar-group.json`.

**Packages.** motion.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json), [avatar.json](https://uiarc.dev/r/avatar.json).

## Documented props

### AvatarGroup

| Prop | Type | Default |
| --- | --- | --- |
| `members` (required) | `{ name: string; src?: string; status?: "online" \| "offline" }[]` | – |
| `max` | `number` | `4` |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` |
| `label` | `string` | `"Team members"` |

[Official preview](https://uiarc.dev/components/avatar-group) · [Official API, examples, and accessibility](https://uiarc.dev/components/avatar-group/markdown)
