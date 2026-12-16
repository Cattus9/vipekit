# Funnel Chart

ID `beui:funnel-chart` · React web · conversion

**Use when.** Show retention or drop-off through a sequence such as visits, signups, and activation. Verify each stage describes the same cohort.

**Visual and interaction.** Curved stage bands and a conversion summary emphasize loss between steps in a journey such as signup and activation.

**Visual fit.** The curves belong to the SVG plot geometry and can read as soft in a spacious composition. They also work in a compact screen when the chart is secondary and color is restrained. Set stage colors with each stage's `color`, choose vertical or horizontal via `direction`, and control surrounding density through the layout. The snapshot has no radius or curve prop. If straight bands are a requirement, plan a custom plot or use another presentation. The plot checks reduced-motion preferences for path transitions. Verify tooltip and ticker behavior separately.

**Choose another chart when.** Use Sankey Chart when readers need to see which paths split or merge. Use Bar Chart for unrelated categories.

## Identify the largest drop

For each pair of adjacent stages in the same cohort, calculate both measures:

- **People lost** = previous stage count − next stage count.
- **Drop-off rate** = people lost ÷ previous stage count × 100%. If the previous count is zero, report the rate as unavailable.

Find the largest drop by each measure separately. If the brief asks for the “biggest drop” without a unit, report both results with their stage transitions and round percentages only after ranking. The rate uses the count entering that step. A share of the original cohort or the percentage that continued answers a different question.

## API in the registry snapshot

```tsx
<FunnelChart stages={stages} />
```

Pass ordered stages with id, label, value, and optional color. Map all stage counts to the same cohort and measurement period. Controls worth checking when relevant include `direction`, `unit`, `formatValue`.

**Integration check.** Use a vertical arrangement where narrow layouts would compress horizontal stage labels. Keep counts and conversion percentages readable outside the tooltip.

## Source

- [Official docs](https://beui.dev/charts/funnel-chart) and [registry item](https://beui.dev/r/funnel-chart.json). Snapshot checked 2026-12-12.
- 17 registry files. Packages include `@floating-ui/dom`, `clsx`, `motion`, `tailwind-merge`. See the [beUI theme dependency](https://beui.dev/r/theme.json).
