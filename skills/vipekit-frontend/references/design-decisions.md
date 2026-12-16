# Design decisions

## Choose a theme from the task

- Honor an explicit theme or the existing product's tokens. When the brief leaves the visual direction open, pick a direction from the audience, the material available, and the page's purpose. State the reason using those inputs. For instance, a quiet internal console can use restrained neutral surfaces and compact tabular figures, while an onboarding screen can use more space and warmer accents to invite exploration.
- Make the direction concrete with a focal element, a density target, type roles, an accent role, and a motion purpose. Check the direction against the actual headline, primary control, and one representative content area before repeating it across the page. If two substantially different directions still fit, compare them briefly and infer a reversible choice. Ask only when an unresolved choice would materially change the work.
- Use the same surface, radius, and focus conventions across imported components. Keep a component's intrinsic behavior when it fits the task. Treat a catalog style label as a cue to inspect its contrast, geometry, motion, and customization options.

## Design the screen before styling the component

1. **Start with the task and material.** Identify who uses the screen, what decision or action it supports, and what real data, copy, or imagery is available. In an existing product, inspect nearby screens and tokens and treat explicit project constraints as requirements. In a new product, derive the direction from the user's goal and context.
2. **Set the hierarchy.** Decide what users should notice first, what context must sit beside it, and what can wait. Give each group a purpose. Choose density and reading order for desktop and narrow screens. A focal component may carry the screen when it answers the primary question. Supporting components should take less visual space and attention.
3. **Translate style into observable choices.** Specify typography and number treatment, contrast and color roles, spacing, surface or edge treatment, and when motion is useful. Use only the choices that change this screen. A style label can suggest traits, while the task and existing design system determine which traits to use.

## Fit the selected component into the screen

- **Keep it** when its visible traits already serve the role and the project's tokens. Preserve the component behavior and use the same surrounding typography and spacing as the rest of the screen.
- **Adapt it** when the job and data fit but a visible trait competes with the hierarchy or clashes with the project. Start with the wrapper, semantic tokens, and documented inputs. Check size, contrast, motion, and label placement in context. Name the exact trait and the control that changes it.
- **Use another presentation** when a required trait is intrinsic to the component and the available controls cannot meet it. Keep the data question and compare the cost of an intentional source change against an existing compatible component. Verify the API before proposing a prop or a CSS override.

## Review for generic output

- At the first viewport, check whether the user's main question is clear without interacting. Keep visible only the groups and controls that serve the task, and give any supporting data room to be read.
- Remove repeated claims across eyebrows, headings, descriptions, and labels. Give each visible line a job such as naming the task, adding scope or evidence, explaining a state, or enabling action. Read the mobile layout with real copy and shorten or relocate text that crowds out the primary control or result.
- Look for repeated containers, accents, or effects that compete with the focal content. Keep decoration when it communicates a state, reinforces a real identity, or guides attention to a useful moment.
- Check narrow-screen order, exact data labels, actual control behavior, keyboard states, and reduced motion where relevant. Review the rendered result when there is one, and label untested behavior explicitly.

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
