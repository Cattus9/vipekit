# Mega menu morph

ID `arc-ui:mega-menu-morph` · Navigation · Pro

**Search terms.** navigation, menu, motion, new, mega menu, site header, navigation bar, navbar, dropdown, morphing dropdown, shared layout, stripe menu, hover intent, safe triangle, menu aim, caret, accordion menu, mobile menu, marketing header.

**Use case from Arc docs**

> A marketing site header with product, solution, developer and company sections that each need a rich menu.

**Licensed registry.** `@uiarc-pro/mega-menu-morph` via the [official Pro setup](https://uiarc.dev/docs/ai#pro-access).

**Packages.** motion, lucide-react.

## Documented props

### MegaMenuMorph

| Prop | Type | Default |
| --- | --- | --- |
| `items` | `MegaMenuItem[]` | `megaMenuSampleItems` |
| `brand` | `{ name: string; mark?: ReactNode; href?: string }` | `Tally sample brand` |
| `actions` | `MegaMenuAction[]` | `Sign in and Start now` |
| `value` | `string \| null` | – |
| `defaultValue` | `string \| null` | `null` |
| `onValueChange` | `(value: string \| null) => void` | – |
| `current` | `string` | – |
| `openDelay` | `number` | `90` |
| `closeDelay` | `number` | `240` |
| `collapseBelow` | `number \| "auto"` | `"auto"` |
| `showSafeArea` | `boolean` | `false` |
| `onNavigate` | `(destination: MegaMenuDestination) => void` | – |
| `label` | `string` | `"Main"` |
| `className` | `string` | – |
| `style` | `CSSProperties` | – |

[Official preview](https://uiarc.dev/components/mega-menu-morph) · [Official API, examples, and accessibility](https://uiarc.dev/components/mega-menu-morph/markdown)
