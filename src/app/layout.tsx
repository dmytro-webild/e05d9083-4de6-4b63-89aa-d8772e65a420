import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { DM_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Rehearse - AI Job Interview Performance Coach',
  description: 'Master your next job interview with Rehearse, the AI-powered performance coach providing mock interviews, instant feedback, and personalized improvement tracking for career success.',
  keywords: ["AI interview coach, mock interviews, job prep, career coach, voice analysis, STAR method, interview feedback, job search app"],
  openGraph: {
    "title": "Rehearse - AI Job Interview Performance Coach",
    "description": "Master your next job interview with Rehearse, the AI-powered performance coach providing mock interviews, instant feedback, and personalized improvement tracking for career success.",
    "url": "https://rehearse.com",
    "siteName": "Rehearse",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-vector/translator-app-screens_23-2148649628.jpg",
        "alt": "Rehearse AI App Dashboard"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Rehearse - AI Job Interview Performance Coach",
    "description": "Master your next job interview with Rehearse, the AI-powered performance coach providing mock interviews, instant feedback, and personalized improvement tracking for career success.",
    "images": [
      "http://img.b2bpic.net/free-vector/translator-app-screens_23-2148649628.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${dmSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
