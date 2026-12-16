# Composition Chart

ID `beui:composition-chart` · React web · composition, trend

**Use when.** Show how the mix of contributors changes over time with stacked bars or areas.

**Visual and interaction.** Stacked bars emphasize discrete periods. Stacked areas emphasize how the mix changes across adjacent periods.

**Choose another chart when.** Use grouped Bar Chart to compare component values directly, or Donut Chart for a single snapshot with few categories.

## API in the registry snapshot

```tsx
<CompositionChart periods={periods} series={series} view="area" />
```

Pass period labels and aligned series with id, name, color, and values. Values accept numbers and null. Controls worth checking when relevant include `view`, `period`, `onPeriodChange`, `formatValue`.

**Integration check.** Use a consistent category order and color mapping. Explain whether the view communicates amounts or shares and label the unit accordingly.

## Source

- [Official docs](https://beui.dev/charts/composition-chart) and [registry item](https://beui.dev/r/composition-chart.json). Snapshot checked 2026-12-12.
- 23 registry files. Packages include `@floating-ui/dom`, `clsx`, `motion`, `tailwind-merge`. See the [beUI theme dependency](https://beui.dev/r/theme.json).
