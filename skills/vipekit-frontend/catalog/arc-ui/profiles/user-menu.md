# User menu

ID `arc-ui:user-menu` · Menus · Free

**Search terms.** motion, product, react user menu, account menu, avatar dropdown, profile menu, user menu with status, sign out menu, presence indicator.

**Use case from Arc docs**

> The single account entry point in an app top bar.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/user-menu.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### UserMenu

| Prop | Type | Default |
| --- | --- | --- |
| `user` (required) | `UserMenuUser` | – |
| `items` | `UserMenuItem[]` | `[]` |
| `showName` | `boolean` | `false` |
| `theme` | `"light" \| "dark" \| "system"` | – |
| `defaultTheme` | `"light" \| "dark" \| "system"` | `"system"` |
| `onThemeChange` | `(theme: ThemePreference) => void` | – |
| `showTheme` | `boolean` | `true` |
| `status` | `"available" \| "busy" \| "away"` | – |
| `defaultStatus` | `"available" \| "busy" \| "away"` | `"available"` |
| `onStatusChange` | `(status: UserStatus) => void` | – |
| `onSignOut` | `() => void \| Promise<unknown>` | – |
| `signOutKeys` | `string[]` | – |
| `open` | `boolean` | – |
| `defaultOpen` | `boolean` | `false` |
| `onOpenChange` | `(open: boolean) => void` | – |
| `align` | `"start" \| "center" \| "end"` | `"end"` |
| `portal` | `boolean` | `true` |
| `ref` | `Ref<HTMLButtonElement>` | – |
| `className` | `string` | – |

### PresenceDot

| Prop | Type | Default |
| --- | --- | --- |
| `status` (required) | `"available" \| "busy" \| "away" \| "offline"` | – |
| `className` | `string` | – |

[Official preview](https://uiarc.dev/components/user-menu) · [Official API, examples, and accessibility](https://uiarc.dev/components/user-menu/markdown)
