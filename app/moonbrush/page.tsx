import type { Metadata } from "next";
import localFont from "next/font/local";
import MoonbrushHolidayPlayer from "@/components/MoonbrushHolidayPlayer";

// Moonbrush's own typefaces (Mona Sans and Space Grotesk, both SIL Open Font License).
const mona = localFont({
  src: [
    { path: "./fonts/MonaSans-Light.woff2", weight: "300", style: "normal" },
    { path: "./fonts/MonaSans-Regular.woff2", weight: "400", style: "normal" },
  ],
  variable: "--font-mb-mona",
  display: "swap",
});

const grotesk = localFont({
  src: [{ path: "./fonts/SpaceGrotesk-Bold.woff2", weight: "700", style: "normal" }],
  variable: "--font-mb-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: { absolute: "Happy Holidays from Moonbrush" },
  description: "A holiday thank you from everyone at Moonbrush. Here's to a bright 2027.",
  alternates: { canonical: "/moonbrush" },
  robots: { index: false, follow: true },
  icons: { icon: "/moonbrush/favicon.svg" },
  openGraph: {
    type: "video.other",
    title: "Happy Holidays from Moonbrush",
    description: "A holiday thank you from everyone at Moonbrush. Here's to a bright 2027.",
    url: "/moonbrush",
    siteName: "Moonbrush",
    images: [{ url: "/moonbrush/holiday-poster.jpg", width: 1920, height: 1080, alt: "Happy Holidays from Moonbrush" }],
    videos: [{ url: "https://www.cmcgco.com/moonbrush/holiday.mp4", width: 1920, height: 1080, type: "video/mp4" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Happy Holidays from Moonbrush",
    description: "A holiday thank you from everyone at Moonbrush.",
    images: ["/moonbrush/holiday-poster.jpg"],
  },
};

export default function MoonbrushHolidayPage() {
  return (
    <div className={`${mona.variable} ${grotesk.variable}`}>
      <MoonbrushHolidayPlayer />
    </div>
  );
}
