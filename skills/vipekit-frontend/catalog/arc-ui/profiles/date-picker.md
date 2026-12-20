# Date picker

ID `arc-ui:date-picker` · Pickers · Free

**Search terms.** date, field, react date picker, datepicker, date input with calendar, calendar popover, form date field, animated date picker.

**Use case from Arc docs**

> A date field in a form, such as a start or due date.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/date-picker.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json), [calendar.json](https://uiarc.dev/r/calendar.json).

## Documented props

### DatePicker

| Prop | Type | Default |
| --- | --- | --- |
| `label` (required) | `string` | – |
| `value` | `Date` | – |
| `onChange` | `(date: Date \| undefined) => void` | – |
| `description` | `string` | – |
| `placeholder` | `string` | `"Select a date"` |
| `minDate` | `Date` | – |
| `maxDate` | `Date` | – |
| `disabledDates` | `(date: Date) => boolean` | – |
| `locale` | `string` | `"en-US"` |
| `format` | `Intl.DateTimeFormatOptions` | `{ month: "short", day: "numeric", year: "numeric" }` |
| `showToday` | `boolean` | – |
| `...props` | `Omit<ButtonHTMLAttributes<HTMLButtonElement>, "value" \| "onChange">` | – |

[Official preview](https://uiarc.dev/components/date-picker) · [Official API, examples, and accessibility](https://uiarc.dev/components/date-picker/markdown)
