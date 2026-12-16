# AutoSkeleton

ID `ascii-reveal:auto-skeleton` · React web · Loading

Measure a placeholder component and show its shell with ASCII bars in the positions of text and media. Useful for cards whose shape depends on layout. Prefer manual Skeleton for a predictable bar or avatar.

```tsx
import { AutoSkeleton } from "ascii-reveal/auto";

<AutoSkeleton animate={false}>
  <ProfileCard user={placeholderUser} />
</AutoSkeleton>;
```

Use the GitHub snapshot linked in the [index](README.md) for this import. Standard div attributes such as `className` and `style` also apply.

| Prop | Type | Default | Purpose |
| --- | --- | --- | --- |
| `children` | `ReactNode` | required | Component to measure with placeholder data. |
| `variant` | `"dither" \| "scan" \| "braille" \| "terminal"` | `"dither"` | Glyph style. |
| `seed` | `number` | `1` | Deterministic glyph seed. |
| `animate` | `boolean` | `true` | Enable shimmer. |
| `measure` | `MeasureOptions` | unset | Configure text and block measurement. |
| `onMeasure` | `(layout: SkeletonLayout, code: string) => void` | unset | Receive geometry and a serialized layout attribute when measurement changes. |
| `copy` | `boolean` | off | Expose the layout-copy helper. Use during development. |
| `layout` | `string \| SkeletonLayout` | unset | Seed markup with saved geometry, including during server render. |

`measure.textHeight` is a font-size ratio (default `0.82`); `measure.minBlock` is a width threshold in pixels (default `6`). The underlying measurement API also accepts `mark?: boolean`, but AutoSkeleton sets it to `true` internally. On descendant elements, `data-skeleton="ignore"` skips measurement, `"block"` measures one block, and `"text"` measures text lines.

Use genuine loading state and verify layout at different widths, especially when copying a saved layout from one viewport.

[Official Skeleton docs](https://quanhoangindex.github.io/ascii-reveal/#/components/skeleton) · [Pinned AutoSkeleton source](https://github.com/quanhoangindex/ascii-reveal/blob/ef5e1856c1a8578c67fa9704d9467e6c63d1a841/src/auto.tsx) · [Measurement options](https://github.com/quanhoangindex/ascii-reveal/blob/ef5e1856c1a8578c67fa9704d9467e6c63d1a841/src/core/skeleton-measure.ts)
