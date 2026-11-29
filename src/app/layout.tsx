import type { Metadata } from "next";
import { Poppins, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Suraj Kumar Pandey | PeopleSoft Technical Developer",
  description:
    "Portfolio of Suraj Kumar Pandey — PeopleSoft Technical Developer specializing in PeopleCode, Application Engine, Fluid Pages, SQL Optimization, Python, and AI.",
  keywords: [
    "PeopleSoft Technical Developer",
    "PeopleCode",
    "Application Engine",
    "Fluid Pages",
    "SQL Query Optimization",
    "Python Developer",
    "Django",
    "Portfolio",
    "Suraj Kumar Pandey",
  ],
  authors: [{ name: "Suraj Kumar Pandey" }],
  creator: "Suraj Kumar Pandey",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://portfolio-xi-lake-58.vercel.app/",
    title: "Suraj Kumar Pandey | PeopleSoft Technical Developer",
    description:
      "Portfolio showcasing PeopleSoft ERP development, Application Engine, Fluid Pages, SQL optimization, and Python/AI projects.",
    siteName: "Suraj Kumar Pandey Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Suraj Kumar Pandey | PeopleSoft Technical Developer",
    description:
      "Portfolio showcasing PeopleSoft ERP development, Application Engine, Fluid Pages, SQL optimization, and Python/AI projects.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${poppins.variable} ${spaceGrotesk.variable} antialiased`}
      >
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
