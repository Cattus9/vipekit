# Kbd

ID `arc-ui:kbd` · Avatars · Free

**Search terms.** data, keyboard, shortcut, new, kbd, key cap, keycap, hotkey, keybinding, command key, cmd, ctrl, modifier, accelerator.

**Use case from Arc docs**

> Showing the shortcut beside a menu item, command or button.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/kbd.json`.

## Documented props

### Kbd

| Prop | Type | Default |
| --- | --- | --- |
| `keys` | `string \| readonly string[]` | – |
| `children` | `ReactNode` | – |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` |
| `platform` | `"auto" \| "mac" \| "pc"` | `"auto"` |
| `listen` | `boolean` | `false` |
| `pressed` | `boolean` | `false` |
| `onTrigger` | `(event: KeyboardEvent) => void` | – |
| `className` | `string` | – |

### useKbdPlatform

| Prop | Type | Default |
| --- | --- | --- |
| `platform` | `"auto" \| "mac" \| "pc"` | `"auto"` |

[Official preview](https://uiarc.dev/components/kbd) · [Official API, examples, and accessibility](https://uiarc.dev/components/kbd/markdown)
