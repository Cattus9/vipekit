# Comment thread

ID `arc-ui:comment-thread` · Activity · Free

**Search terms.** data, new, react comment thread, threaded comments, comment replies, resolve thread, mentions in comments, comment reactions, review comments component.

**Use case from Arc docs**

> Review threads on documents, designs, tickets, or pull requests.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/comment-thread.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### CommentThread

| Prop | Type | Default |
| --- | --- | --- |
| `comments` | `ThreadComment[]` | – |
| `defaultComments` | `ThreadComment[]` | `[]` |
| `onCommentsChange` | `(comments: ThreadComment[], event: CommentThreadEvent) => void` | – |
| `currentUser` (required) | `CommentAuthor` | – |
| `people` | `CommentAuthor[]` | – |
| `resolved` | `boolean` | – |
| `defaultResolved` | `boolean` | `false` |
| `onResolvedChange` | `(resolved: boolean) => void` | – |
| `title` | `ReactNode` | – |
| `reactions` | `string[]` | `["👍", "❤️", "🎉", "👀", "🚀", "✅"]` |
| `placeholder` | `string` | – |
| `maxDepth` | `number` | `2` |
| `nowLabel` | `string` | – |
| `labels` | `CommentThreadLabels` | – |
| `className` | `string` | – |
| `ref` | `Ref<HTMLElement>` | – |

### ThreadComment

| Prop | Type | Default |
| --- | --- | --- |
| `id` (required) | `string` | – |
| `author` (required) | `{ id: string; name: string; avatar?: string }` | – |
| `body` (required) | `string` | – |
| `createdAt` (required) | `string` | – |
| `edited` | `boolean` | – |
| `deleted` | `boolean` | – |
| `reactions` | `{ emoji: string; users: string[] }[]` | – |
| `replies` | `ThreadComment[]` | – |

[Official preview](https://uiarc.dev/components/comment-thread) · [Official API, examples, and accessibility](https://uiarc.dev/components/comment-thread/markdown)
