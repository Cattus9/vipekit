export const collectionCategories = {
  design: "Design inspiration",
  components: "UI components",
  motion: "Motion & video",
  icons: "Icons",
  tools: "Tools",
  agents: "AI & agents",
  "3d": "3D & CAD",
  type: "Typography",
  learning: "Reading & learning",
} as const;

export type CollectionCategory = keyof typeof collectionCategories;

export type CollectionLink = {
  name: string;
  mark: string;
  href: string;
  category: CollectionCategory;
  description: string;
  featured?: boolean;
  honorable?: boolean;
  previewImage?: string;
};

export const collectionLinks: readonly CollectionLink[] = [
  { name: "CUI", mark: "C", href: "https://yappologistic.github.io/CUI/", category: "design", description: "Native C components and inspiration for Vipekit’s canvas hero.", featured: true },
  { name: "Arc UI", mark: "Arc", href: "https://uiarc.dev/", category: "components", description: "Animated React components and interface blocks.", featured: true },
  { name: "shadcn/ui", mark: "shadcn/ui", href: "https://ui.shadcn.com/", category: "components", description: "Customizable React components with source code.", featured: true },
  { name: "Hallmark", mark: "H", href: "https://github.com/Nutlope/hallmark", category: "agents", description: "A design and interface audit skill for coding agents.", featured: true },
  { name: "Awwwards", mark: "W.", href: "https://www.awwwards.com/", category: "design", description: "A gallery of web design, layouts, and interactions." },
  { name: "Cursor", mark: "Cursor", href: "https://cursor.com/", category: "agents", description: "A code editor with integrated coding agents." },
  { name: "Geist", mark: "Aa", href: "https://vercel.com/font", category: "type", description: "A sans and monospace font family by Vercel." },
  { name: "MDN Web Docs", mark: "MDN", href: "https://developer.mozilla.org/", category: "learning", description: "A reference for HTML, CSS, JavaScript, and web APIs." },
];
