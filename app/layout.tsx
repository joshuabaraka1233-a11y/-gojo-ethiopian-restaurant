import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GOJO | Ethiopian Traditional Restaurant · Gigiri, Nairobi",
  description:
    "Explore the Gojo Ethiopian Traditional Restaurant menu, browse authentic Ethiopian dishes and send an order enquiry through WhatsApp. Located at The Gigiri Courtyard, Gigiri Lane, Nairobi.",
  openGraph: {
    title: "GOJO | Ethiopian Traditional Restaurant",
    description:
      "Authentic Ethiopian food, hospitality and culture in Gigiri, Nairobi.",
    type: "website",
    locale: "en_KE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
