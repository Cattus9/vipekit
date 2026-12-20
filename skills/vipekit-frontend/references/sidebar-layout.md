# Sidebar layout

Apply this guide when the task includes a sidebar. Follow the existing product's density and behavior unless the brief calls for a change. Choose collapse, disclosure, or a mobile drawer when the workflow benefits from it. The measurements below are tools for alignment and review.

## Set the role and alignment

- Before changing an existing sidebar, inspect its destinations, filters, active and expanded states, responsive behavior, and current dimensions. Identify which interactions are already in use. Record the existing row height, insets, spacing between groups, icon centers, label starts, and positions of counts or trailing actions. Preserve the user's preferred density unless a change is requested.
- For a new sidebar, determine the navigation hierarchy and group items by the decisions or tasks they support. Place frequently used items where they are easy to find. Add a group heading when it clarifies the contents. Keep group names and item labels short and specific.
- Decide whether the sidebar changes destinations, filters the current view, or both. Label groups where they help people find an item or understand scope. Use the appropriate navigation or filter semantics for the active state. For a mixed sidebar, separate the groups by task.
- Start with shared project tokens for the rail inset, row height, icon slot, icon-to-label gap, and control radius. Give rows a common layout with a fixed leading slot, a flexible label, and an optional trailing slot. Use that leading axis for equivalent icons, workspace marks, and footer avatars where they form part of the same column.
- Choose icon size and stroke from the existing product's navigation first. A shared SVG box size alone does not guarantee equal perceived size: compare the visible glyph, stroke weight, contrast, and surrounding padding at the actual rendered size. In Vipekit, 16 px Lucide icons are a useful starting reference; adjust other icon sets optically when their artwork occupies less of the box. Check both expanded and collapsed states without changing the row height or hit target just to enlarge the glyph.
- Align peer label starts and reserve trailing space so long labels cannot collide with counts or controls. Give trailing items a common right edge. Use tabular digits and right-align counts when users compare their values. Allow enough width for realistic labels and multi-digit counts.
- Align the sidebar header and adjoining top bar on the same centerline when they form a continuous shell. Keep related rows close and separate functional groups with spacing. Choose density from the existing design system, actual content, and input method. Preserve comfortable touch targets.
- For alignment-only polish, start with the existing row height, padding, and group spacing. Change density when the brief calls for it or the rendered layout shows a concrete usability issue. Sidebar Polish uses 28, 32, and 40 px as example row heights and groups adjacent rows without an extra gap. Treat those dimensions and spacing as reference points, and verify the result against the current product and the user's preferred density.

For symmetric rows with an outer inset `P` and a square control slot of side `H`, the leading icon center is `P + H / 2` from the inline-start edge. Its mirrored trailing center uses the same offset from the inline-end edge. If the icon is centered in a slot of width `I` and the gap after it is `G`, the label starts at the leading center plus `I / 2 + G`. A grid or shared component can express the same alignment without absolute positioning. Use the geometry as a starting point and check it with the project's actual icon set and typography.

Use consistent slots even when a row has no icon or count. Let the label column shrink with `min-width: 0`; keep the full label available when its visible text is truncated. Check one-, two-, and three-digit counts, long labels, and icons whose visible shapes do not fill their bounding boxes. Optical adjustments should be local and justified by the rendered glyph. Check right-to-left alignment when the product supports it.

## Keep interaction steady

- Use hover and selection surfaces that keep items in place. Preserve a visually distinct keyboard focus ring. If groups can expand, use a control with an exposed expanded state and keep items in closed groups out of the tab order. Use short motion for the disclosure and honor reduced motion.
- Add an icon-only rail when reclaiming workspace width helps the user and destinations remain identifiable. Keep icons on their axis and rows at the same vertical positions during width changes. Keep accessible names for icon-only controls and make labels discoverable by keyboard. Preserve important status or counts in an equivalent form.
- Choose the narrow layout by the task. A drawer can preserve full labels and filters when the rail would obscure their meaning. Check dismissal and focus return for an overlay, and keep the current destination or filter easy to find.

### When implementing collapse

- Decide what is collapsing. An expandable group reveals a nested list, an icon rail reduces persistent navigation width, and a mobile drawer presents navigation in an overlay or disclosure. Choose semantics and focus behavior for the actual interaction. Persist a user's explicit preference when the product already supports it.
- Use a keyboard-operable toggle that exposes `aria-expanded` and identifies the controlled region. Keep the active destination or filter identifiable in both states. When labels become visually hidden, retain each control's accessible name and make its full label available on keyboard focus as well as hover.
- For an icon rail, keep the leading axis and row centers steady as width changes. Reserve section-heading space if removing it would make rows jump. Hide inactive content from keyboard focus when it is no longer available. Preserve meaningful counts with an accessible equivalent. Choose a visible count or another representation according to the user's task.
- Let the width respond immediately and coordinate label visibility with the transition. Check that changing width does not cause label wrapping, overlapping controls, or expensive page-wide layout work. If animation is disruptive or the layout is expensive, simplify the transition. Respect reduced motion and keep the final states usable without animation.
- For a modal mobile drawer, use dialog semantics, move focus inside on open, contain focus while open, support Escape and a visible close control, and restore focus to the trigger on dismissal. For an inline disclosure, keep normal document focus order and expose the expanded state. Use the behavior that matches the chosen component.
- If a group is closed while focus is inside it, move focus to its toggle. Ensure visually hidden controls cannot receive focus and closed content does not remain exposed as active navigation. A tooltip can supplement the accessible name and must be reachable by keyboard, dismissible, and remain visible when pointed at.

### Motion decisions

- State what the transition communicates. Selection and focus should appear immediately. Let hover change color or surface without moving the hit target. For a group disclosure, coordinate the content reveal and chevron with the same state.
- For an animated rail, measure whether the content and toggle remain correctly positioned throughout the transition, including rapid open-close reversal. Keep labels readable until they fade or fit them without wrapping. Avoid moving every child independently. If width animation causes noticeable reflow or jank, use a simpler transition suited to the existing shell.
- With reduced motion, reach the same open or closed state immediately or through a brief fade. Preserve focus, labels, status, and the result of the interaction in both settings.

## Verify in the browser

1. For existing UI, measure representative rows with DOM bounds. Compare leading icon centers, label starts, trailing alignment, and the header centerlines where applicable. Fix drift in the shared row layout or tokens.
2. Check desktop and mobile with long labels, multi-digit counts, and enough items to scroll. Verify readable selection, accessible names, and focus indicators and tooltips that remain visible near clipped edges.
3. If collapse or disclosure exists, exercise open, close, and rapid reversal with pointer, touch, keyboard, and reduced motion. Check focus, row positions, clipping, and whether the selected destination and important status remain available. For a modal drawer, also verify Escape, focus containment, and focus return.
4. Change or simulate representative content, including long labels and counts above 99. Check that labels do not overlap the trailing column, rows remain aligned, and navigation remains usable when the list scrolls. Test keyboard focus on items near the top and bottom of the scroll container.
5. Compare the final result with the original sidebar and the stated brief. Report the widths and interactions checked and any unverified state. Keep a visual or behavioral change only when it serves the requested task.

Adapted from [Sidebar Polish by Julian Romli](https://raw.githubusercontent.com/julianromli/ai-skills/main/skills/sidebar-polish/SKILL.md).
