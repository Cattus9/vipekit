# Action button

ID `arc-ui:action-button` · Buttons · Free

**Search terms.** action, toolbar, react action button, async button, submit button with success state, save button animation, loading to success button, cta button with arrow, publish button.

**Use case from Arc docs**

> A single async commit such as Save, Publish, or Submit where the result should appear on the…

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/action-button.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### ActionButton

| Prop | Type | Default |
| --- | --- | --- |
| `label` (required) | `string` | – |
| `onAction` (required) | `() => void \| Promise<void>` | – |
| `pendingLabel` | `string` | `"Saving"` |
| `successLabel` | `string` | `"Saved"` |
| `resetAfterMs` | `number` | `2400` |
| `onActionError` | `(error: unknown) => void` | – |
| `...props` | `ButtonHTMLAttributes<HTMLButtonElement>` | – |

[Official preview](https://uiarc.dev/components/action-button) · [Official API, examples, and accessibility](https://uiarc.dev/components/action-button/markdown)
