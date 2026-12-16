# Heat Calendar

ID `beui:heat-calendar` · React web · calendar, activity

**Use when.** Find gaps, bursts, and streaks across calendar dates. Normalize date handling to the UTC dates expected by the component.

**Visual and interaction.** A week-by-day intensity grid exposes streaks and gaps. Range selection supports inspection of activity over a span.

**Choose another chart when.** Use Status Bar for discrete service states, or Returns Calendar for signed monthly returns.

## API in the registry snapshot

```tsx
<HeatCalendar weeks={values.length} values={values} endDate={endDate} />
```

For real data, supply values indexed by week and weekday, starting on Monday in UTC. Each cell is an intensity from 0 to 1. Set the matching endDate and week count. Controls worth checking when relevant include `maxCount`, `unit`, `color`, `selection`, `onSelectionChange`.

**Integration check.** The component converts intensity to a count using maxCount. Preserve zero versus missing data in the surrounding UI when that distinction matters. Add an intensity legend.

## Source

- [Official docs](https://beui.dev/charts/heat-calendar) and [registry item](https://beui.dev/r/heat-calendar.json). Snapshot checked 2026-12-12.
- 25 registry files. Packages include `@floating-ui/dom`, `clsx`, `motion`, `tailwind-merge`. See the [beUI theme dependency](https://beui.dev/r/theme.json).
