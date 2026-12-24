# Sparkline

ID `beui:sparkline` · React web · trend

**Use when.** Show the shape of a trend inside a KPI card or table cell. Pair it with a readable value and time period.

**Visual and interaction.** A low-profile line or area fits KPI cards and dense rows. A delta or sample readout can add context where there is room.

**Choose another chart when.** Use Line Chart when readers need axes, several series, or exact comparisons across periods.

## API in the registry snapshot

```tsx
<Sparkline data={data} label="Daily signups" />
```

Supply an ordered numeric array that can hold null gaps, and a descriptive label. Provide optional labels aligned to data samples if enabling inspection. Controls worth checking when relevant include `variant`, `labels`, `interactive`, `showDelta`, `invertDelta`, `formatValue`.

**Integration check.** Inspection is off by default. Put the metric value and time window next to the chart. Keep color and delta semantics consistent for metrics where a decrease is positive.

## Source

- [Official docs](https://beui.dev/charts/sparkline) and [registry item](https://beui.dev/r/sparkline.json). Snapshot checked 2026-12-12.
- 11 registry files. Packages include `clsx`, `motion`, `tailwind-merge`.
