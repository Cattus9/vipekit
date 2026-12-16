# Date Range Picker

ID `beui:date-range-picker` · React web · Forms and values

**Use when.** Choose a reporting window and optionally expose presets.

**Fit and integration check.** Verify start and end semantics, time zone at the application boundary, calendar keyboard navigation and clearing. Use single-date mode when appropriate.

## Registry and API snapshot

- Registry [date-range-picker.json](https://beui.dev/r/date-range-picker.json) · 41 files.
- Entry: `components/motion/date-range-picker.tsx`. Selected exports: `DateRangePicker`, `DateRangePickerCalendar`, `DateRangePickerSummary`, `DateRangePickerHeader`, `DateRangePickerGrid`, `DateRangePickerSelection`, `DateRangePickerClear`, `DateRangePickerFooter`.
- Packages: `@floating-ui/dom`, `clsx`, `lucide-react`, `motion`, `tailwind-merge`.
- Registry dependencies: [theme.json](https://beui.dev/r/theme.json).
- **DateRangePickerProps.** Selected optional props: `mode`, `value`, `defaultValue`, `onValueChange`, `defaultMonth`, `min`, `max`.
- **DateRangePickerCalendarProps.** Selected optional props: `showSummary`.
- **DateRangePickerContentProps.** Selected optional props: `autoFocus`.

Props list selected declarations from this snapshot, so check inherited attributes and compound parts in the official examples before integrating. Review incoming files, theme dependencies, and usage terms.

[Official docs](https://beui.dev/components/motion/date-range-picker) · Registry snapshot checked 2026-12-15.
