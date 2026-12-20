# Signature pad

ID `arc-ui:signature-pad` · Editors · Free

**Search terms.** inputs, new, react signature pad, signature capture, draw signature, e-signature field, pressure sensitive ink, signature to png, sign here component.

**Use case from Arc docs**

> Contracts, delivery confirmations, and consent forms that need a drawn signature.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/signature-pad.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### SignaturePad

| Prop | Type | Default |
| --- | --- | --- |
| `signer` | `string` | – |
| `hint` | `string` | `"Sign here"` |
| `defaultColor` | `"black" \| "blue" \| "violet"` | `"black"` |
| `defaultWidth` | `"fine" \| "medium" \| "bold"` | `"medium"` |
| `onChange` | `(strokes: InkStroke[]) => void` | – |
| `fileName` | `string` | `"signature"` |
| `label` | `string` | `"Signature pad"` |
| `className` | `string` | – |

### signatureToSvg

| Prop | Type | Default |
| --- | --- | --- |
| `strokes` (required) | `InkStroke[]` | – |

### signatureToPng

| Prop | Type | Default |
| --- | --- | --- |
| `strokes` (required) | `InkStroke[]` | – |
| `scale` | `number` | `3` |

[Official preview](https://uiarc.dev/components/signature-pad) · [Official API, examples, and accessibility](https://uiarc.dev/components/signature-pad/markdown)
