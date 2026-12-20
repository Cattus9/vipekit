# Icon morph

ID `arc-ui:icon-morph` · Buttons · Free

**Search terms.** actions, new, react icon morph, animated icon, hamburger to close, play pause morph, copy check icon, sun moon toggle icon, like heart animation, morphing svg icon.

**Use case from Arc docs**

> Icon buttons that toggle between two states, such as a hamburger menu or a play control.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/icon-morph.json`.

**Packages.** motion.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### IconMorph

| Prop | Type | Default |
| --- | --- | --- |
| `name` (required) | `"menu" \| "play" \| "plus" \| "copy" \| "theme" \| "chevron" \| "bell" \| "heart"` | – |
| `state` | `boolean` | `false` |
| `size` | `number` | `24` |
| `strokeWidth` | `number` | `1.75` |
| `...props` | `Omit<SVGProps<SVGSVGElement>, "ref" \| "children">` | – |

### ChevronIcon

| Prop | Type | Default |
| --- | --- | --- |
| `turn` | `number` | `180` |
| `pointing` | `"down" \| "right"` | `"down"` |

[Official preview](https://uiarc.dev/components/icon-morph) · [Official API, examples, and accessibility](https://uiarc.dev/components/icon-morph/markdown)
