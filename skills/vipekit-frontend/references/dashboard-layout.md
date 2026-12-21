# Dashboard layout

## Start with the operator's task

1. State who opens the screen, what they decide, and what they can do next. Name the data scope and period when available. Keep the page title compact so the working content can start early.
2. Use one primary region. In a monitoring view, lead with the status or the issue queue. In an investigative view, pair the relevant chart or table with the exact values needed to act. In a record-management view, put the record list and its working controls first. Add summary figures only when they help interpret or narrow the task.
3. Reuse the product shell. Add persistent navigation when there are destinations that need it. Place filters beside the region they affect, show their active scope, and preserve shareable filters in the URL when appropriate.

When the shell includes a sidebar, use the [sidebar layout guide](sidebar-layout.md) to align repeated items and verify its behavior at both sizes.

## Map the workspace and scrolling

Sketch the shell before composing controls. For each region, record its job, desktop placement, behavior on a narrow screen, and whether it scrolls or stays visible.

| Region | Decide before building |
| --- | --- |
| Header | Keep context and frequent global actions. For a persistent workspace header, place it outside the work area's scroll container or make it sticky against the element that actually scrolls. Let a short page heading flow with the content when it has no persistent job. |
| Sidebar | Keep navigation reachable during work when it serves persistent destinations. If the sidebar can overflow, scroll its navigation list and leave space for visible focus. Choose a drawer or disclosure on phones when labels need room. |
| Primary work area | Give the task the most width. Use a shared inset for the title, toolbar, and content. Let available width and item content decide the grid. |
| Supporting work area | Keep related evidence or editable state beside the primary area when both must be used together. For a long supporting list, reserve space for its action and scroll the list as needed. On narrow screens, plan how users reach the panel and return to the primary task. |

Name the actual scroll owner. When the shell should stay in place, give it a bounded viewport and let the intended content region shrink and scroll. For sticky positioning, check the nearest overflow ancestor, top inset, and available height. Populate enough items to overflow. In the browser, scroll each long region and check that persistent controls stay visible, all rows are reachable, and focus stays visible. Repeat at a viewport height that makes the main and supporting regions overflow.

## Choose how record details open

- For repeated review, consider an adjacent detail panel or side drawer on desktop when the list helps the user decide. If the workflow needs switching between records while details stay open, use a non-modal panel. Preserve the active row, filters, and scroll position when the user returns to the list.
- Use a dialog for a short, focused decision such as confirming a consequential change. On mobile, a sheet can suit short details, while a full-screen view can give long content or editing enough room. Keep the main action reachable as the content scrolls. If editing can leave unsaved changes, make saving and discarding explicit where needed.
- In a short edit form, place the label with its field and group the field with the action it feeds. A single status select and its save button can share a baseline when both fit. Stack them in task order when labels wrap or controls get crowded. Keep the commit action easy to find without giving its disabled state the emphasis of a ready primary action.
- Give a row one clear primary action. When the table calls for an Actions column, place the primary control there and use the record title for identification. Keep the column reachable on narrow screens. A compact icon may replace the visible action label on mobile when the column heading and accessible button name still make the control clear. If the record title is already the action in the product's established pattern, keep any accompanying chevron decorative.

## Use density and surfaces deliberately

- Keep workspace headers to one short title. If navigation already gives the scope, remove a repeated eyebrow. Keep a description only when it adds a decision, constraint, or time range the user needs.
- Make the page title (`h1`) visibly one level above peer panel titles (`h2`). Keep the page title compact and peer panel titles consistent. Start with the project's typography tokens and tune size, weight, and spacing for the typeface, title length, and screen density. The Analytics preview is one starting point (28/17 px on desktop, 22/15 px on mobile). Check the rendered hierarchy at both sizes and fix oversized headings that push the working area down or panel titles that compete with the page title.
- Use the same typography tokens across the page, table, and detail view. One interface family often works for a workspace. If the product uses a separate display face, give it a clear role and keep routine controls and data in the interface face. Check page, panel, and detail titles together so weight, size, and spacing express their roles at both widths.
- Let the table headers orient readers when the list is the only region in a panel. Show the result count once, by the pagination or beside the filter when that count helps users judge the scope.
- Give each metric a primary place to read it. Keep stage counts at their chart marks and period totals in the comparison table when those are the natural places to look up values. Use summary space for a derived finding that advances the task, such as “7 more incidents than the prior week” above a chart whose table already shows 10 and 17. Check that the summary and exact values use the same filters and periods. Repeat a value when it helps users make a decision in a separate view or state.
- Match tabs, filters, and routine buttons to one compact control scale. Keep the track inset even and give each tab label enough space on both sides. Use the component's size or density setting where available. On narrow screens, omit optional tab icons before compressing text or touch targets.
- In filled tabs, show the active tab with a contrasting surface and keep it free of an extra border or shadow. Keep the keyboard focus ring visually distinct from selection and fully visible inside clipped tracks. Check mouse, touch, and keyboard states separately.
- When a compact filter's trigger makes its purpose clear through text such as “All statuses”, keep the field name available to assistive technology and omit the separate visible label. Check both the initial and selected states.
- Group related information using proximity, aligned baselines, and consistent insets. Give the primary work area a distinct surface when it needs a boundary. Use separators when they prevent row or control ambiguity, and remove them where the spacing already communicates the grouping.
- For a minimal dark direction, use a neutral canvas and a small set of tonal surfaces with readable contrast. Choose a consistent corner radius for panels and controls. Keep the data marks legible and put accents on meaningful state or selection. Tabular digits help comparisons, and ordinary labels can use the interface typeface.
- On mobile, order the finding, required controls, and evidence by task priority. Ensure this order also works in the document. Keep the fields that determine the next action visible. If a dense table needs horizontal scrolling, retain its row identity and provide a discoverable way to reach the remaining columns.
- When mobile rows keep a leading field such as priority, reserve a shared slot using one grid for the list or the same column definition on each row. Keep titles and metadata on a common start edge even if labels such as “High” and “Medium” have different widths. If the slot crowds the title, stack the priority with its record using the same insets across rows. Check the longest real label and the narrowest supported viewport.

