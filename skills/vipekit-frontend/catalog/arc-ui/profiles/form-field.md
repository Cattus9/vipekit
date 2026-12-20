# Form field

ID `arc-ui:form-field` · Text fields · Free

**Search terms.** input, form, validation, new, form field, label, hint, helper text, error message, inline validation, character count, character limit, required, optional, aria-describedby, aria-invalid, sign up form, form control.

**Use case from Arc docs**

> Sign up, settings and checkout forms where fields need a label, a hint and validation that appears…

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/form-field.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### FormField

| Prop | Type | Default |
| --- | --- | --- |
| `label` (required) | `ReactNode` | – |
| `children` (required) | `ReactElement \| ((control: FormFieldControlProps) => ReactNode)` | – |
| `hint` | `ReactNode` | – |
| `error` | `ReactNode` | – |
| `success` | `ReactNode` | – |
| `required` | `boolean` | – |
| `optional` | `boolean` | – |
| `maxLength` | `number` | – |
| `count` | `number` | – |
| `id` | `string` | – |
| `disabled` | `boolean` | – |
| `...props` | `HTMLAttributes<HTMLDivElement>` | – |

[Official preview](https://uiarc.dev/components/form-field) · [Official API, examples, and accessibility](https://uiarc.dev/components/form-field/markdown)
