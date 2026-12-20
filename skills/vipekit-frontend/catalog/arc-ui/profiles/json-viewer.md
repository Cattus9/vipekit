# JSON viewer

ID `arc-ui:json-viewer` · Tables · Free

**Search terms.** data, new, react json viewer, json tree, json inspector, collapsible json, json explorer, copy json path, search json, api response viewer.

**Use case from Arc docs**

> Inspecting a JSON payload in a developer dashboard, such as webhooks or API logs.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/json-viewer.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### JsonViewer

| Prop | Type | Default |
| --- | --- | --- |
| `data` (required) | `unknown` | – |
| `rootName` | `string` | `"root"` |
| `defaultExpandDepth` | `number` | `1` |
| `expanded` | `string[]` | – |
| `defaultExpanded` | `string[]` | – |
| `onExpandedChange` | `(paths: string[]) => void` | – |
| `searchable` | `boolean` | `true` |
| `query` | `string` | – |
| `defaultQuery` | `string` | `""` |
| `onQueryChange` | `(query: string) => void` | – |
| `pageSize` | `number` | `50` |
| `copyable` | `boolean` | `true` |
| `onCopy` | `(detail: JsonViewerCopyDetail) => void` | – |
| `onSelect` | `(detail: { path: string; value: unknown; type: JsonValueType }) => void` | – |
| `showPath` | `boolean` | `true` |
| `maxHeight` | `number \| string` | `420` |
| `label` | `string` | `"JSON"` |
| `className` | `string` | – |
| `ref` | `Ref<HTMLDivElement>` | – |

[Official preview](https://uiarc.dev/components/json-viewer) · [Official API, examples, and accessibility](https://uiarc.dev/components/json-viewer/markdown)
