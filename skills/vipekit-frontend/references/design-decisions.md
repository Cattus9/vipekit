# Design decisions

## Choose a theme from the task

- Honor an explicit theme or the existing product's tokens. When the brief leaves the visual direction open, pick a direction from the audience, the material available, and the page's purpose. State the reason using those inputs. For instance, a quiet internal console can use restrained neutral surfaces and compact tabular figures, while an onboarding screen can use more space and warmer accents to invite exploration.
- Make the direction concrete with a focal element, a density target, type roles, an accent role, and a motion purpose. Check the direction against the actual headline, primary control, and one representative content area before repeating it across the page. If two substantially different directions still fit, compare them briefly and infer a reversible choice. Ask only when an unresolved choice would materially change the work.
- Use the same surface, radius, and focus conventions across imported components. Keep a component's intrinsic behavior when it fits the task. Treat a catalog style label as a cue to inspect its contrast, geometry, motion, and customization options.

## Plan the screen before selecting components

1. **Inventory the task and material.** Identify the audience, the decision or action, and the real data, images, and claims available. Inspect nearby screens and tokens when they exist. Tie metrics and claims to available evidence. Label examples as sample data when they appear in an interactive preview.
2. **Choose a structure appropriate to the task.** A working screen leads with its records, controls, or decision. A marketing page leads with the offer, the strongest relevant material, and the action. Name the first thing a user should understand, then order the supporting groups on desktop and mobile. Remove sections whose only purpose is to fill out a familiar template.
3. **Make a short design plan.** Record the primary region and action, the reading order at both sizes, and which color, weight, or surface distinguishes the primary action, selection, and status. Give each visible line of copy a job. Note any prominent motion and what state change it communicates. Keep the plan proportional to the task.
4. **Build the smallest representative slice.** For a working screen, assemble the primary region with realistic content, one working action, and its result. For a marketing page, assemble the opening section with its actual offer, media where appropriate, and action. View the slice at desktop and mobile widths when browser access is available. Fix the hierarchy, copy, or state behavior before repeating the pattern in other regions.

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
| Responsive layout | Check desktop and phone widths with realistic copy, including a long label. Verify reading order, controlled overflow, and that the deciding field and action remain reachable. |
| Interaction | Walk the main task with keyboard and, where applicable, with pointer or touch. Verify the actual state or data change, the visible result, focus and dismissal, and loading, empty, and error states that the implementation can produce. |
| Motion | Observe the normal and reduced-motion paths. Check that repeated use keeps targets and text readable, and that results and actions remain available with motion reduced. |

Fix functional and accessibility failures in scope before calling the screen ready. For visual patterns such as a dense table or repeated boundaries, keep them when the actual content and workflow justify them. Describe untested states as pending and report which viewports and interactions were checked.

### Copy and layout check

**Treat filler and redundant copy as a review failure.** Remove eyebrows that repeat headings, subtitles that restate the panel's job, labels that duplicate a control's visible context, and paragraphs that exist to fill space. Keep text that adds a fact, clarifies an action, explains a state, or supplies context people need to make a decision. Preserve accessible names and necessary instructions.

When a region feels empty or hard to scan, fix the composition first. Reorder groups, align related controls and content, and use spacing and type hierarchy to clarify their relationship. In a dashboard, move the chart, table, or controls closer to the top if a tall header is delaying the work. Read the rendered page on desktop and mobile. If removing a line changes nothing about what someone understands or can do, remove it. If its removal exposes a layout problem, fix the layout.

## Hero and motion

- For a warm or calm brief, start with image choice, color temperature, type, and spacing. If a reveal helps introduce a focal image, render the complete image by default and keep the headline and primary action immediately available.
- A technical or editorial brief can support a character-grid reveal if it reinforces the subject. Use one focal effect and keep scrolling, reading, and navigation responsive during it.
- For a stateful control, animate the state change that answers the user's action. Preserve an immediate focus indicator and a clear textual or semantic state.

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
