import type { Metadata } from "next";

import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteTitle = "Görkem Serin — Polymath Archive";

const siteDescription =
  "Görkem Serin’in web geliştirme, videography, oyun geliştirme, tasarım ve yaratıcı teknoloji alanlarındaki seçili çalışmalarını bir araya getiren kişisel arşivi.";

export const metadata: Metadata = {
  metadataBase: new URL("https://polymath.gorkemserin.com"),

  title: siteTitle,

  description: siteDescription,

  applicationName: "Polymath Archive",

  authors: [
    {
      name: "Görkem Serin",
      url: "https://www.gorkemserin.com",
    },
  ],

  creator: "Görkem Serin",

  publisher: "Görkem Serin",

  category: "Portfolio",

  keywords: [
    "Görkem Serin",
    "Frontend Engineer",
    "Full Stack Developer",
    "Web Developer",
    "Web Architect",
    "React",
    "Next.js",
    "TypeScript",
    "Video Editor",
    "Videography",
    "Creative Developer",
    "Portfolio",
  ],

  icons: {
    icon: [
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    shortcut: "/icon.svg",
  },

  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://polymath.gorkemserin.com",
    siteName: "Görkem Serin — Polymath Archive",
    title: siteTitle,
    description: siteDescription,
  },

  twitter: {
    card: "summary",
    title: siteTitle,
    description: siteDescription,
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${geistSans.variable} ${geistMono.variable} h-full bg-black antialiased`}
    >
      <body className="flex min-h-full flex-col bg-black">
        {children}
      </body>
    </html>
  );
}