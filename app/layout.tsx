import type { Metadata, Viewport } from "next";
import "./globals.css";
import ImageReload from "@/components/ImageReload";

export const metadata: Metadata = {
  metadataBase: new URL("https://mathematics-s-paul.vercel.app"),
  title: "Mathematics S. Pal | Learn Maths. Crack JEE & Competitive Exams — Ashoknagar",
  description:
    "Learn Maths. Crack JEE & competitive exams at Mathematics S. Pal, Ashoknagar — Classes 8–12 Mathematics (CBSE & ICSE special classes) plus JEE Main & Advanced preparation. Small batches, personal attention. Rated 5.0 on Google (82 reviews).",
  icons: {
    icon: "/sp-favicon-white.png?v=20261216-logo",
    shortcut: "/sp-favicon-white.png?v=20261216-logo",
    apple: "/apple-touch-icon-white.png?v=20261216-logo",
  },
  openGraph: {
    title: "Mathematics S. Pal — Learn Maths. Crack JEE & Competitive Exams",
    description:
      "Learn Maths. Crack JEE & competitive exams — Classes 8–12 Mathematics (CBSE & ICSE special classes) plus JEE Main & Advanced preparation in Ashoknagar.",
    type: "website",
    images: [
      {
        url: "/og-image-white.png?v=20261216-meta",
        width: 1200,
        height: 630,
        alt: "Mathematics S. Pal logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mathematics S. Pal — Learn Maths. Crack JEE & Competitive Exams",
    description:
      "Learn Maths. Crack JEE & competitive exams — Classes 8–12 Mathematics (CBSE & ICSE special classes) plus JEE Main & Advanced preparation in Ashoknagar.",
    images: ["/og-image-white.png?v=20261216-meta"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FFFFFF",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" as="image" href="/images/hero-sir.jpg?v=20261216-herosir" fetchPriority="high" />
        <link rel="preload" as="image" href="/sp-logo-horizontal.png?v=20261216-logo" fetchPriority="high" />
        <link rel="preload" as="image" href="/sp-logo-stacked-light.png?v=20261216-logo" />
      </head>
      <body><ImageReload />{children}</body>
    </html>
  );
}
