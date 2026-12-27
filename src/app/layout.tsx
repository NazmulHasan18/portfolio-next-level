import type { Metadata } from "next";
import "./globals.css";
import { DM_Serif_Display, DM_Sans, DM_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import ScrollProgress from "@/components/ScrollProgress";
import PremiumEffects from "@/components/PremiumEffects";
import { CursorProvider } from "@/hooks/useCursor";
import { CustomCursor } from "@/components/interactive/CustomCursor";
import { getExperienceYears } from "@/data/experience";

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nazmul Hasan - Full Stack Engineer",
  description:
    `Nazmul Hasan is a Full Stack Engineer with ${getExperienceYears()}+ years of experience building SaaS products with Next.js, React, Node.js, and MongoDB. His work includes AI workflows, integrations, APIs, performance, and security.`,
  keywords: [
    "Nazmul Hasan",
    "Fullstack Developer",
    "SaaS Product Engineer",
    "AI Integrations",
    "ATS Integrations",
    "Candidate Sourcing",
    "Outreach Automation",
    "Interview Scheduling",
    "Web Developer",
    "Next.js Developer",
    "React Developer",
    "Node.js Developer",
    "MongoDB",
    "JavaScript Developer",
    "TypeScript Developer",
    "Portfolio",
  ],
  authors: [{ name: "Nazmul Hasan" }],
  creator: "Nazmul Hasan",

  openGraph: {
    title: "Nazmul Hasan - Full Stack Engineer",
    description: "Full Stack Engineer building SaaS products, AI workflows, integrations, and performant APIs.",
    url: "https://your-domain.com", // replace with your domain
    siteName: "Nazmul Hasan Portfolio",
    type: "website",
    locale: "en_US",
  },

  twitter: {
    card: "summary_large_image",
    title: "Nazmul Hasan - Full Stack Engineer",
    description: "Full Stack Engineer building SaaS products, AI workflows, integrations, and performant APIs.",
    creator: "@yourhandle", // optional
  },
  icons: {
    icon: "/favicon.png",
  },

  metadataBase: new URL("https://your-domain.com"), // replace
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${dmSerif.variable} ${dmSans.variable} ${dmMono.variable} antialiased font-body min-h-screen bg-light-bg dark:bg-dark-bg transition-colors duration-300`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange={false}
        >
          <CursorProvider>
            <PremiumEffects />
            <CustomCursor />
            <ScrollProgress />
            {children}
          </CursorProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
