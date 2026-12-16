# Bump Chart

ID `beui:bump-chart` · React web · ranking, trend

**Use when.** Follow how entities gain or lose rank over time. Use a line chart if the underlying value and distance between entities matter.

**Visual and interaction.** Curved tracks and rank markers emphasize changes in relative position. Fits leaderboards and league tables over time.

**Choose another chart when.** Use Line Chart for absolute values or distance between competitors. A rank movement can conceal a large change in the underlying metric.

## API in the registry snapshot

```tsx
<BumpChart periods={periods} series={series} />
```

Supply period labels and series with id, name, ranks, and optional color. Align ranks with periods and use null for missing ranks. Controls worth checking when relevant include `active`, `defaultActive`, `onActiveChange`.

**Integration check.** Explain that rank 1 is the top position and keep the period order chronological. Provide the underlying metric separately if it matters.

## Source

- [Official docs](https://beui.dev/charts/bump-chart) and [registry item](https://beui.dev/r/bump-chart.json). Snapshot checked 2026-12-12.
- 25 registry files. Packages include `@floating-ui/dom`, `clsx`, `motion`, `tailwind-merge`. See the [beUI theme dependency](https://beui.dev/r/theme.json).
