# Share access

ID `arc-ui:share-access` · Overlays · Pro

**Search terms.** overlay, sharing, permissions, new, share, access, invite, email chips, roles, can edit, can view, link sharing, copy link, collaborators, google docs share, popover.

**Use case from Arc docs**

> A Share button on a document, board or project that controls who can open it and what…

**Licensed registry.** `@uiarc-pro/share-access` via the [official Pro setup](https://uiarc.dev/docs/ai#pro-access).

**Packages.** motion, lucide-react, @radix-ui/react-dropdown-menu.

## Documented props

### ShareAccess

| Prop | Type | Default |
| --- | --- | --- |
| `title` | `string` | `"Q3 launch plan"` |
| `members` | `readonly ShareAccessMember[]` | – |
| `defaultMembers` | `readonly ShareAccessMember[]` | `[]` |
| `onMembersChange` | `(members: ShareAccessMember[]) => void` | – |
| `access` | `"restricted" \| "link"` | – |
| `defaultAccess` | `"restricted" \| "link"` | `"restricted"` |
| `onAccessChange` | `(access: ShareGeneralAccess) => void` | – |
| `linkRole` | `"viewer" \| "commenter" \| "editor"` | – |
| `defaultLinkRole` | `ShareRole` | `"viewer"` |
| `onLinkRoleChange` | `(role: ShareRole) => void` | – |
| `directory` | `readonly ShareAccessContact[]` | `[]` |
| `link` | `string` | – |
| `selfId` | `string` | – |
| `defaultInviteRole` | `ShareRole` | `"editor"` |
| `onInvite` | `(people: ShareAccessContact[], role: ShareRole) => void \| Promise<void>` | – |
| `onCopyLink` | `(link: string) => void` | – |
| `onDone` | `() => void` | – |
| `className` | `string` | – |
| `style` | `CSSProperties` | – |

[Official preview](https://uiarc.dev/components/share-access) · [Official API, examples, and accessibility](https://uiarc.dev/components/share-access/markdown)
