# Treemap

ID `beui:treemap` · React web · composition, distribution

**Use when.** Show the distribution of a total as proportional tiles when screen space is limited. Include exact values for close comparisons.

**Visual and interaction.** Proportional rectangles make a large category mix fit in a small area. Nested groups help represent portfolio or budget structure.

**Choose another chart when.** Use Bar Chart for accurate comparisons between similarly sized categories, or Sankey Chart to show how quantities move.

## API in the registry snapshot

```tsx
<Treemap data={data} />
```

Every node has id and label. A leaf carries value and a group carries children. Both can have color. Supply positive leaf values. Controls worth checking when relevant include `colors`, `textColor`, `activeId`, `onActiveChange`, `formatValue`.

**Integration check.** Use labels only where the tile has space. Provide a readable breakdown for small tiles and check the text contrast on category colors.

## Source

- [Official docs](https://beui.dev/charts/treemap) and [registry item](https://beui.dev/r/treemap.json). Snapshot checked 2026-12-12.
- 28 registry files. Packages include `@floating-ui/dom`, `clsx`, `motion`, `tailwind-merge`. See the [beUI theme dependency](https://beui.dev/r/theme.json).
