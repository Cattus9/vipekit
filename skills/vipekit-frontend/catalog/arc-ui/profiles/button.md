# Button

ID `arc-ui:button` · Buttons · Free

**Search terms.** action, control, react button, animated button, loading button, button with spinner, button press animation, morphing button label, primary button.

**Use case from Arc docs**

> Any single action on a page, form, or dialog, such as Save, Continue, or Cancel.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/button.json`.

**Packages.** motion.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Visual and motion fit

Arc Button uses a short press response and animates its width when the label changes. Keep the label stable in dense rows so other content stays aligned. Use `ghost` for repeated low-priority commands, `secondary` for nearby alternatives, and `primary` for the action that commits the current task. Use `loading` when a real request is pending. For a simple state change, keep the control available and make the result visible in the affected item. Verify that keyboard focus is visible and label changes remain readable with reduced motion.

## Documented props

### Button

| Prop | Type | Default |
| --- | --- | --- |
| `variant` | `"primary" \| "secondary" \| "ghost" \| "danger"` | `"primary"` |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` |
| `loading` | `boolean` | `false` |
| `...props` | `ButtonHTMLAttributes<HTMLButtonElement>` | – |

[Official preview](https://uiarc.dev/components/button) · [Official API, examples, and accessibility](https://uiarc.dev/components/button/markdown)
