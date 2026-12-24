# Emoji picker

ID `arc-ui:emoji-picker` · Pickers · Pro

**Search terms.** input, picker, emoji, new, emoji picker, emoji keyboard, smiley, emoticon, skin tone, recent emoji, frequently used, chat, composer, insert emoji, reaction picker.

**Use case from Arc docs**

> Message composers, comment boxes, and chat inputs.

**Licensed registry.** `@uiarc-pro/emoji-picker` via the [official Pro setup](https://uiarc.dev/docs/ai#pro-access).

**Packages.** motion, lucide-react.

## Documented props

### EmojiPicker

| Prop | Type | Default |
| --- | --- | --- |
| `onSelect` | `(selection: EmojiSelection, event: MouseEvent \| KeyboardEvent) => void` | – |
| `skinTone` | `0 \| 1 \| 2 \| 3 \| 4 \| 5` | – |
| `defaultSkinTone` | `0 \| 1 \| 2 \| 3 \| 4 \| 5` | – |
| `onSkinToneChange` | `(tone: SkinTone) => void` | – |
| `storageKey` | `string \| null` | `"arc-emoji-picker"` |
| `recentLimit` | `number` | `27` |
| `defaultRecent` | `string[]` | `18 popular emoji` |
| `columns` | `number` | – |
| `autoFocus` | `boolean` | `false` |
| `searchPlaceholder` | `string` | `"Search emoji"` |
| `label` | `string` | `"Emoji picker"` |
| `className` | `string` | – |
| `style` | `CSSProperties` | – |

[Official preview](https://uiarc.dev/components/emoji-picker) · [Official API, examples, and accessibility](https://uiarc.dev/components/emoji-picker/markdown)
