import type { Metadata } from "next";
import { Lexend, Sofia_Sans_Extra_Condensed } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import { SOCIAL_IMAGE } from "@/lib/social";
import "./globals.css";

const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin"],
});

const headline = Sofia_Sans_Extra_Condensed({
  variable: "--font-headline",
  subsets: ["latin"],
  weight: "variable",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://fantasyfutbol.co"),
  alternates: {
    canonical: "./",
  },
  title: "Fantasy Fútbol: Fantasy Soccer, Finally Done Right",
  description: "Draft entire clubs from Europe's top 5 leagues. Earn points across every competition: leagues, cups, and Champions League nights.",
  openGraph: {
    type: "website",
    siteName: "Fantasy Fútbol",
    url: "/",
    title: "Fantasy Fútbol: Fantasy Soccer, Finally Done Right",
    description: "Draft entire clubs from Europe's top 5 leagues. Earn points across every competition: leagues, cups, and Champions League nights.",
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    site: "@fantfutbol",
  },
};

const gaId = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${lexend.variable} ${headline.variable} font-sans antialiased`}
      >
        {children}
      </body>
      {gaId && <GoogleAnalytics gaId={gaId} />}
    </html>
  );
}
