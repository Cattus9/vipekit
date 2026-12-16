# Returns Calendar

ID `beui:returns-calendar` · React web · calendar, market, trend

**Use when.** Compare monthly performance and inspect compounded totals over the selected period.

**Visual and interaction.** A month-by-year matrix uses a diverging visual scale for gains and losses. Range selection exposes compounded performance.

**Choose another chart when.** Use Heat Calendar for daily frequency or Line Chart to track a continuously ordered metric.

## API in the registry snapshot

```tsx
<ReturnsCalendar years={years} returns={returns} />
```

Supply years and one aligned row of twelve monthly percentage values per year, from January to December. Use 2 for 2%, rather than 0.02. Controls worth checking when relevant include `selection`, `defaultSelection`, `onSelectionChange`.

**Integration check.** Missing values fall back to zero in the component. Check data completeness before showing compounded results. Use readable signs as well as colors for gain and loss.

## Source

- [Official docs](https://beui.dev/charts/returns-calendar) and [registry item](https://beui.dev/r/returns-calendar.json). Snapshot checked 2026-12-12.
- 24 registry files. Packages include `@floating-ui/dom`, `clsx`, `motion`, `tailwind-merge`. See the [beUI theme dependency](https://beui.dev/r/theme.json).
