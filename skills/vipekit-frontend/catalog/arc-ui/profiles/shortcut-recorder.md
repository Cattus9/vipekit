# Shortcut recorder

ID `arc-ui:shortcut-recorder` · Special inputs · Free

**Search terms.** inputs, new, react shortcut recorder, keyboard shortcut input, hotkey recorder, keybinding editor, kbd component, keyboard shortcuts cheatsheet, record hotkey.

**Use case from Arc docs**

> Settings pages where people remap keyboard shortcuts.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/shortcut-recorder.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### ShortcutRecorder

| Prop | Type | Default |
| --- | --- | --- |
| `label` (required) | `string` | – |
| `hideLabel` | `boolean` | `false` |
| `value` | `string \| null` | – |
| `defaultValue` | `string \| null` | `null` |
| `onValueChange` | `(value: string \| null, details: { replaced?: ShortcutBinding }) => void` | – |
| `resetValue` | `string \| null` | – |
| `bindings` | `ShortcutBinding[]` | `[]` |
| `warnReserved` | `boolean` | `true` |
| `requireModifier` | `boolean` | `true` |
| `platform` | `"mac" \| "other"` | – |
| `placeholder` | `string` | `"Record shortcut"` |
| `description` | `string` | – |
| `disabled` | `boolean` | `false` |
| `id` | `string` | – |
| `className` | `string` | – |

### ShortcutList

| Prop | Type | Default |
| --- | --- | --- |
| `groups` (required) | `ShortcutListGroup[]` | – |
| `label` | `string` | `"Keyboard shortcuts"` |
| `searchable` | `boolean` | `true` |
| `searchPlaceholder` | `string` | `"Search shortcuts"` |
| `highlightPressed` | `boolean` | `true` |
| `platform` | `"mac" \| "other"` | – |
| `className` | `string` | – |

### ShortcutKeys

| Prop | Type | Default |
| --- | --- | --- |
| `shortcut` (required) | `string` | – |
| `platform` | `"mac" \| "other"` | – |
| `pressed` | `ReadonlySet<string>` | – |
| `size` | `"sm" \| "md"` | `"md"` |
| `className` | `string` | – |

### ShortcutKbd

| Prop | Type | Default |
| --- | --- | --- |
| `children` (required) | `ReactNode` | – |
| `pressed` | `boolean` | `false` |
| `size` | `"sm" \| "md"` | `"md"` |
| `...props` | `HTMLAttributes<HTMLElement>` | – |

### matchesShortcut / formatShortcut / usePlatform / usePressedKeys

| Prop | Type | Default |
| --- | --- | --- |
| `event, shortcut, platform` (required) | `KeyboardEvent, string, Platform` | – |
| `shortcut, platform` (required) | `string, Platform` | – |
| `override` | `Platform` | – |
| `enabled` | `boolean` | `true` |

[Official preview](https://uiarc.dev/components/shortcut-recorder) · [Official API, examples, and accessibility](https://uiarc.dev/components/shortcut-recorder/markdown)
