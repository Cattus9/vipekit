# Carousel

ID `arc-ui:carousel` · Media · Free

**Search terms.** carousel, slider, gallery, react carousel, image slider, swipe carousel, autoplay carousel, accessible carousel, slideshow component.

**Use case from Arc docs**

> A short set of peer items where neighbouring slides hint at more.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/carousel.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### Carousel

| Prop | Type | Default |
| --- | --- | --- |
| `label` (required) | `string` | – |
| `children` (required) | `ReactNode` | – |
| `index` | `number` | – |
| `defaultIndex` | `number` | `0` |
| `onIndexChange` | `(index: number) => void` | – |
| `slideSize` | `string` | `"min(80cqw, 340px)"` |
| `slideLabel` | `(index: number, count: number) => string` | `"2 of 5"` |
| `interval` | `number` | – |
| `autoplay` | `boolean` | `false` |
| `className` | `string` | – |

[Official preview](https://uiarc.dev/components/carousel) · [Official API, examples, and accessibility](https://uiarc.dev/components/carousel/markdown)
