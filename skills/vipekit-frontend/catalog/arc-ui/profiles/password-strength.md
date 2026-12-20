# Password strength

ID `arc-ui:password-strength` · Text fields · Free

**Search terms.** password, strength meter, validation, react password strength, password strength meter, password requirements checklist, new password field, password validation, signup password.

**Use case from Arc docs**

> Sign up and change password forms.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/password-strength.json`.

**Packages.** motion.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### PasswordStrength

| Prop | Type | Default |
| --- | --- | --- |
| `label` (required) | `string` | – |
| `value` | `string` | – |
| `defaultValue` | `string` | `""` |
| `onValueChange` | `(value: string, strength: PasswordStrengthResult) => void` | – |
| `rules` | `PasswordRule[]` | `defaultPasswordRules` |
| `error` | `string` | – |
| `revealed` | `boolean` | – |
| `onRevealedChange` | `(revealed: boolean) => void` | – |
| `messages` | `PasswordStrengthMessagesInput` | `defaultPasswordStrengthMessages` |
| `shortLength` | `number` | `8` |
| `countCharacters` | `(password: string) => number` | `countCodePoints` |
| `...props` | `Omit<InputHTMLAttributes<HTMLInputElement>, "type" \| "value" \| "defaultValue" \| "children">` | – |

[Official preview](https://uiarc.dev/components/password-strength) · [Official API, examples, and accessibility](https://uiarc.dev/components/password-strength/markdown)
