# Interface audit

Use this after the [design review](design-decisions.md#review-the-render), or directly for a scoped UI review. Identify the affected route, controls, and expected state changes. Inspect the actual component, inherited styles, and state handlers, including registry defaults. Then run the relevant browser checks below. Read only the sections that match the changed flow.

For responsive work, start with the project's representative desktop and phone sizes. If none are defined, 1440 and 390 CSS pixels are reasonable starting points. Add a narrower viewport, a short height, text zoom, or a long real label when those conditions could hide a control or change the reading order. Simulated touch and a physical device provide different evidence. Report which one was used.

## Keyboard, pointer, and touch

- Inspect the control's role, accessible name, and current state. Use native links for navigation and native buttons for actions. Keep a visible label where users need one, and give an icon-only control a name that identifies its purpose and record. Native activation and a tested primitive already provide keyboard behavior where applicable.
- Tab through the route and activate the primary action. Follow the focus indicator while scrolling, including under sticky headers and footers. When a modal opens, verify initial focus, tab containment, dismissal, and focus return. If the trigger disappears after an action, prefer the next relevant row or the active filter over sending focus to the top of the page by default.
- Tap the visible edges of compact controls and check that adjacent targets are distinct. Use roughly 44 CSS pixels as a starting point for touch controls. Exercise any gesture through a visible alternative and with a keyboard. Check that a scrollable drawer can reach its first and last controls and that the keyboard or safe-area inset does not cover the footer.

## Forms, state, and feedback

- Test the ordinary path, a retryable error, and repeated submission while a request is pending when relevant. Preserve input on failure, associate errors with the relevant field, and make the next step clear. Keep the operation recognizable during a pending state and prevent duplicate side effects. Check that labels, input types, autocomplete, and mobile keyboard hints match the task. Allow paste and browser zoom. For small mobile text inputs, check focus behavior in Safari if available.
- Exercise cancellation after editing. Close a drawer with each supported dismissal path, and try navigating away when the workflow supports it. If a change would be lost, offer a safe way to keep editing or explicitly discard it. For a destructive operation, pick confirmation or recoverable undo according to the consequence and verify that path.
- Check the result in the working region as well as the toast. If a change moves an item out of the active view, tell the user what changed and why the row disappeared. Keep the filter unless advancing the flow requires changing it. Use a live region for status updates, provide error recovery near the affected control, and check that a toast stays legible and clear of the next action.
- Test a filtered or paginated list from a direct URL, refresh, and Back/Forward when the view needs to be shareable or recoverable. Check selection, pagination, and scroll restoration where those states matter. Keep unsaved form values and purely transient UI state out of shareable URLs.

## Content, layout, and theme

- Try empty data, zero results, and unusually long or translated content. Check wrapping, reading order, overflow, and whether essential values survive truncation. Format dates, currency, and quantities using the user's locale and align digits where values need comparison.
- If themes or media are in scope, inspect supported themes, including native controls and focus contrast. Use a reserved aspect ratio for images and video, and check that important text, state, or instructions can still be understood when a visual is absent. Verify media controls and alternatives where relevant.

## Motion and rendering

- Trigger the transition twice in quick succession and exercise the same action with reduced motion. Check that the control remains usable and the final state agrees in both paths. Inspect the actual animated properties, reducing broad transitions to the intended properties. For notifications, start with a suitable catalog primitive or a short transition on the existing toast. Keep the message readable regardless of animation.
- When work adds image-heavy content, charts, or a large list, test with realistic data volume and a throttled load if the browser supports it. Look for layout jumps, blocked input, and unnecessary work during scrolling. Reserve media space and defer offscreen assets when appropriate. Measure a slow list before choosing pagination or virtualization. Recheck keyboard access and focus if rows are virtualized. In server-rendered React, refresh the affected route and watch for hydration errors or lost input and focus.

## Example workflow and reporting

For a record table with a status filter, open a row from the Actions column, change its status, and attempt to close without saving. Choose to keep editing and check that the draft and focus are restored. Reproduce a save failure in a test session, then retry and save a status that no longer matches the filter. Verify the explicit feedback, the unchanged filter, the new row state when the filter is cleared, and a useful focus destination. Repeat on a phone-sized viewport and exercise the toast with and without motion.

Report the observed behavior, the route and state needed to reproduce it, its effect on the task, and the source location when known. Prioritize blocked tasks, unintended data loss, and inaccessible controls ahead of cosmetic polish. Report which checks were run and any relevant checks that remain pending. A code inspection can support a finding about implementation. Actual keyboard, touch, or screen reader behavior needs evidence from the corresponding test.

Adapted from Vercel's [Web Interface Guidelines](https://vercel.com/design/guidelines) and [scoped review command](https://github.com/vercel-labs/web-interface-guidelines/blob/main/command.md).
