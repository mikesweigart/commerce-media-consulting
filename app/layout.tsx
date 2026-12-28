import type { Metadata, Viewport } from "next";
import { Newsreader, Libre_Franklin } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import MotionProvider from "@/components/MotionProvider";

// Headings: Newsreader, a text serif with an optical-size axis, so large headlines stay sharp.
// Body: Libre Franklin, a Franklin Gothic revival that sits well next to the heavy cmcg logo.
const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

const franklin = Libre_Franklin({
  variable: "--font-franklin",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.cmcgco.com"),
  title: {
    default: "Commerce Media Consulting Group | B2B GTM Advisory",
    template: "%s | Commerce Media Consulting Group",
  },
  description:
    "Don Knapp helps CEOs and CROs at B2B companies between $2M and $40M in revenue fix positioning, pipeline and forecasting with the Revenue Architecture, a five-part go-to-market operating model.",
  keywords: ["B2B consulting", "go-to-market strategy", "GTM consulting", "revenue growth", "sales playbook"],
  authors: [{ name: "Don Knapp" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Commerce Media Consulting Group",
    title: "Commerce Media Consulting Group | Predictable B2B Growth",
    description: "Build a go-to-market system your board trusts. Don Knapp works with B2B companies between $2M and $40M in revenue.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Commerce Media Consulting Group | Predictable B2B Growth",
    description: "Build a go-to-market system your board trusts. Don Knapp works with B2B companies between $2M and $40M in revenue.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0D2249",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${newsreader.variable} ${franklin.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-white text-ink font-sans antialiased">
        <MotionProvider>
          <a href="#main" className="skip-link">Skip to the main content</a>
          <Navigation />
          <main id="main" className="flex-1">{children}</main>
          <Footer />
        </MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
