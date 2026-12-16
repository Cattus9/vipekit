# Liquidity Heatmap

ID `beui:liquidity-heatmap` · React web · market, distribution

**Use when.** Locate concentrations of liquidity and track how they shift across price and time.

**Visual and interaction.** Price-time bands show where resting liquidity concentrates. An optional price trace adds market context.

**Choose another chart when.** Use Order Book for current bid and ask rows or Volume Profile for executed volume by price. Use Heat Calendar for day-level activity.

## API in the registry snapshot

```tsx
<LiquidityHeatmap snapshots={snapshots} />
```

Supply ordered snapshots with id, label, levels, and optional price. Each level has price and size. Keep price units and the level grid consistent across snapshots. Controls worth checking when relevant include `maxSize`, `unit`, `formatPrice`, `formatSize`.

**Integration check.** Use a stable intensity scale for comparisons. Label liquidity as resting size and explain the sampling interval.

## Source

- [Official docs](https://beui.dev/charts/liquidity-heatmap) and [registry item](https://beui.dev/r/liquidity-heatmap.json). Snapshot checked 2026-12-12.
- 17 registry files. Packages include `@floating-ui/dom`, `clsx`, `motion`, `tailwind-merge`. See the [beUI theme dependency](https://beui.dev/r/theme.json).
