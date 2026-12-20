# Password field

ID `arc-ui:password-field` · Text fields · Free

**Search terms.** field, security, react password input, show hide password, password toggle, password field with eye icon, login password field.

**Use case from Arc docs**

> Sign in forms and password confirmation fields.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/password-field.json`.

**Packages.** motion.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### PasswordField

| Prop | Type | Default |
| --- | --- | --- |
| `label` (required) | `string` | – |
| `description` | `string` | – |
| `messages` | `Partial<{ showPassword: string; hidePassword: string }>` | `{ showPassword: "Show password", hidePassword: "Hide password" }` |
| `...props` | `Omit<InputHTMLAttributes<HTMLInputElement>, "type">` | – |

[Official preview](https://uiarc.dev/components/password-field) · [Official API, examples, and accessibility](https://uiarc.dev/components/password-field/markdown)
