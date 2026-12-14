import type { Metadata } from "next";
import {
  Poppins,
  Outfit,
  Playfair_Display,
  Geist_Mono,
} from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/molecules";
import Head from "next/head";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

const poppinsSerif = Poppins({
  variable: "--font-poppins-serif",
  subsets: ["latin"],
  weight: "700",
});

const outfitSans = Outfit({
  variable: "--font-outfit-sans",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: {
    default: "Vipul Patel | Senior Software Engineer",
    template: "%s | Vipul Patel",
  },
  description:
    "Vipul Patel is a Senior Software Engineer specializing in React, Angular, TypeScript, Node.js, AWS, and Generative AI solutions.",
  alternates: {
    canonical: "/",
  },
  authors: [{ name: "Vipul Kumar Patel" }],
  keywords: [
    "Vipul Kumar Patel",
    "Vipul Patel Portfolio",
    "Vipul Patel",
    "Vipul Software Engineer",
    "Vipul Patel Senior Software Engineer",
    "Fullstack Developer",
    "Frontend Developer",
    "Backend Developer",
    "Software Engineer",
    "React Developer",
    "Next.js Developer",
    "JavaScript Developer",
    "TypeScript Developer",
    "Node.js Developer",
    "Express.js Developer",
    "Software Engineer",
    "Developer Portfolio",
    "Modern Portfolio",
    "Freelance Developer",
    "Mern Stack Developer",
    "Remote Developer",
    "Angular Developer",
    "Generative AI Engineer",
    "LangChain Developer",
    "Python Developer",
  ],
  abstract:
    "I'm Vipul Kumar Patel, a Senior Software Engineer building performant, scalable web applications and Generative AI solutions with React, Angular, TypeScript, Python, Node.js, AWS, LangChain, and OpenAI APIs.",
  creator: "Vipul Kumar Patel",
  applicationName: "Vipul Kumar Patel Portfolio",
  category: "Technology",
  publisher: "Vipul Kumar Patel",
  openGraph: {
    title: "Vipul Patel | Senior Software Engineer",
    description:
      "Portfolio of Vipul Patel, a Senior Software Engineer building scalable web applications, Angular and React products, and Generative AI solutions.",
    siteName: "Vipul Kumar Patel Portfolio",
    type: "website",
    countryName: "India",
    images: [
      {
        url: "/profile-pic-2.png",
        width: 512,
        height: 512,
        alt: "Vipul Patel - Senior Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vipul Patel | Senior Software Engineer",
    description:
      "Portfolio of Vipul Patel: React, Angular, TypeScript, Node.js, AWS, and Generative AI engineer.",
    images: ["/profile-pic-2.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Vipul Kumar Patel",
              alternateName: ["Vipul Patel", "Vipul"],
              url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
              image: "/profile-pic-2.png",
              sameAs: [
                process.env.NEXT_PUBLIC_LINKEDIN_URL ??
                  "https://www.linkedin.com/in/vipul-p-46171118a/",
                process.env.NEXT_PUBLIC_GITHUB_URL ??
                  "https://github.com/vipulkumar2002",
                process.env.NEXT_PUBLIC_FACEBOOK_URL ??
                  "https://www.facebook.com/vipul.patel.393187",
              ],
              jobTitle: "Senior Software Engineer",
              worksFor: {
                "@type": "Organization",
                name: "Ksolves India Limited",
              },
              description:
                "Senior Software Engineer specializing in React, Angular, TypeScript, Python, Node.js, AWS, and Generative AI solutions.",
              knowsAbout: [
                "React",
                "Angular",
                "TypeScript",
                "Python",
                "Node.js",
                "Generative AI",
                "LangChain",
                "AWS",
              ],
            }),
          }}
        />
      </Head>
      <body
        className={`${poppinsSerif.variable} ${outfitSans.variable} ${playfairDisplay.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
