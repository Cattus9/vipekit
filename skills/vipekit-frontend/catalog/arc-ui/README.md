# Arc UI

This snapshot covers the 142 entries in the official Components sidebar. Open the relevant group and read only the profiles needed for the current task.

## Selection notes

- **Actions.** Use a regular Button for a single command, Action Button for an async commit whose result belongs on the control, and Split Button when one default action has close variants. Keep repeated dashboard controls restrained.
- **Form choices.** Use Select for a compact known list, Combobox for search, and Multi-select when several choices can be active. Use a single-date picker or a range picker according to the stored value.
- **Disclosure.** Keep short help in a tooltip, adjacent controls in a popover, supporting details in a drawer, and interruptive tasks in a dialog. Preserve focus and Escape behavior.
- **Data.** Match chart marks to the question and available data. Use Funnel Chart for ordered stage totals and Sankey Flow for weighted links. Use sortable tables when exact lookup or comparison is the main job.
- **Expressive effects.** Use text and gesture effects only when they add feedback or support a focal interaction. Keep essential text visible and preserve reliable targets for keyboard, touch, and reduced motion.

| Group | Entries |
| --- | ---: |
| [Buttons](buttons.md) | 11 |
| [Gestures](gestures.md) | 3 |
| [Menus](menus.md) | 3 |
| [Text fields](text-fields.md) | 8 |
| [Special inputs](special-inputs.md) | 8 |
| [Selects](selects.md) | 5 |
| [Toggles](toggles.md) | 8 |
| [Sliders](sliders.md) | 6 |
| [Pickers](pickers.md) | 6 |
| [Editors](editors.md) | 4 |
| [Navigation](navigation.md) | 5 |
| [Expand](expand.md) | 5 |
| [Overlays](overlays.md) | 8 |
| [Messages](messages.md) | 6 |
| [Progress](progress.md) | 6 |
| [Avatars](avatars.md) | 5 |
| [Cards](cards.md) | 4 |
| [Charts](charts.md) | 14 |
| [Advanced charts](advanced-charts.md) | 9 |
| [Tables](tables.md) | 7 |
| [Activity](activity.md) | 3 |
| [Media](media.md) | 3 |
| [Text effects](text-effects.md) | 5 |

## Integration

Reuse the project’s suitable primitives. Arc components use CSS modules and shared tokens. Review the [Arc foundation](https://uiarc.dev/r/arc-foundation.json) before loading its stylesheet globally, and verify shared color and focus variables in the existing theme. Free entries have public registry URLs. Pro entries need an authorized license. Apply the [motion review](../../references/design-decisions.md#review-prominent-motion) for prominent effects.

Before assembling several controls, assign the visual roles for the current task, selected filter, routine row action, and confirmation. Check how the roles look together in the render. Map motion to the corresponding state change, such as selected value, modal entry, or an item moving after publication. Keep repeated controls steady and check the combination with reduced motion.

[Official sidebar](https://uiarc.dev/components/button) · [Arc documentation index](https://uiarc.dev/llms.txt) · [Public registry](https://uiarc.dev/r/registry.json)
