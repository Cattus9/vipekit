# Chat thread

ID `arc-ui:chat-thread` · Activity · Free

**Search terms.** data, new, react chat, chat thread, messaging ui, support chat widget, chat bubbles, read receipts, typing indicator, message reactions, chat composer with attachments.

**Use case from Arc docs**

> Customer support or in-app messaging with read receipts and typing state.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/chat-thread.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### ChatThread

| Prop | Type | Default |
| --- | --- | --- |
| `participants` (required) | `ChatParticipant[]` | – |
| `currentUserId` (required) | `string` | – |
| `messages` | `ChatMessage[]` | – |
| `defaultMessages` | `ChatMessage[]` | – |
| `typing` | `string[]` | `[]` |
| `readBy` | `Record<string, string>` | – |
| `onSend` | `(draft: ChatDraft) => void \| Promise<void>` | – |
| `onReact` | `(messageId: string, emoji: string) => void` | – |
| `onRetry` | `(messageId: string) => void` | – |
| `reactions` | `string[]` | `["👍", "❤️", "😂", "🎉", "👀", "🙏"]` |
| `placeholder` | `string` | `"Message"` |
| `composer` | `boolean` | `true` |
| `allowAttachments` | `boolean` | `true` |
| `accept` | `string` | – |
| `groupWindow` | `number` | `300000` |
| `locale` | `string` | `"en-US"` |
| `label` | `string` | `"Conversation"` |
| `labels` | `ChatThreadLabels` | – |
| `className` | `string` | – |

### ChatThreadHandle

| Prop | Type | Default |
| --- | --- | --- |
| `scrollToBottom` | `(smooth?: boolean) => void` | – |
| `focusComposer` | `() => void` | – |

### ChatComposer

| Prop | Type | Default |
| --- | --- | --- |
| `onSend` (required) | `(draft: ChatDraft) => void` | – |
| `placeholder` | `string` | `"Message"` |
| `allowAttachments` | `boolean` | `true` |
| `accept` | `string` | – |
| `disabled` | `boolean` | – |
| `labels` | `ChatComposerLabels` | – |
| `className` | `string` | – |

### ChatMessage

| Prop | Type | Default |
| --- | --- | --- |
| `id` (required) | `string` | – |
| `authorId` (required) | `string` | – |
| `text` | `string` | – |
| `createdAt` (required) | `Date \| string \| number` | – |
| `attachments` | `ChatAttachment[]` | – |
| `reactions` | `ChatReaction[]` | – |
| `status` | `"sending" \| "sent" \| "delivered" \| "read" \| "failed"` | – |

### formatBytes

| Prop | Type | Default |
| --- | --- | --- |
| `bytes` | `number` | `0` |

[Official preview](https://uiarc.dev/components/chat-thread) · [Official API, examples, and accessibility](https://uiarc.dev/components/chat-thread/markdown)
