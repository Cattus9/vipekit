# Dragons

ID `ascii-reveal:dragons` · React web · Lab background

Use when an animated dragon scene is itself a focal visual, such as an expressive game or creative hero. The docs show a proposed `AsciiBackground scene="dragons"` API. The current implementation is the demo's `DragonsScene` canvas wrapper and `createDragons` engine.

| Prop or option | Type | Default | Purpose |
| --- | --- | --- | --- |
| `count` | `number` | `4` | Number of dragons, clamped to 1–5. |
| `size` | `number` | `1.15` | Dragon scale. |
| `speed` | `number` | `1` | Flight speed multiplier. |
| `glow` | `number` | `0.5` | Glow around bellies and fire. |
| `cell` | `number` | `7` | Glyph cell size in pixels. |
| `colorful` | `boolean` | `true` | Enable colored rendering. |
| `clouds` | `boolean` | `true` | Enable cloud rendering. |
| `fire` | `boolean` | `true` | Enable fire effects. |
| `gusts` | `boolean` | `true` | Enable gust marks from wings. |
| `grid` | `boolean` | `true` | Show the dotted background. |
| `shadows` | `boolean` | `true` | Enable shadows. |
| `avoid` | `boolean` | `true` | Enable steering around the central content area. |
| `cursor` | `boolean` | `true` | Enable pointer response. |
| `twins` | `boolean` | `true` | Allow two-headed dragon variants. |
| `stage` | `HTMLElement` | canvas parent | Engine's scene bounds and pointer event target. The demo wrapper supplies its own canvas parent. |
| `avoidBox` | `{ rx: number; ry: number }` | unset | Custom avoidance ellipse centered in the scene, in pixels. |
| `className` | `string` | unset | React wrapper only. Styles the canvas element. |

Treat the scene as the hero's main motion effect. Verify that the headline and CTA remain readable and clickable, test on a small device, and provide an equivalent still background for reduced motion. A source integration also needs the demo's relevant styling and setup.

[Official docs](https://quanhoangindex.github.io/ascii-reveal/#/components/dragons) · [Pinned scene source](https://github.com/quanhoangindex/ascii-reveal/blob/ef5e1856c1a8578c67fa9704d9467e6c63d1a841/demo/src/home/DragonsScene.tsx) · [Engine options](https://github.com/quanhoangindex/ascii-reveal/blob/ef5e1856c1a8578c67fa9704d9467e6c63d1a841/demo/src/home/dragons.ts)
