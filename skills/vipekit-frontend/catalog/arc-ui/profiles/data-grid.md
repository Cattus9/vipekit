# Data grid

ID `arc-ui:data-grid` · Advanced charts · Pro

**Search terms.** data, table, spreadsheet, editing, react data grid, spreadsheet component, editable table, excel like grid, inline cell editing, copy paste from excel, fill handle, virtualized table, pinned columns, column filters.

**Use case from Arc docs**

> Editing many values in place like a spreadsheet, such as budgets, price lists, or inventory.

**Licensed registry.** `@uiarc-pro/data-grid` via the [official Pro setup](https://uiarc.dev/docs/ai#pro-access).

**Packages.** motion, lucide-react, @radix-ui/react-dropdown-menu, @radix-ui/react-popover.

## Documented props

### DataGrid

| Prop | Type | Default |
| --- | --- | --- |
| `columns` (required) | `DataGridColumn[]` | – |
| `label` (required) | `string` | – |
| `rows` | `DataGridRow[]` | – |
| `defaultRows` | `DataGridRow[]` | – |
| `onRowsChange` | `(rows: DataGridRow[]) => void` | – |
| `maxHeight` | `number` | `400` |
| `sort` | `DataGridSort[]` | – |
| `defaultSort` | `DataGridSort[]` | `[]` |
| `onSortChange` | `(sort: DataGridSort[]) => void` | – |
| `filters` | `DataGridFilters` | – |
| `defaultFilters` | `DataGridFilters` | `{}` |
| `onFiltersChange` | `(filters: DataGridFilters) => void` | – |
| `selectedRowIds` | `string[]` | – |
| `defaultSelectedRowIds` | `string[]` | `[]` |
| `onSelectedRowIdsChange` | `(ids: string[]) => void` | – |
| `hiddenColumns` | `string[]` | – |
| `defaultHiddenColumns` | `string[]` | – |
| `onHiddenColumnsChange` | `(keys: string[]) => void` | – |
| `pinnedColumns` | `string[]` | – |
| `defaultPinnedColumns` | `string[]` | – |
| `onPinnedColumnsChange` | `(keys: string[]) => void` | – |
| `density` | `"compact" \| "standard" \| "comfortable"` | – |
| `defaultDensity` | `"compact" \| "standard" \| "comfortable"` | `"standard"` |
| `onDensityChange` | `(density: DataGridDensity) => void` | – |
| `rowSelection` | `boolean` | `true` |
| `rowNumbers` | `boolean` | `true` |
| `selectionStats` | `boolean` | `true` |
| `toolbar` | `boolean` | `true` |
| `totals` | `boolean` | `true` |
| `groupBy` | `string[]` | – |
| `defaultGroupBy` | `string[]` | `[]` |
| `onGroupByChange` | `(keys: string[]) => void` | – |
| `exportFormats` | `("csv" \| "xlsx")[]` | `["csv"]` |
| `dataSource` | `DataGridDataSource` | – |
| `bulkActions` | `DataGridBulkAction[]` | – |
| `canDeleteRows` | `boolean` | `true` |
| `exportFileName` | `string` | – |
| `loading` | `boolean` | `false` |
| `emptyMessage` | `string` | `"No rows yet"` |

### DataGridColumn

| Prop | Type | Default |
| --- | --- | --- |
| `key` (required) | `string` | – |
| `label` (required) | `string` | – |
| `width` | `number` | `140` |
| `minWidth` | `number` | `72` |
| `type` | `"text" \| "number" \| "currency" \| "percent" \| "select" \| "date"` | `"text"` |
| `dateFormat` | `Intl.DateTimeFormatOptions` | `{ month: "short", day: "numeric", year: "numeric" }` |
| `decimals` | `number` | `0` |
| `editable` | `boolean` | `true` |
| `options` | `string[]` | – |
| `pinned` | `boolean` | – |
| `hidden` | `boolean` | – |
| `aggregate` | `"sum" \| "average" \| "min" \| "max" \| "count" \| "none"` | – |
| `sortable` | `boolean` | `true` |
| `filterable` | `boolean` | `true` |
| `groupable` | `boolean` | – |

### DataGridBulkAction

| Prop | Type | Default |
| --- | --- | --- |
| `label` (required) | `string` | – |
| `icon` | `ReactNode` | – |
| `tone` | `"danger"` | – |
| `onAction` (required) | `(rows: DataGridRow[]) => void` | – |

### DataGridDataSource

| Prop | Type | Default |
| --- | --- | --- |
| `getRows` (required) | `(request: DataGridRowsRequest) => Promise<DataGridRowsResult>` | – |
| `blockSize` | `number` | `100` |

### Types

| Prop | Type | Default |
| --- | --- | --- |
| `DataGridValue` | `string \| number \| null` | – |
| `DataGridRow` | `{ id: string; [key: string]: DataGridValue }` | – |
| `DataGridSort` | `{ key: string; dir: "asc" \| "desc" }` | – |
| `DataGridFilters` | `Record<string, string \| string[]>` | – |
| `DataGridColumnType` | `"text" \| "number" \| "currency" \| "percent" \| "select" \| "date"` | – |
| `DataGridRowsRequest` | `{ start: number; end: number; sort: DataGridSort[]; filters: DataGridFilters; search: string; signal: AbortSignal }` | – |
| `DataGridRowsResult` | `{ rows: DataGridRow[]; rowCount: number; totals?: Record<string, number \| null> }` | – |
| `DataGridExportFormat` | `"csv" \| "xlsx"` | – |
| `DataGridExportNode` | `DataGridRow \| { label: string; children: DataGridExportNode[] }` | – |
| `DataGridAggregate` | `"sum" \| "average" \| "min" \| "max" \| "count" \| "none"` | – |
| `DataGridDensity` | `"compact" \| "standard" \| "comfortable"` | – |
| `DataGridProps` | `interface` | – |

### data-grid-model helpers

| Prop | Type | Default |
| --- | --- | --- |
| `format` | `(value: DataGridValue \| undefined, column: DataGridColumn) => string` | – |
| `parse` | `(text: string, column: DataGridColumn, options?: string[]) => { ok: true; value: DataGridValue } \| { ok: false }` | – |
| `parseDay / formatDay / isIsoDay` | `(text: string) => string \| null / (iso: string, options?) => string / (value: unknown) => boolean` | – |
| `dateFilter` | `(expression: string) => ((iso: string) => boolean) \| null \| "invalid"` | – |
| `toXlsx` | `(columns: DataGridColumn[], nodes: DataGridExportNode[], options?: DataGridXlsxOptions) => Uint8Array` | – |
| `numberFilter` | `(expression: string) => ((value: number) => boolean) \| null \| "invalid"` | – |
| `rowMatcher` | `(columns, filters, search, searchColumns?) => ((row: DataGridRow) => boolean) \| null` | – |
| `sortRows` | `(rows: DataGridRow[], sort: DataGridSort[], columns: DataGridColumn[]) => DataGridRow[]` | – |
| `aggregate / defaultAggregate` | `(rows, column, kind) => number \| null / (column) => DataGridAggregate` | – |
| `toTsv / parseTsv / toHtml / parseHtmlTable` | `(matrix: string[][]) => string / (text: string) => string[][] / ...` | – |
| `toCsv` | `(columns: DataGridColumn[], rows: DataGridRow[]) => string` | – |
| `extend` | `(source: DataGridValue[], count: number, forward: boolean, type?: DataGridColumnType) => DataGridValue[]` | – |

[Official preview](https://uiarc.dev/components/data-grid) · [Official API, examples, and accessibility](https://uiarc.dev/components/data-grid/markdown)
