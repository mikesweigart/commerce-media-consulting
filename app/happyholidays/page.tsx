import type { Metadata } from "next";
import HappyHolidaysPlayer from "@/components/HappyHolidaysPlayer";

export const metadata: Metadata = {
  title: "Happy Holidays from Commerce Media Consulting Group",
  description:
    "A year-end thank you from Don Knapp and the CMCG team. Gratitude for a remarkable 2026 and a look ahead to new opportunities in 2027.",
  alternates: { canonical: "/happyholidays" },
  robots: { index: false, follow: true },
  openGraph: {
    type: "video.other",
    title: "Happy Holidays from Commerce Media Consulting Group",
    description:
      "A year-end thank you from Don Knapp and the CMCG team. Here's to a remarkable 2026 and a bold new year in 2027.",
    url: "/happyholidays",
    images: [
      {
        url: "/happyholidays-poster.jpg",
        width: 1920,
        height: 1080,
        alt: "Happy Holidays from Commerce Media Consulting Group",
      },
    ],
    videos: [
      {
        url: "https://www.cmcgco.com/happyholidays.mp4",
        width: 1920,
        height: 1080,
        type: "video/mp4",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Happy Holidays from Commerce Media Consulting Group",
    description: "A year-end thank you from Don Knapp and the CMCG team.",
    images: ["/happyholidays-poster.jpg"],
  },
};

export default function HappyHolidaysPage() {
  return <HappyHolidaysPlayer />;
}
