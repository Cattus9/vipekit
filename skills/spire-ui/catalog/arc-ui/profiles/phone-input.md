# Phone input

ID `arc-ui:phone-input` · Special inputs · Free

**Search terms.** inputs, new, react phone input, phone number field, country code picker, international phone input, e164 phone, phone number formatting, tel input with flag.

**Use case from Arc docs**

> Sign up, checkout, and contact forms that need a phone number in E.164.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/phone-input.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### PhoneInput

| Prop | Type | Default |
| --- | --- | --- |
| `label` (required) | `string` | – |
| `hideLabel` | `boolean` | `false` |
| `value` | `string` | – |
| `defaultValue` | `string` | – |
| `onValueChange` | `(value: string, details: PhoneInputDetails) => void` | – |
| `country` | `string` | – |
| `defaultCountry` | `string` | `"US"` |
| `onCountryChange` | `(iso: string) => void` | – |
| `countries` | `string[]` | – |
| `preferredCountries` | `string[]` | `["US", "CA", "GB"]` |
| `description` | `string` | – |
| `error` | `string` | – |
| `validate` | `boolean` | `true` |
| `disabled` | `boolean` | `false` |
| `required` | `boolean` | – |
| `name` | `string` | – |
| `id` | `string` | – |
| `className` | `string` | – |
| `onBlur` | `(event: FocusEvent<HTMLInputElement>) => void` | – |
| `ref` | `Ref<HTMLInputElement>` | – |

### parsePhoneNumber / formatPhoneNumber / formatNational

| Prop | Type | Default |
| --- | --- | --- |
| `input` (required) | `string` | – |
| `e164` (required) | `string` | – |
| `entry, digits` (required) | `PhoneCountry, string` | – |

[Official preview](https://uiarc.dev/components/phone-input) · [Official API, examples, and accessibility](https://uiarc.dev/components/phone-input/markdown)
