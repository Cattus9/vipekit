# Donut Chart

ID `beui:donut-chart` · React web · composition

**Use when.** Show shares of a total at a glance when there are few categories. Prefer bars when similar values must be compared precisely.

**Visual and interaction.** Rounded arcs and a central readout create a compact share overview. A linked legend helps identify segments.

**Choose another chart when.** Use Bar Chart for precise comparisons, Treemap for more categories, and Composition Chart to track shares over time.

## API in the registry snapshot

```tsx
<DonutChart segments={segments} />
```

Each segment needs id, name, color, and value. Supply comparable values that contribute to one total. Controls worth checking when relevant include `thickness`, `gap`, `selectedId`, `onSelect`, `formatValue`.

**Integration check.** Keep the legend visible and expose exact amounts as text. Check the display when all segments are zero.

## Source

- [Official docs](https://beui.dev/charts/donut-chart) and [registry item](https://beui.dev/r/donut-chart.json). Snapshot checked 2026-12-12.
- 11 registry files. Packages include `clsx`, `motion`, `tailwind-merge`.
