# Rich text editor

ID `arc-ui:rich-text-editor` · Editors · Free

**Search terms.** inputs, new, react rich text editor, markdown editor, wysiwyg editor, slash command menu, floating formatting toolbar, contenteditable editor, notion style editor, lightweight text editor.

**Use case from Arc docs**

> Comments, notes, and posts where people expect markdown shortcuts and a selection toolbar.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/rich-text-editor.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### RichTextEditor

| Prop | Type | Default |
| --- | --- | --- |
| `value` | `string` | – |
| `defaultValue` | `string` | – |
| `defaultMarkdown` | `string` | – |
| `onChange` | `(value: RichTextValue) => void` | – |
| `onHistoryChange` | `(state: { canUndo: boolean; canRedo: boolean }) => void` | – |
| `placeholder` | `string` | `"Start writing"` |
| `blockHint` | `string` | `"Type / for blocks"` |
| `readOnly` | `boolean` | `false` |
| `autoFocus` | `boolean` | `false` |
| `aria-label` | `string` | `"Editor"` |
| `className` | `string` | – |
| `style` | `CSSProperties` | – |

### RichTextEditorHandle

| Prop | Type | Default |
| --- | --- | --- |
| `focus` | `() => void` | – |
| `getHTML` | `() => string` | – |
| `getMarkdown` | `() => string` | – |
| `getText` | `() => string` | – |
| `setHTML` | `(html: string) => void` | – |
| `setMarkdown` | `(markdown: string) => void` | – |
| `clear` | `() => void` | – |
| `undo` | `() => void` | – |
| `redo` | `() => void` | – |
| `element` | `HTMLDivElement \| null` | – |

### markdownToHtml

| Prop | Type | Default |
| --- | --- | --- |
| `markdown` (required) | `string` | – |

### htmlToMarkdown

| Prop | Type | Default |
| --- | --- | --- |
| `input` (required) | `string \| HTMLElement` | – |

### sanitizeHtml

| Prop | Type | Default |
| --- | --- | --- |
| `html` (required) | `string` | – |

### normalizeUrl

| Prop | Type | Default |
| --- | --- | --- |
| `input` (required) | `string` | – |

[Official preview](https://uiarc.dev/components/rich-text-editor) · [Official API, examples, and accessibility](https://uiarc.dev/components/rich-text-editor/markdown)
