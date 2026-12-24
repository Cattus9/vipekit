# Avatar upload

ID `arc-ui:avatar-upload` · Editors · Pro

**Search terms.** input, upload, image, new, avatar upload, profile photo, profile picture, photo upload, image upload, crop, circular crop, zoom, pinch, drag and drop, progress ring, upload progress, initials, account settings, change photo.

**Use case from Arc docs**

> Profile, account and team member settings where a person sets their own photo.

**Licensed registry.** `@uiarc-pro/avatar-upload` via the [official Pro setup](https://uiarc.dev/docs/ai#pro-access).

**Packages.** motion, lucide-react.

## Documented props

### AvatarUpload

| Prop | Type | Default |
| --- | --- | --- |
| `name` (required) | `string` | – |
| `src` | `string` | – |
| `onUpload` (required) | `(image: Blob, context: { report: (progress: number) => void; signal: AbortSignal; original: File }) => Promise<string \| void>` | – |
| `onRemove` | `() => void` | – |
| `onError` | `(error: { code: "type" \| "size" \| "decode" \| "upload"; message: string }) => void` | – |
| `accept` | `string[]` | `["image/png", "image/jpeg", "image/webp"]` |
| `maxSize` | `number` | `5242880` |
| `size` | `number` | `88` |
| `outputSize` | `number` | `512` |
| `label` | `string` | `"Profile photo"` |
| `hint` | `ReactNode` | – |
| `disabled` | `boolean` | – |
| `className` | `string` | – |
| `style` | `CSSProperties` | – |
| `ref` | `Ref<AvatarUploadHandle>` | – |

[Official preview](https://uiarc.dev/components/avatar-upload) · [Official API, examples, and accessibility](https://uiarc.dev/components/avatar-upload/markdown)
