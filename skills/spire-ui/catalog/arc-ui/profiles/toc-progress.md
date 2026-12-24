# Table of contents progress

ID `arc-ui:toc-progress` · Navigation · Pro

**Search terms.** navigation, scroll, motion, new, table of contents, toc, on this page, scroll spy, reading progress, scrollspy, article navigation, docs navigation, anchor links, section indicator, progress line, time left, reading time.

**Use case from Arc docs**

> A documentation page, guide or blog post long enough that readers jump between sections.

**Licensed registry.** `@uiarc-pro/toc-progress` via the [official Pro setup](https://uiarc.dev/docs/ai#pro-access).

**Packages.** motion, lucide-react.

## Documented props

### TocProgress

| Prop | Type | Default |
| --- | --- | --- |
| `items` (required) | `TocProgressItem[]` | – |
| `scrollContainer` | `RefObject<HTMLElement \| null> \| HTMLElement \| null` | – |
| `offset` | `number` | `96` |
| `activeId` | `string` | – |
| `onActiveChange` | `(id: string) => void` | – |
| `onNavigate` | `(id: string) => void` | – |
| `readingTime` | `number` | – |
| `title` | `string` | `"On this page"` |
| `showTimeLeft` | `boolean` | `true` |
| `label` | `string` | `"On this page"` |
| `className` | `string` | – |
| `style` | `CSSProperties` | – |

[Official preview](https://uiarc.dev/components/toc-progress) · [Official API, examples, and accessibility](https://uiarc.dev/components/toc-progress/markdown)
