# Waffle chart

ID `arc-ui:waffle-chart` · Charts · Free

**Search terms.** data, chart, new, waffle chart, unit chart, square pie chart, percentage grid, part to whole chart, react waffle chart, animated waffle, isotype chart.

**Use case from Arc docs**

> Showing shares of one whole where people should be able to count units.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/waffle-chart.json`.

**Packages.** motion.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### WaffleChart

| Prop | Type | Default |
| --- | --- | --- |
| `data` (required) | `WaffleCategory[]` | – |
| `label` (required) | `string` | – |
| `unit` | `string` | `""` |
| `formatValue` | `(value: number, category: WaffleCategory) => string` | – |
| `rows` | `number` | `10` |
| `columns` | `number` | `10` |
| `accentKey` | `string \| null` | `first key` |
| `activeKey` | `string \| null` | – |
| `defaultActiveKey` | `string \| null` | `null` |
| `onActiveChange` | `(key: string \| null) => void` | – |
| `legend` | `boolean` | `true` |
| `decimals` | `number` | `0` |
| `emptyLabel` | `string` | `"No data"` |
| `ref` | `Ref<HTMLElement>` | – |
| `className` | `string` | – |

[Official preview](https://uiarc.dev/components/waffle-chart) · [Official API, examples, and accessibility](https://uiarc.dev/components/waffle-chart/markdown)
