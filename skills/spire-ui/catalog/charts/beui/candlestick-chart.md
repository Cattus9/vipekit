# Candlestick Chart

ID `beui:candlestick-chart` · React web · market, trend

**Use when.** Show trading ranges and direction per interval. Choose a line chart when the data only contains closing prices.

**Visual and interaction.** Candle bodies and wicks expose open-to-close direction and intraperiod extremes. Volume and a crosshair support detailed market inspection.

**Choose another chart when.** Use Line Chart for a dataset with only closing or sampled prices. Use Volume Profile for traded volume grouped by price.

## API in the registry snapshot

```tsx
<CandlestickChart candles={candles} />
```

Each candle requires id, label, open, high, low, close, and volume. Preserve chronological interval order and aggregate raw trades before rendering. Controls worth checking when relevant include `lastPrice`, `activeId`, `onActiveIdChange`, `formatPrice`, `formatVolume`.

**Integration check.** Validate OHLC ranges and source volume. If volume is unavailable, check the intended rendering before choosing this chart. The registry component accepts data through props.

## Source

- [Official docs](https://beui.dev/charts/candlestick-chart) and [registry item](https://beui.dev/r/candlestick-chart.json). Snapshot checked 2026-12-12.
- 8 registry files. Packages include `clsx`, `motion`, `tailwind-merge`.
