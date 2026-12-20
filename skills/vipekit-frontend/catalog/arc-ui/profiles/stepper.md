# Stepper

ID `arc-ui:stepper` · Progress · Free

**Search terms.** motion, product, react stepper, step indicator, progress steps, wizard steps, checkout steps, vertical stepper, multi step progress.

**Use case from Arc docs**

> Showing position in a strict multi-step flow like checkout or account setup.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/stepper.json`.

**Packages.** motion.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### Stepper

| Prop | Type | Default |
| --- | --- | --- |
| `steps` (required) | `{ id: string; label: string; description?: string; error?: string }[]` | – |
| `current` (required) | `number` | – |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` |
| `onStepSelect` | `(index: number) => void` | – |
| `details` | `"all" \| "current"` | `"all"` |
| `compact` | `boolean` | `false` |
| `label` | `string` | `"Progress"` |
| `completeLabel` | `string` | `"All steps complete"` |
| `className` | `string` | – |

[Official preview](https://uiarc.dev/components/stepper) · [Official API, examples, and accessibility](https://uiarc.dev/components/stepper/markdown)
