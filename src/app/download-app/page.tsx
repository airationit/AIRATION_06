import { siteConfig } from "@/config/site";
import type { Metadata } from "next";
import { DownloadAppContent } from "@/components/download-app/download-app-content";

export const metadata: Metadata = {
  title: "Download Hirance Mobile App | Swipe. Match. Get Hired.",
  description:
    "Download the Hirance Android App to swipe right on verified jobs in Bangalore, Lucknow, Mumbai, Delhi NCR, and remote. Apply in 1 second with instant AI match scores.",
  keywords: [
    "download Hirance app",
    "Hirance Android app download",
    "Hirance APK download",
    "swipe hiring app India",
    "Tinder style job app",
    "best job search app India",
    "apply jobs without resume app",
  ],
  alternates: {
    canonical: "https://hirance.com/download-app",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://hirance.com/download-app",
    title: "Download Hirance Mobile App | Swipe. Match. Get Hired.",
    description:
      "Download the Hirance Mobile App. Form-free job search, 1-tap swipe application, and direct HR chats.",
    siteName: "Hirance",
    images: [
      {
        url: `${siteConfig.url}/images/hirance-social.png`,
        width: 1200,
        height: 630,
        alt: "Download Hirance App",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Download Hirance Mobile App | Swipe. Match. Get Hired.",
    description:
      "Find verified jobs, apply with a swipe, and connect with employers on the Hirance app.",
    images: [
      {
        url: `${siteConfig.url}/images/hirance-social.png`,
        alt: "Find jobs and apply with Hirance",
      },
    ],
  },
};

export default function DownloadAppPage() {
  return <DownloadAppContent />;
}
