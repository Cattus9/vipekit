# Order Book

ID `beui:order-book` · React web · market, distribution

**Use when.** Inspect both sides of market depth and the spread at a point in time.

**Visual and interaction.** Two-sided price rows, depth indicators, and spread support a dense trading view. Exact values stay in the rows.

**Choose another chart when.** Use Liquidity Heatmap for depth changes over time or Volume Profile for historical executed volume.

## API in the registry snapshot

```tsx
<OrderBook bids={bids} asks={asks} />
```

Pass bids and asks as separate arrays of price and size pairs from a coherent snapshot. Controls worth checking when relevant include `levels`, `lastPrice`, `baseSymbol`, `quoteSymbol`, `onLevelSelect`.

**Integration check.** Keep price and quantity units explicit and test narrow-view scanning. A selected depth level is useful for inspection without implying order execution.

## Source

- [Official docs](https://beui.dev/charts/order-book) and [registry item](https://beui.dev/r/order-book.json). Snapshot checked 2026-12-12.
- 6 registry files. Packages include `clsx`, `motion`, `tailwind-merge`.
