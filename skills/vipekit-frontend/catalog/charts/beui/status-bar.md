# Status Bar

ID `beui:status-bar` · React web · status

**Use when.** Scan uptime or incident history by period. Add labels or a legend for readers who cannot distinguish the colors.

**Visual and interaction.** A strip of discrete state segments makes service health scannable. A legend and period readout give the segments meaning.

**Choose another chart when.** Use Heat Calendar when the question is how much activity happened on specific dates. Use Line Chart for a numeric SLO trend.

## API in the registry snapshot

```tsx
<StatusBar data={periods} />
```

Pass ordered periods with id, label, status, and optional description. Status IDs must match the statuses list. The built-in list includes operational, degraded, and outage. Controls worth checking when relevant include `statuses`, `activeId`, `defaultActiveId`, `onActiveChange`.

**Integration check.** Describe the time interval and show status text as well as color. If monitoring data is missing, model an explicit unknown state instead of implying good uptime.

## Source

- [Official docs](https://beui.dev/charts/status-bar) and [registry item](https://beui.dev/r/status-bar.json). Snapshot checked 2026-12-12.
- 23 registry files. Packages include `@floating-ui/dom`, `clsx`, `motion`, `tailwind-merge`. See the [beUI theme dependency](https://beui.dev/r/theme.json).
