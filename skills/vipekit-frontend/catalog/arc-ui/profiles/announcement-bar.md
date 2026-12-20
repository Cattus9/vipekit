# Announcement bar

ID `arc-ui:announcement-bar` · Messages · Free

**Search terms.** feedback, new, react announcement bar, top banner, promo banner, site notice bar, dismissible banner, rotating announcements, sale countdown banner.

**Use case from Arc docs**

> Site-wide promotions, launches, or maintenance notices at the top of every page.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/announcement-bar.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### AnnouncementBar

| Prop | Type | Default |
| --- | --- | --- |
| `messages` (required) | `Announcement[]` | – |
| `id` | `string` | – |
| `open` | `boolean` | – |
| `defaultOpen` | `boolean` | `true` |
| `onOpenChange` | `(open: boolean) => void` | – |
| `index` | `number` | – |
| `defaultIndex` | `number` | `0` |
| `onIndexChange` | `(index: number) => void` | – |
| `interval` | `number` | `6000` |
| `autoPlay` | `boolean` | `true` |
| `controls` | `boolean` | `false` |
| `dismissible` | `boolean` | `true` |
| `tone` | `"neutral" \| "inverted"` | `"neutral"` |
| `onAction` | `(announcement: Announcement) => void` | – |
| `onCountdownEnd` | `(announcement: Announcement) => void` | – |
| `label` | `string` | `"Announcements"` |
| `className` | `string` | – |
| `ref` | `Ref<HTMLElement>` | – |

### clearAnnouncementDismissal

| Prop | Type | Default |
| --- | --- | --- |
| `id` (required) | `string` | – |

[Official preview](https://uiarc.dev/components/announcement-bar) · [Official API, examples, and accessibility](https://uiarc.dev/components/announcement-bar/markdown)
