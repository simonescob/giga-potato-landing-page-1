import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/lib/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI-first Sales: Transform B2B Lead Scoring, Outreach & Pipeline Forecasting",
  description: "AI-first Sales digital download - Transform B2B lead scoring, outreach personalization, and pipeline forecasting to 2x qualified leads and 1.7x closed-won rates in 90 days.",
  keywords: "AI-first sales digital download, B2B lead scoring AI tool, AI-powered outreach personalization, pipeline forecasting AI, convert sales leads with AI, AI sales transformation, B2B sales automation",
  openGraph: {
    title: "AI-first Sales: Transform B2B Lead Scoring, Outreach & Pipeline Forecasting",
    description: "Transform B2B lead scoring, outreach personalization, and pipeline forecasting to 2x qualified leads and 1.7x closed-won rates in 90 days with AI-first Sales digital download.",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "AI-first Sales - B2B Sales Transformation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI-first Sales: Transform B2B Lead Scoring, Outreach & Pipeline Forecasting",
    description: "Transform B2B lead scoring, outreach personalization, and pipeline forecasting to 2x qualified leads and 1.7x closed-won rates in 90 days with AI-first Sales digital download.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                const theme = localStorage.getItem('theme');
                const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                const initialTheme = theme || systemTheme;
                
                if (initialTheme === 'dark') {
                  document.documentElement.classList.add('dark');
                }
              })();
            `,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider defaultTheme="system" storageKey="theme">
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
