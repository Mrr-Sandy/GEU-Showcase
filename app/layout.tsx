import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "./globals.css";

export const metadata: Metadata = {
  title: "GEU Build Hub · Student projects at Graphic Era, Dehradun",
  description:
    "The official student project showcase of Graphic Era (Deemed to be University), Dehradun. See what students build across CS, Mechanical, ECE and Research, and how each project works.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
