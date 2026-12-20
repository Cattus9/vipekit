# Calendar

ID `arc-ui:calendar` · Pickers · Free

**Search terms.** date, field, react calendar, date calendar, month calendar, inline date picker, booking calendar, animated calendar.

**Use case from Arc docs**

> Inline date picking where the month should stay visible, such as booking pages.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/calendar.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### Calendar

| Prop | Type | Default |
| --- | --- | --- |
| `value` | `Date` | – |
| `onChange` | `(date: Date) => void` | – |
| `month` | `Date` | – |
| `onMonthChange` | `(month: Date) => void` | – |
| `minDate` | `Date` | – |
| `maxDate` | `Date` | – |
| `disabledDates` | `(date: Date) => boolean` | – |
| `locale` | `string` | `"en-US"` |
| `className` | `string` | – |
| `showToday` | `boolean` | `false` |

[Official preview](https://uiarc.dev/components/calendar) · [Official API, examples, and accessibility](https://uiarc.dev/components/calendar/markdown)
