# Image Viewer

ID `beui:image-viewer` · React web · Media and comparison

**Use when.** Open a gallery for closer inspection with zoom and navigation.

**Fit and integration check.** Use real image dimensions and useful alt text. Test keyboard, swipe, zoom, focus return and image failure.

## Registry and API snapshot

- Registry [morphing-lightbox.json](https://beui.dev/r/morphing-lightbox.json) · 9 files.
- Entry: `components/motion/morphing-lightbox.tsx`. Selected exports: `ImageViewer`, `MorphingLightbox`, `ImageViewerGallery`, `ImageViewerThumbnail`, `ImageViewerCounter`, `ImageViewerCaption`, `ImageViewerClose`, `ImageViewerPrevious`.
- Packages: `clsx`, `lucide-react`, `motion`, `tailwind-merge`.
- **MorphingLightboxProps.** Required in declaration: `images`. Selected optional props: `value`, `defaultValue`, `onValueChange`, `label`, `thumbnailClassName`, `renderCaption`, `children`.
- **ImageViewerThumbnailProps.** Required in declaration: `imageId`. Selected optional props: `imageClassName`, `children`.
- **ImageViewerContentProps.** Selected optional props: `header`, `children`.

Props list selected declarations from this snapshot, so check inherited attributes and compound parts in the official examples before integrating. Review incoming files, theme dependencies, and usage terms.

[Official docs](https://beui.dev/components/motion/image-viewer) · Registry snapshot checked 2026-12-15.
