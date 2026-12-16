# Line Chart

ID `beui:line-chart` · React web · trend, comparison

**Use when.** Show how values evolve across an ordered axis when readers need axes or multiple series.

**Visual and interaction.** A line emphasizes direction and slope across ordered samples. The area variant adds visual weight. Inspection, axes, and multiple series support analytical views.

**Choose another chart when.** Use Sparkline for a compact, single-metric summary. Use Bump Chart when rank is the measurement.

## API in the registry snapshot

```tsx
<LineChart categories={categories} series={series} />
```

Provide string category labels and series with id, name, color, and values of number or null. Align each series with the same labels in chronological order. Controls worth checking when relevant include `variant`, `curve`, `domain`, `status`, `formatValue`, `formatTick`.

**Integration check.** Choose a curve that reflects the data. Use explicit labels and preserve missing samples. Provide an exact-value view when the brief calls for one.

## Source

- [Official docs](https://beui.dev/charts/line-chart) and [registry item](https://beui.dev/r/line-chart.json). Snapshot checked 2026-12-12.
- 26 registry files. Packages include `clsx`, `motion`, `tailwind-merge`.