## Integrate the catalog into the layout

- Define each region's job and input shape, then open its relevant catalog index. For instance, compare three stage totals with a funnel or aligned bars. A flow requires weighted links. For exact lookup, use a table or labeled values. Navigation and routine controls can come from the project's existing primitives.
- Read the selected profile and map three things explicitly: the data passed to the component, its role in the hierarchy, and any adaptations available through verified props or tokens. Check that the component's defaults still fit the screen at its actual size. Use a simpler presentation when a specialized component cannot meet a real layout or visual requirement.
- Plan the states that the data source and controls can produce. Distinguish first use, an empty filter result, a request failure, and loaded data. Give each a relevant message and recovery action when available. Keep numeric comparisons tied to real inputs and label demo data when presenting it as a product preview.

## Review with the actual content

Use the [design review](design-decisions.md#review-the-render) on a real workflow. Start from the active view, change or clear a filter, operate on a record, and check the resulting scope, visible feedback, and focus. Confirm that exact chart values can be read without relying on hover and that a long name does not obscure the deciding field.

On desktop and mobile, open a record from a filtered list, read a long detail, use the primary action, and return to the list. Check that the row action is discoverable without hover, controls remain reachable on a narrow screen, and any saved change is reflected in the list. With a keyboard, confirm visible focus on the row action, sensible focus on entry, Escape dismissal for modal surfaces, and focus restoration to the trigger or a logical fallback if the row disappears.

Inspect the rendered footer of each drawer or dialog with short and overflowing content. Start with spacing and alignment to group controls, then use a surface change only if the region needs more separation. Remove any inherited divider that serves no task, including lines from the primitive, its wrapper, or a sticky footer style. Keep separators where they resolve real ambiguity, such as distinguishing adjacent rows in a dense table. Compare the initial, changed, and saved states at desktop and mobile widths.

Before adding animation to a chart, inspect the installed version's props and how it matches data points across updates. Use built-in motion when it fits, keep the chart mounted, and preserve series and category identities only where the compared values share a meaningful position. For two complete Monday–Sunday periods, use weekday categories and keep actual dates in the period control and data table. Keep the scale stable when readers compare the periods directly.

Trigger a real dataset change in the browser and verify that the chart briefly renders between the old and new values. Checking the final values alone can miss a jump caused by regenerated keys. Check reduced motion too, with the new values and selection still visible.

## Composition example

An operations dashboard lets reviewers find a record, check its status, and publish a draft. Lead with the record table, and move repeated secondary commands into a row menu.

| Screen role | Component and integration |
| --- | --- |
| Switch between distinct peer panels for one project | [Tabs](../catalog/arc-ui/profiles/tabs.md). Keep global project context above the tab strip. If Draft and Published only constrain the same list, use a [Select](../catalog/arc-ui/profiles/select.md) as a status filter. |
| Narrow the current set of records | Use a single Select for status or a [Filter toolbar](../catalog/arc-ui/profiles/filter-toolbar.md) for several facets. Keep the selected scope visible and preserve it through row actions unless the action inherently changes the view. |
| Compare and scan records | [Sortable data table](../catalog/arc-ui/profiles/sortable-data-table.md). Put name and status early. Use stable row IDs, align comparable fields, and preserve the row action on phones. Put secondary commands in a non-sortable column. |
| Run a secondary row command | [Dropdown Menu](../catalog/arc-ui/profiles/dropdown-menu.md). Place commands in the context of the record. Keep a frequent action visible and use the menu for the remaining related commands. |
| Confirm a consequential change | [Dialog](../catalog/arc-ui/profiles/dialog.md). Name the affected record and consequence. Let the dialog own focus after the row menu closes and return it to the row or filter when the dialog closes. |

Use one source of truth for the filter, visible rows, and counts. With server pagination, sort the full dataset on the server and ensure the table uses that same sort state. On mobile, keep the active view and filter reachable, followed by the record identity, status, and its action. In motion, let the latest interaction lead. A tab change can move its panel, a sort can move the rows, and a menu can reveal its commands. Keep surrounding regions steady and test the full sequence with reduced motion.
