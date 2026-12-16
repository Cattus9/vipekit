# Button

ID `beui:button` · React web · Actions and feedback

**Use when.** Trigger an action with a treatment suited to its state and prominence.

**Fit and integration check.** Base fits routine controls. Stateful can show async completion. Reserve visually prominent treatments for a focal action and verify focus, disabled and busy states.

**In a screen.** Assign primary emphasis to the action that advances the current task. Use a link for navigation and keep a brief, verb-led label. Drive the stateful variant from the actual request lifecycle so repeated clicks, errors, and success feedback behave correctly.

## Registry and API snapshot

### Metallic

[Variant documentation](https://beui.dev/components/motion/button/metallic)

- Registry [button-metallic.json](https://beui.dev/r/button-metallic.json) · 8 files.
- Entry: `components/motion/button/metallic.tsx`. Selected exports: `MetallicButton`.
- Packages: `clsx`, `motion`, `tailwind-merge`.
- **MetallicButtonProps.** Selected optional props: `paused`.

### Base

[Variant documentation](https://beui.dev/components/motion/button/base)

- Registry [button-base.json](https://beui.dev/r/button-base.json) · 7 files.
- Entry: `components/motion/button/base.tsx`. Selected exports: `Button`, `ButtonLink`.
- Packages: `clsx`, `motion`, `tailwind-merge`.
- **ButtonProps.** Selected optional props: `variant`, `size`, `pressScale`, `ripple`, `sound`, `children`.
- **ButtonLinkProps.** Selected optional props: `variant`, `size`, `pressScale`, `children`.
- Example: `<Button type="submit">Save changes</Button>`. Keep click and form behavior in the app.

### Stateful

[Variant documentation](https://beui.dev/components/motion/button/stateful)

- Registry [button-stateful.json](https://beui.dev/r/button-stateful.json) · 9 files.
- Entry: `components/motion/button/stateful.tsx`. Selected exports: `StatefulButton`.
- Packages: `clsx`, `lucide-react`, `motion`, `tailwind-merge`.
- **StatefulButtonProps.** Required in declaration: `children`. Selected optional props: `state`, `loadingText`, `successText`, `errorText`, `icon`.

### Magnetic

Consider for one expressive CTA, such as the main action on a creative portfolio. Use the project's Button or Base for formal or clean app controls, including dashboard filters, navigation, form submission, and repeated row actions. If retained, verify a reliable hit target near the edges, stable keyboard focus, and equivalent activation on touch and with reduced motion. Apply the [motion review](../../../references/design-decisions.md#review-prominent-motion).

`MagneticButton` renders a button. Use `ButtonLink` or a project link for navigation. If the brief calls for magnetic styling on a link, verify that a separate motion wrapper preserves the anchor and passes the same target checks.

[Variant documentation](https://beui.dev/components/motion/button/magnetic)

- Registry [button-magnetic.json](https://beui.dev/r/button-magnetic.json) · 10 files.
- Entry: `components/motion/button/magnetic.tsx`. Selected exports: `MagneticButton`.
- Packages: `clsx`, `motion`, `tailwind-merge`.
- **MagneticButtonProps.** Selected optional props: `strength`, `magneticClassName`.

Props list selected declarations from this snapshot, so check inherited attributes and compound parts in the official examples before integrating. Review incoming files, theme dependencies, and usage terms.

[Official docs](https://beui.dev/components/motion/button) · Registry snapshot checked 2026-12-15.
