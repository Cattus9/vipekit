# Line Chart

ID `beui:line-chart` · React web · trend, comparison

**Use when.** Show how values evolve across an ordered axis when readers need axes or multiple series.

**Visual and interaction.** A line emphasizes direction and slope across ordered samples. The area variant adds visual weight. Inspection, axes, and multiple series support analytical views.

**Choose another chart when.** Use Sparkline for a compact, single-metric summary. Use Bump Chart when rank is the measurement.

## API in the registry snapshot

| Props | Integration |
| --- | --- |
| `categories`, `series` | Supply unique strings in display order. Each series has an `id`, `name`, `color`, and `values` aligned by index. Use `null` for missing observations so they render as gaps. |
| `variant`, `curve`, `domain` | Choose line or area and a curve that reflects the data. Use a shared value-axis domain for direct period comparisons. |
| `status`, `loadingLabel` | Use the loading state while data is genuinely pending. Keep the chart mounted when switching to ready so the built-in draw-in can run. |
| `formatValue`, `formatTick`, `label` | Format inspected values and axis ticks, and give the chart an accessible name. Provide an exact-value view when the brief calls for one. |
| `LineChartPlot` | When composing the plot explicitly, use `height`, `strokeWidth`, `showGrid`, or `fadeEdges` to fit the view. These are plot props. |

## Motion when the period changes

- The installed implementation keys each animated point by series ID and category string. For a meaningful like-for-like comparison, keep the chart mounted and reuse series IDs and categories so existing points can animate to their new values. For two complete Monday–Sunday weeks, use weekday labels in both and keep dates in the period control and exact-value table.
- Keep actual dates or bucket IDs when the analysis depends on calendar identity, periods overlap only partly, or buckets have different meanings. Reuse the identity of matching points and let new points appear at their new positions. Avoid matching unrelated observations by index just to get a transition.
- In the browser, switch between two periods with visibly different values. Verify an intermediate path between the starting and final shapes, confirm the displayed period and exact values, then repeat with reduced motion. With reduced motion the geometry should update directly. A final-value check alone can pass even if rebuilt categories caused the line to jump.

## Source

- [Official docs](https://beui.dev/charts/line-chart) and [registry item](https://beui.dev/r/line-chart.json). Snapshot checked 2026-12-12.
- 26 registry files. Packages include `clsx`, `motion`, `tailwind-merge`.
