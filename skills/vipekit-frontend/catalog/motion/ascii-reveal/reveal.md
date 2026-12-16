# Reveal

ID `ascii-reveal:reveal` · React web · Motion

Decode text or media after a real loading state or introduce one focal visual. A technical or editorial hero can support the glyph texture. On a dashboard, scope the effect to meaningful results and keep navigation and routine controls stable.

```tsx
import { AsciiReveal, AsciiSkeleton } from "ascii-reveal";

<AsciiReveal loading={isLoading} revealOnMount={false}>
  {isLoading ? <AsciiSkeleton lines={3} /> : <Report data={data} />}
</AsciiReveal>;
```

All listed props are optional. Standard HTML attributes such as `className` and `style` also apply.

| Prop | Type | Default | Purpose |
| --- | --- | --- | --- |
| `children` | `ReactNode` | unset | Content under the wrapper. |
| `as` | `ElementType` | `"div"` | Wrapper element. |
| `preset` | `"decode" \| "dither" \| "terminal" \| "blueprint" \| Preset` | `"decode"` | Built-in or custom glyph treatment. |
| `speed` | `number` | `1` | Playback multiplier. |
| `duration` | `"fast" \| "cinematic"` | `"fast"` | Timing profile. Use fast for data and reserve cinematic for expressive scenes. |
| `origin` | `"center" \| "top-left" \| "pointer" \| { x: number; y: number }` | `"center"` | Start of the wave. Coordinates are viewport pixels. |
| `selector` | `string` | unset | Restrict animation to matching content. |
| `revealOnMount` | `boolean` | `true` | Run on client mount. |
| `revealOnHydrate` | `boolean` | `false` | Run on hydration of server markup. |
| `loading` | `boolean` | unset, idle | Scramble out while loading, then reveal the replacement when loading clears. |
| `shimmer` | `boolean` | `true` | Show the loading shimmer. |
| `lazy` | `boolean` | `true` | Wait until below-fold sections enter view. |
| `fallback` | `boolean` | `true` | Let slow devices finish the reveal early. |
| `onRevealComplete` | `() => void` | unset | Receive completion for the mount or loading reveal. |
| `ref` | `Ref<AsciiRevealHandle>` | unset | Access `element`, `reveal(options?)`, and `hide(options?)`. |

A custom `Preset` has `ramp`, `scramble`, `mode` (`ramp` or `random`), `color` (`mono`, `source`, or `accent`), `cells` (pixel sizes), and `tick` (milliseconds). Optional fields are `cursor` and `accentGlyphs`. Imperative `RunOptions` has optional `origin`, `within`, `speed`, `duration`, `preset`, and `instant` for hiding.

Mark descendants with `data-ascii="skip"` to keep them static, `"fade"` for a simpler transition, `"surface"` for a card treatment, or `"media"` for explicit glyph-grid rendering. Verify reduced motion, image readiness, and readable content during the real loading transition.

[Official docs](https://quanhoangindex.github.io/ascii-reveal/#/components/reveal) · [Pinned React source](https://github.com/quanhoangindex/ascii-reveal/blob/ef5e1856c1a8578c67fa9704d9467e6c63d1a841/src/react.tsx) · [Published types](https://unpkg.com/ascii-reveal@0.3.0/dist/index.d.ts)
