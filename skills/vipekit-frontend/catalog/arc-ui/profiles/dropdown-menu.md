# Dropdown menu

ID `arc-ui:dropdown-menu` · Menus · Free

**Search terms.** menu, action, react dropdown menu, actions menu, menu button, radix dropdown menu, animated dropdown, more actions menu, kebab menu.

**Use case from Arc docs**

> A list of commands behind a labelled button, such as Rename, Duplicate, and Delete.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/dropdown-menu.json`.

**Packages.** @radix-ui/react-dropdown-menu, motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Visual and motion fit

- **Use.** Group secondary commands on a record, such as Rename and Archive. Keep a frequent or central action visible beside the menu. Use a field control for a setting or a persistent filter value.
- **Style.** Keep the label stable across rows for alignment and give it row context in the accessible name when needed. Use a quiet trigger and a distinct overlay surface. Use `destructive` only for a command with destructive consequences. Keep item labels unique because Arc uses them as keys.
- **Motion.** The popup scales from its trigger and items fade in with a small stagger. The highlight glides for pointer interaction and updates immediately with the keyboard. Reduced motion keeps a short fade. Keep the row and nearby buttons steady while the menu moves.
- **Compose.** Use `onSelect` for implemented commands. If a command opens a confirmation dialog, let the menu dismiss and verify that dialog focus takes over without jumping back to the menu trigger. After cancellation or completion, restore focus to the trigger or another stable control if the row disappears. Check menu placement at the viewport edge, touch, and Escape.

## Documented props

### DropdownMenu

| Prop | Type | Default |
| --- | --- | --- |
| `label` (required) | `string` | – |
| `items` (required) | `DropdownItem[]` | – |
| `icon` | `ReactNode` | – |

`DropdownItem` includes `label`, with optional `onSelect`, `disabled`, `icon`, `destructive`, and `separatorBefore`.

[Official preview](https://uiarc.dev/components/dropdown-menu) · [Official API, examples, and accessibility](https://uiarc.dev/components/dropdown-menu/markdown)
