import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import "@fontsource-variable/geist";
import "@fontsource-variable/inter";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Vipekit", template: "%s | Vipekit" },
  description: "Tools, inspiration, and reading for your next project.",
  icons: {
    icon: { url: "/images/vipekit-icon.png", type: "image/png", sizes: "64x64" },
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark">
      <body>
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
