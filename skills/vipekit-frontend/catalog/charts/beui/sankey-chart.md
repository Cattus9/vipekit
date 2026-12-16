# Sankey Chart

ID `beui:sankey-chart` · React web · flow

**Use when.** Follow quantities splitting or merging across paths or stages. Use a funnel to compare stage totals when path-level relationships are unavailable.

**Visual and interaction.** Weighted paths emphasize where quantities split and recombine. It fits flows such as acquisition paths and resource allocation.

**Choose another chart when.** Use Funnel Chart for ordered stage totals when there are no path pairs. Use Treemap for a snapshot of shares without edges.

## API in the registry snapshot

```tsx
<SankeyChart nodes={nodes} links={links} />
```

Pass nodes with id and label, and links with source and target node IDs and a value. Use a consistent flow unit and verify that totals make sense for the pipeline. Controls worth checking when relevant include `nodeWidth`, `nodePadding`, `colors`, `formatValue`.

**Integration check.** Limit visible branches when labels overlap. Review how narrow links look at mobile widths, and supply an accessible table for exact flow values.

## Source

- [Official docs](https://beui.dev/charts/sankey-chart) and [registry item](https://beui.dev/r/sankey-chart.json). Snapshot checked 2026-12-12.
- 26 registry files. Packages include `@floating-ui/dom`, `clsx`, `motion`, `tailwind-merge`. See the [beUI theme dependency](https://beui.dev/r/theme.json).
