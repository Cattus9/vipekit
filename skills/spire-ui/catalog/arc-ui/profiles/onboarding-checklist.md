# Onboarding checklist

ID `arc-ui:onboarding-checklist` · Progress · Free

**Search terms.** onboarding, checklist, getting started, react onboarding checklist, getting started checklist, setup checklist, user onboarding, progress checklist, task list onboarding.

**Use case from Arc docs**

> A one-time getting-started card with three to eight loosely ordered steps.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/onboarding-checklist.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### OnboardingChecklist

| Prop | Type | Default |
| --- | --- | --- |
| `title` (required) | `string` | – |
| `steps` (required) | `{ id: string; title: string; description?: string; actionLabel?: string; onAction?: () => void \| Promise<void> }[]` | – |
| `doneTitle` | `string` | `"You’re all set"` |
| `defaultCompleted` | `string[]` | `[]` |
| `onCompletedChange` | `(completed: string[]) => void` | – |
| `defaultHidden` | `boolean` | `false` |
| `onHiddenChange` | `(hidden: boolean) => void` | – |
| `className` | `string` | – |

[Official preview](https://uiarc.dev/components/onboarding-checklist) · [Official API, examples, and accessibility](https://uiarc.dev/components/onboarding-checklist/markdown)
