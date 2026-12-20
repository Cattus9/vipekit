# Date range picker

ID `arc-ui:date-range-picker` · Pickers · Free

**Search terms.** inputs, new, react date range picker, date range, calendar range selection, analytics date filter, start and end date, date presets, booking date picker.

**Use case from Arc docs**

> Analytics and reporting filters that need presets like Last 7 days or This quarter.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/date-range-picker.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### DateRangePicker

| Prop | Type | Default |
| --- | --- | --- |
| `value` | `DateRange \| null` | – |
| `defaultValue` | `DateRange \| null` | `null` |
| `onChange` | `(range: DateRange) => void` | – |
| `label` | `string` | `"Date range"` |
| `placeholder` | `string` | `"Select dates"` |
| `presets` | `DateRangePreset[]` | `defaultDateRangePresets` |
| `minDate` | `Date` | – |
| `maxDate` | `Date` | – |
| `weekStartsOn` | `0 \| 1` | `0` |
| `locale` | `string` | `"en-US"` |
| `months` | `"auto" \| 1 \| 2` | `"auto"` |
| `boundary` | `() => HTMLElement \| null` | – |
| `className` | `string` | – |

[Official preview](https://uiarc.dev/components/date-range-picker) · [Official API, examples, and accessibility](https://uiarc.dev/components/date-range-picker/markdown)
