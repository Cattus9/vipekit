# Skeleton

ID `ascii-reveal:skeleton` · React web · Loading

Reserve space for text, images, or avatars during a real request. Use a stable shape that approximates the final content and turn off shimmer in long lists when it draws attention or adds cost. Use a measured AutoSkeleton when a complex card is hard to reproduce by hand.

```tsx
import { AsciiSkeleton } from "ascii-reveal";

<AsciiSkeleton lines={3} widths={["100%", "80%", "55%"]} animate={false} />;
```

All component-specific props are optional. Standard HTML attributes such as `className` and `style` also apply.

| Prop | Type | Default | Purpose |
| --- | --- | --- | --- |
| `variant` | `"dither" \| "scan" \| "braille" \| "terminal"` | `"dither"` | Shaded blocks, scan glyphs, Braille dots, or binary glyphs. |
| `lines` | `number` | `3` | Number of text lines. |
| `widths` | `(string \| number)[]` | Built-in widths | Per-line CSS lengths or pixel values. |
| `rows` | `number` | unset | Render a block with this many glyph rows. |
| `width` | `string \| number` | unset | Block width. Numbers are pixels. |
| `height` | `string \| number` | unset | Block height. Numbers are pixels. |
| `circle` | `boolean` | off | Use a circular block for an avatar. |
| `seed` | `number` | `1` | Vary the deterministic glyph pattern. |
| `animate` | `boolean` | `true` | Enable shimmer. |
| `as` | `ElementType` | `"span"` | Wrapper element. |
| `layout` | `string \| SkeletonLayout` | unset | Use measured geometry instead of `lines` and `rows`. GitHub snapshot only. |

The placeholder is decorative. Convey loading on the surrounding region as needed. Check placeholder dimensions and the content swap at narrow and wide widths.

[Official docs](https://quanhoangindex.github.io/ascii-reveal/#/components/skeleton) · [Pinned source](https://github.com/quanhoangindex/ascii-reveal/blob/ef5e1856c1a8578c67fa9704d9467e6c63d1a841/src/skeleton.tsx)
