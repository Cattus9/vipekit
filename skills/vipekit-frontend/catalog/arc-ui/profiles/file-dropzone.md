# File dropzone

ID `arc-ui:file-dropzone` · Editors · Free

**Search terms.** field, files, react file upload, file dropzone, drag and drop upload, upload with progress, file uploader, dropzone component, multi file upload.

**Use case from Arc docs**

> Attachments and uploads with drag and drop plus a file picker.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/file-dropzone.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### FileDropzone

| Prop | Type | Default |
| --- | --- | --- |
| `accept` | `string` | – |
| `multiple` | `boolean` | `true` |
| `maxFiles` | `number` | `5` |
| `onFilesChange` | `(files: File[]) => void` | – |
| `label` | `string` | `"Add files"` |
| `description` | `string` | `"Drop files here or choose from your device"` |
| `defaultItems` | `FileDropzoneItem[]` | – |
| `onUpload` | `(item: FileDropzoneItem, options: { onProgress: (percent: number) => void; signal: AbortSignal }) => Promise<void>` | – |
| `maxSize` | `number` | – |
| `listPlacement` | `"below" \| "inside"` | `"below"` |
| `note` | `string` | – |
| `dropLabel` | `string` | – |
| `compactAt` | `number` | – |

### FileDropzoneItem

| Prop | Type | Default |
| --- | --- | --- |
| `id` (required) | `string` | – |
| `name` (required) | `string` | – |
| `size` (required) | `number` | – |
| `status` | `FileDropzoneStatus` | – |
| `progress` | `number` | – |
| `error` | `string` | – |
| `retryable` | `boolean` | – |
| `file` | `File` | – |
| `preview` | `string` | – |

[Official preview](https://uiarc.dev/components/file-dropzone) · [Official API, examples, and accessibility](https://uiarc.dev/components/file-dropzone/markdown)
