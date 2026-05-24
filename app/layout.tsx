import type { Metadata } from "next";
import "./globals.css";

const siteTitle = "Don’t Make Us Choose | Nova Rock Petition";
const siteDescription =
  "A respectful fan petition asking Nova Rock to avoid the All Time Low and A Day To Remember schedule overlap.";

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
