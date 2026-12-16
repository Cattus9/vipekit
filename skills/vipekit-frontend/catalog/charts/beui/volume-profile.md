# Volume Profile

ID `beui:volume-profile` · React web · market, distribution

**Use when.** Locate the price levels where trading volume concentrated, including the point of control and value area.

**Visual and interaction.** Horizontal bars aggregate executed volume by price. Highlights locate the largest volume bin and the configured value area.

**Choose another chart when.** Use Order Book to inspect live resting orders, Liquidity Heatmap for price-time depth, or Candlestick Chart for chronological OHLC.

## API in the registry snapshot

```tsx
<VolumeProfile data={bins} />
```

Supply bins with id, priceLow, priceHigh, and volume. Aggregate trades into meaningful, non-overlapping price bins with consistent units. Controls worth checking when relevant include `valueArea`, `unit`, `color`, `pocColor`, `formatPrice`, `formatVolume`.

**Integration check.** valueArea defaults to 0.7 and accepts false to disable the highlight. Label the period over which trades were aggregated.

## Source

- [Official docs](https://beui.dev/charts/volume-profile) and [registry item](https://beui.dev/r/volume-profile.json). Snapshot checked 2026-12-12.
- 25 registry files. Packages include `@floating-ui/dom`, `clsx`, `motion`, `tailwind-merge`. See the [beUI theme dependency](https://beui.dev/r/theme.json).
