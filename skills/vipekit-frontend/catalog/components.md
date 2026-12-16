# Collection snapshot

Start with a component's job. Style is a secondary cue and can change with the project's tokens. The Collection supplies the sources. Selection notes are Vipekit's guidance.

| Component or candidate | Job and fit | Compatibility and selection notes |
| --- | --- | --- |
| [shadcn/ui Button](https://ui.shadcn.com/docs/components/button) | Primary or secondary actions in forms and navigation | React and Tailwind. Reuse the project's Button when it already meets the interaction requirements. Use a link for navigation. |
| [shadcn/ui Chart](https://ui.shadcn.com/docs/components/chart) | Show change over time with a line chart, or compare discrete values with bars | React and Recharts. Check the chart example for the project's shadcn base. For exact values, use a table or expose them alongside the chart. |
| [Arc UI](https://uiarc.dev/) | Candidate source for a specific animated React control, such as a button with a state change | Confirm the individual item and its availability before adding it. A routine CTA can use the existing Button. |
| [ASCII Reveal](motion/ascii-reveal/README.md) | ASCII loading placeholders, content reveals, and experimental backgrounds | React web. Check package availability and keep prominent effects scoped to one focal region. |
| [Hugeicons](https://hugeicons.com/) | A consistent icon family when a project needs symbols missing from its current set | Verify the React package and the availability of each icon. Match stroke and optical size, and keep existing icons when they already cover the need. |

## Catalog by component kind

- **Charts** — Read the [chart selection index](charts/README.md) to route the job and input shape to individual profiles.
- **Animated UI and effects** — Read the [beUI motion index](motion/README.md) for actions, forms, navigation, overlays, content, media, and effects. Open the relevant job and then the shortlisted profile.
- Read the [catalog conventions](README.md) when researching, adding, or refreshing entries.
