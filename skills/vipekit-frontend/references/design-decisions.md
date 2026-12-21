# Design decisions

## Choose a theme from the task

- Honor an explicit theme or the existing product's tokens. When the brief leaves the visual direction open, pick a direction from the audience, the material available, and the page's purpose. State the reason using those inputs. For instance, a quiet internal console can use restrained neutral surfaces and compact tabular figures, while an onboarding screen can use more space and warmer accents to invite exploration.
- Make the direction concrete with a focal element, a density target, type roles, an accent role, and a motion purpose. Check the direction against the actual headline, primary control, and one representative content area before repeating it across the page. If two substantially different directions still fit, compare them briefly and infer a reversible choice. Ask only when an unresolved choice would materially change the work.
- Use the same surface, radius, and focus conventions across imported components. Keep a component's intrinsic behavior when it fits the task. Treat a catalog style label as a cue to inspect its contrast, geometry, motion, and customization options.

## Plan the screen before selecting components

1. **Inventory the task and material.** Identify the audience, the decision or action, and the real data, images, and claims available. Inspect nearby screens and tokens when they exist. Tie metrics and claims to available evidence. Label examples as sample data when they appear in an interactive preview.
2. **Choose a structure appropriate to the task.** A working screen leads with its records, controls, or decision. A marketing page leads with the offer, the strongest relevant material, and the action. Name the first thing a user should understand, then order the supporting groups on desktop and mobile. Remove sections whose only purpose is to fill out a familiar template.
3. **Map the regions.** For each major area, name its job, the data or controls it needs, its visual priority, and its position at desktop and phone widths. Identify what shares an alignment edge, which regions must remain visible, and what scrolls. Reuse the existing shell and choose additions from the real workflow. Use the [layout hints](#layout-hints-by-task) to compare plausible arrangements before choosing components.
4. **Build the smallest representative slice.** For a working screen, assemble the primary region with realistic content, one working action, and its result. For a marketing page, assemble the opening section with its actual offer, media where appropriate, and action. View the slice at desktop and mobile widths when browser access is available. Fix the hierarchy, copy, or state behavior before repeating the pattern in other regions.

### Layout hints by task

Use the behavior and content in the brief to select a starting layout. A single product may use different layouts across its screens. Combine patterns when users need both tasks in the same interaction and keep the primary task visually dominant.

| When the user needs to | Consider | What decides whether it fits |
| --- | --- | --- |
| Find a record and compare values across rows | A list or table with a nearby search and filter toolbar | Show the fields that drive the decision early. Use a grid when visual recognition carries more of the task than exact column comparison. |
| Inspect the current selection and keep scanning the source | A list with a detail pane at wider widths | Keep both visible only when the user repeatedly moves between them and both stay readable. At narrow widths, use a detail view or drawer with a reliable way back. |
| Decide which item to act on next | A prioritized queue with the next action close to the highest-priority item | Lead with the fields that explain priority, such as severity, impact, or age. When an action removes an item from the queue, keep the next item reachable and give keyboard focus a useful destination. |
| Understand change over time and check exact values | A leading trend with a compact comparison and an exact-value table | Give the trend space when the shape matters. Keep periods and filters consistent across the chart and table. On narrow screens, keep exact values easy to reach, for example through an in-page link. |
| Complete a focused task in a sequence | A form or step flow, with a summary nearby when it affects decisions | Keep the current action reachable. Add steps when dependencies or navigation make a single form harder to use. |
| Understand an offer, then act | An opening section that shows what is offered and gives a next action | Choose the sequence of proof, detail, or imagery from what the visitor needs to decide. |

Give related labels, controls, and content a shared inset. Start with the project's type and spacing tokens. Use proximity for related items, more separation where the task changes, and width and contrast to make the main region easy to find. Size columns against their actual content and test what happens with longer labels, more rows, and a narrow viewport. Match density to how often and how quickly the interface is used.

## Fit the selected component into the screen

- **Keep it** when its visible traits already serve the role and the project's tokens. Preserve the component behavior and use the same surrounding typography and spacing as the rest of the screen.
- **Adapt it** when the job and data fit but a visible trait competes with the hierarchy or clashes with the project. Start with the wrapper, semantic tokens, and documented inputs. Check size, contrast, motion, and label placement in context. Name the exact trait and the control that changes it.
- **Use another presentation** when a required trait is intrinsic to the component and the available controls cannot meet it. Keep the data question and compare the cost of an intentional source change against an existing compatible component. Verify the API before proposing a prop or a CSS override.

## Review the render

| Check | What to look for and fix |
| --- | --- |
| Hierarchy | Find the main task in the first viewport. If routine actions, selected state, and primary action have equal weight, rebalance them through position, typography, or semantic tokens. |
| Copy and structure | Apply the [copy and layout check](#copy-and-layout-check) on desktop and mobile. |
| Surfaces and color | Check whether repeated borders, cards, or accents fragment the layout. Use spacing and aligned content to group ordinary rows. Keep boundaries where they aid scanning. Ensure that selection and status are understandable without color alone. |
| Responsive layout | Check desktop and phone widths with realistic copy, including a long label. Scroll each overflowing region and verify the planned header, navigation, and action behavior. Check reading order, overflow, and access to the deciding field and action. |
| Interaction | Walk the main task with keyboard and, where applicable, with pointer or touch. Verify the actual state or data change, the visible result, focus and dismissal, and loading, empty, and error states that the implementation can produce. |
| Motion | Observe the normal and reduced-motion paths. Check that repeated use keeps targets and text readable, and that results and actions remain available with motion reduced. |

Fix functional and accessibility failures in scope before calling the screen ready. For visual patterns such as a dense table or repeated boundaries, keep them when the actual content and workflow justify them. Describe untested states as pending and report which viewports and interactions were checked.

### Audit the changed interface

Use the relevant checks below on the changed files and the rendered workflow. This pass applies to small edits as well as new screens.

| When the change includes | Verify |
| --- | --- |
| Actions, links, or overlays | Use native controls where possible. Check accessible names, keyboard operation, visible focus through scrolling, and focus return after dismissal. On touch, test the whole visible target. |
| Forms or data mutations | Keep input on failure, show feedback near the affected control, and announce relevant asynchronous updates. Check pending, success, and error states. For destructive actions, choose confirmation or undo according to reversibility. |
| Search, navigation, or filtering | When state should be shareable or recoverable, test deep links, refresh, and Back/Forward. Verify that returning to a list restores useful context. |
| Real content or dense data | Test long and localized text, browser zoom, and narrow layouts. Make values easy to compare with consistent formatting and aligned digits where appropriate. |
| Motion | Test repeat and interruption with fast input. Name the properties a transition should affect and verify an equivalent reduced-motion path. |

For each failure, identify the affected state, how to reproduce it, and the source file and line when known. Fix and recheck the affected flow on both desktop and mobile when the change is responsive.

### Copy and layout check

**Treat filler and redundant copy as a review failure.** Remove eyebrows that repeat headings, subtitles that restate the panel's job, labels that duplicate a control's visible context, and paragraphs that exist to fill space. Review badges by their meaning and source. Keep one when it communicates a real state, a selection, or provenance that affects the user's interpretation. Put its label next to the relevant decision. Preserve accessible names and necessary instructions.

When a region feels empty or hard to scan, fix the composition first. Reorder groups, align related controls and content, and use spacing and type hierarchy to clarify their relationship. In a dashboard, move the chart, table, or controls closer to the top if a tall header is delaying the work. Read the rendered page on desktop and mobile. If removing a line changes nothing about what someone understands or can do, remove it. If its removal exposes a layout problem, fix the layout.

### Fix visible layout failures before handoff

Check these on the real screen at desktop and mobile widths after adding representative content. Fix the pattern where it originates and recheck the affected state.

| Failure you can observe | Correction to try |
| --- | --- |
| A greeting, banner, or run of summary cards pushes the primary task out of reach on a frequent-use screen. | Bring the working region and its controls forward. Keep a summary when it changes what the user does next. |
| Every region competes for attention through equal card sizes, strong accents, or repeated icon tiles. | Give the primary region the space it needs and reduce the emphasis of supporting groups. Remove nested surfaces when spacing and alignment express the grouping. |
| The sidebar, header, and content feel disconnected because text edges or repeated controls drift. | Align comparable edges and control rows with shared layout tokens. Measure uncertain alignment in the browser and adjust the shared layout. |
| A header, sidebar, or leading action disappears during a flow that requires it. | Check the intended scroll owner and persistent position. Test a long list or short viewport and keep focus and the last item reachable. |
| Narrow layouts repeat the desktop structure and bury the next action or hide essential context. | Reorder by task priority. Use disclosure or a drawer when it keeps the context and action reachable. Check visible state, close behavior, and focus return. |

The finish check should exercise the primary action and show its result. Report the viewports and interactions actually checked. When browser verification is unavailable, report the pending checks.

## Hero and motion

- For a warm or calm brief, start with image choice, color temperature, type, and spacing. If a reveal helps introduce a focal image, render the complete image by default and keep the headline and primary action immediately available.
- A technical or editorial brief can support a character-grid reveal if it reinforces the subject. Use one focal effect and keep scrolling, reading, and navigation responsive during it.
- For a stateful control, make the result of the user's action visible. Preserve an immediate focus indicator and a clear textual or semantic state.
- For a transient toast, check the catalog for a fitting notification primitive, such as the [Arc UI Toast](../catalog/arc-ui/profiles/toast.md). Use its supported motion or give the existing toast a short opacity or position transition. Keep the message available immediately to assistive technology and readable without motion. Verify reduced motion, repeated notifications, and that the toast does not cover the next action. Inline feedback that stays beside the affected field can remain static.

### Choose motion from the interaction

- Identify a meaningful transition once the screen's actions are known. Opening a detail drawer can use a short transition to clarify where the view changed. Frequently repeated controls should update immediately with a stable hit area.
- Use the chosen component's supported motion first. CSS transitions suit simple focus-adjacent visual feedback and short fades. Use the existing Motion dependency or a verified catalog component when a transition needs coordinated layout or presence. Keep working regions steady and skip decorative effects in repeated actions.
- Exercise the action in the browser. Check that rapid input remains responsive, focus stays visible, and reduced motion produces the same state and feedback. If a brief asks for motion, demonstrate it on a task-relevant state change or explain the concrete constraint after inspecting the chosen implementation.

### Review prominent motion

Use this review for pointer-follow effects, 3D tilt, parallax, continuous decorative motion, or a transition that dominates the viewport. Ordinary focus and press feedback can follow the project's existing controls.

1. **Check the setting.** In formal, restrained, or frequently used work screens, use stable controls with direct feedback for actions such as save, filter, navigate, and confirm. Keep decorative pointer-follow and tilt out of these working regions. Consider either effect for a single focal element when the brief calls for expressive interaction and the visual treatment supports the audience and task.
2. **Check competing effects.** Identify what the effect helps the user notice or understand. Use one attention-dominant effect per viewport by default. If another effect already carries that role, simplify the candidate or use its static equivalent. Keep essential text and controls steady while nearby effects run.
3. **Check behavior in the rendered context.** For pointer effects, test entry and exit near the target edges and a fast click. The hit area and visible focus must remain reliable. On touch and with reduced motion, make the same action available through a stable presentation. For scroll or looping effects, verify normal reading and navigation and keep essential content available in the static state.

Use the simpler variant if an effect fails a relevant check and the profile's supported controls cannot correct it. For proposal-only work, describe the checks as pending.

## Charts and data

- Match the mark to the question. Use a line for a time trend, bars for category comparisons, and a table for lookup or precise comparison.
- Put units and the period beside the chart. Color alone should never carry a series distinction or status. Provide sufficient contrast and an equivalent way to read the important values.
- Select a specialized chart when it serves a real data question, such as flows between stages. Confirm the data shape and accessible fallback before adding the dependency.

## Design references

- The screen plan and rendered review draw on Taste Skill's workflow for matching composition to the page type and using a copy lint pass to catch repeat actions and stock phrasing. [Taste Skill](https://github.com/Leonxlnx/taste-skill)
- The task-first distinction between a working screen and a marketing page, with separate checks for each, draws on Hallmark. [Hallmark](https://github.com/Nutlope/hallmark)
- The checks for repeated containers, excessive copy, and controls that appear functional without changing anything draw on anti-slop. [anti-slop UI](https://github.com/miqdadbadjuber/anti-slop/blob/main/skills/antislop-ui/SKILL.md)
- The interaction audit draws on Vercel's living interface guidelines and its scoped review command. Use the upstream detail for questions that the local checklist does not cover. [Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines) · [Review command](https://github.com/vercel-labs/web-interface-guidelines/blob/main/command.md)
