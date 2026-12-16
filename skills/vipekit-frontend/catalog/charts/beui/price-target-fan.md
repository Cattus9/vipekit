# Price Target Fan

ID `beui:price-target-fan` · React web · market, forecast, trend

**Use when.** Show where future price targets diverge from the observed series. Label the targets as projections.

**Visual and interaction.** A historical price line leads into dashed projections with a selectable target readout. Fits a market outlook with three named estimates.

**Choose another chart when.** Use Line Chart for actuals alone. Use a different projection chart when the data is a continuous interval or has a varying number of scenarios.

## API in the registry snapshot

```tsx
<PriceTargetFan current={current} targets={targets} history={history} />
```

Supply a positive current price and exactly three positive targets in high, mean, low order. Each has a unique key, price, and analysts count. Optional history contains date and price, oldest first. Controls worth checking when relevant include `dates`, `active`, `defaultActive`, `onActiveChange`.

**Integration check.** Label the horizon and separate observed prices from projections visually. Use ISO history dates. The three target paths represent estimates and do not encode a statistical confidence interval.

## Source

- [Official docs](https://beui.dev/charts/price-target-fan) and [registry item](https://beui.dev/r/price-target-fan.json). Snapshot checked 2026-12-12.
- 26 registry files. Packages include `@floating-ui/dom`, `clsx`, `motion`, `tailwind-merge`. See the [beUI theme dependency](https://beui.dev/r/theme.json).
