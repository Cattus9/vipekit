# Theme switcher

ID `arc-ui:theme-switch` · Buttons · Free

**Search terms.** theme, appearance, motion, react theme switch, dark mode toggle, light dark switch, theme toggle button, view transition theme, sun moon toggle.

**Use case from Arc docs**

> A single light and dark toggle in an app or marketing top bar.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/theme-switch.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json), [button.json](https://uiarc.dev/r/button.json).

## Documented props

### ThemeSwitch

| Prop | Type | Default |
| --- | --- | --- |
| `theme` (required) | `"light" \| "dark"` | – |
| `onThemeChange` (required) | `(next: Theme, variant: ThemeSwitchVariant, trigger: HTMLElement) => void` | – |
| `variant` | `"reveal" \| "eclipse" \| "split" \| "rise"` | `"reveal"` |
| `label` | `string` | – |
| `iconOnly` | `boolean` | `false` |

[Official preview](https://uiarc.dev/components/theme-switch) · [Official API, examples, and accessibility](https://uiarc.dev/components/theme-switch/markdown)
