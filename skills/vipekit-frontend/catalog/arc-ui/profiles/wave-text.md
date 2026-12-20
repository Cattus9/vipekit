# Wave text

ID `arc-ui:wave-text` · Text effects · Free

**Search terms.** text, motion, new, wave text, hover text animation, bouncing letters, letter wave, springy text, text hover effect react, animated heading, wavy text.

**Use case from Arc docs**

> Section titles and hero headlines that should feel alive on hover.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/wave-text.json`.

**Packages.** motion.

## Documented props

### WaveText

| Prop | Type | Default |
| --- | --- | --- |
| `text` (required) | `string` | – |
| `as` | `"h1" \| "h2" \| "h3" \| "h4" \| "p" \| "span" \| "div"` | `"span"` |
| `variant` | `"wave" \| "bounce" \| "scatter"` | `"wave"` |
| `trigger` | `"hover" \| "in-view" \| "both" \| "manual"` | `"both"` |
| `amplitude` | `number` | `0.4` |
| `stagger` | `number` | `0.032` |
| `color` | `string` | `var(--accent)` |
| `ref` | `Ref<{ play: (from?: number) => void }>` | – |
| `className` | `string` | – |
| `style` | `CSSProperties` | – |

[Official preview](https://uiarc.dev/components/wave-text) · [Official API, examples, and accessibility](https://uiarc.dev/components/wave-text/markdown)
