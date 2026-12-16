# Bar Chart

ID `beui:bar-chart` · React web · comparison, composition

**Use when.** Compare magnitudes across discrete categories. Group bars to compare series directly, or stack them when the total and its mix both matter.

**Visual and interaction.** Grouped bars compare series side by side. Stacking shows totals and their makeup. Horizontal bars give long category labels more room.

**Choose another chart when.** Use Line Chart for a continuous time trend, or Composition Chart when the changing mix is the main story.

## API in the registry snapshot

```tsx
<BarChart categories={categories} series={series} />
```

Supply string category labels and one aligned series per measure. Each series has id, name, color, and values of number or null. Controls worth checking when relevant include `layout`, `orientation`, `sort`, `formatValue`.

**Integration check.** Use a zero baseline for comparisons of magnitude. Match missing values to their category slots. Provide exact values when readers use the chart to make decisions.

## Source

- [Official docs](https://beui.dev/charts/bar-chart) and [registry item](https://beui.dev/r/bar-chart.json). Snapshot checked 2026-12-12.
- 32 registry files. Packages include `@floating-ui/dom`, `clsx`, `motion`, `tailwind-merge`. See the [beUI theme dependency](https://beui.dev/r/theme.json).
