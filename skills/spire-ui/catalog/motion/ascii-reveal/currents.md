# Currents

ID `ascii-reveal:currents` · React web · Lab background

Consider for a restrained technical hero where flowing dotted lines reinforce the subject. The docs show a proposed `AsciiBackground scene="currents"` API. The current implementation is the demo's `CurrentsScene` canvas wrapper and `createCurrents` engine.

| Prop or option | Type | Default | Purpose |
| --- | --- | --- | --- |
| `lines` | `number` | `40` | Streamline density, specified relative to an 1100 px width. |
| `bend` | `number` | `1.4` | Curvature amount. Zero draws straight lines. |
| `speed` | `number` | `1` | Drift multiplier. |
| `runners` | `number` | `10` | Rate of highlighted runners per minute. |
| `tint` | `boolean` | `false` | Tint runners with the accent color. |
| `cursor` | `boolean` | `true` | Part the lines around the pointer. |
| `stage` | `HTMLElement` | canvas parent | Engine-only bounds and interaction target. The demo wrapper supplies the canvas parent. |
| `className` | `string` | unset | React wrapper only. Styles the canvas element. |

`data-currents-trigger` is a DOM attribute on a descendant trigger. It opts into runner bursts on hover and click. Keep the trigger's real action independent of the effect. Tune theme colors through `--rgb-bg`, `--rgb-fg`, and `--rgb-accent` on the scene stage.

Validate text contrast against bright runners and check pointer, touch, and reduced-motion behavior. Prefer a static background in frequently used work regions. A source integration also needs the demo's relevant styling and setup.

[Official docs](https://quanhoangindex.github.io/ascii-reveal/#/components/currents) · [Pinned scene source](https://github.com/quanhoangindex/ascii-reveal/blob/ef5e1856c1a8578c67fa9704d9467e6c63d1a841/demo/src/home/CurrentsScene.tsx) · [Engine options](https://github.com/quanhoangindex/ascii-reveal/blob/ef5e1856c1a8578c67fa9704d9467e6c63d1a841/demo/src/home/currents.ts)
