# Cookie consent

ID `arc-ui:cookie-consent` · Messages · Free

**Search terms.** feedback, new, react cookie consent, cookie banner, gdpr consent, cookie preferences, consent manager, privacy banner, tracking consent.

**Use case from Arc docs**

> Asking for cookie or tracking consent on a marketing site or app.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/cookie-consent.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json), [button.json](https://uiarc.dev/r/button.json), [switch.json](https://uiarc.dev/r/switch.json).

## Documented props

### CookieConsent

| Prop | Type | Default |
| --- | --- | --- |
| `categories` | `CookieCategory[]` | `defaultCookieCategories` |
| `value` | `CookieConsentValue \| null` | – |
| `defaultValue` | `CookieConsentValue \| null` | `null` |
| `onChange` | `(value: CookieConsentValue \| null, detail: { action: CookieConsentAction; updatedAt: Date }) => void` | – |
| `storageKey` | `string` | – |
| `version` | `string` | `"1"` |
| `preferencesOpen` | `boolean` | – |
| `defaultPreferencesOpen` | `boolean` | `false` |
| `onPreferencesOpenChange` | `(open: boolean) => void` | – |
| `policy` | `{ label: string; href?: string; onClick?: () => void }` | – |
| `position` | `"bottom" \| "bottom-left" \| "bottom-right"` | `"bottom"` |
| `strategy` | `"fixed" \| "absolute"` | `"fixed"` |
| `showReopenButton` | `boolean` | `true` |
| `reopenSide` | `"left" \| "right"` | – |
| `labels` | `Partial<CookieConsentLabels>` | – |
| `className` | `string` | – |
| `ref` | `Ref<CookieConsentHandle>` | – |

### readCookieConsent

| Prop | Type | Default |
| --- | --- | --- |
| `storageKey` (required) | `string` | – |
| `version` | `string` | `"1"` |

[Official preview](https://uiarc.dev/components/cookie-consent) · [Official API, examples, and accessibility](https://uiarc.dev/components/cookie-consent/markdown)
