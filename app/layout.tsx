import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://wdd430-portfolio-orpin.vercel.app"),
  title: {
    default: "Emiliano Rivero | Software Developer",
    template: "%s | Emiliano Rivero",
  },
  description:
    "Explore Emiliano Rivero's software development portfolio: modern web applications, APIs, backend systems, and academic projects.",
  keywords: ["Emiliano Rivero", "software developer", "Next.js", "TypeScript", "web development", "PostgreSQL", "portfolio"],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Emiliano Rivero | Software Developer",
    title: "Emiliano Rivero | Software Developer",
    description: "Modern web applications, APIs, backend systems, and academic software projects.",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Emiliano Rivero — Software Development Portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Emiliano Rivero | Software Developer",
    description: "Modern web applications, APIs, and academic projects.",
    images: ["/opengraph-image.png"],
  },
  icons: { icon: "/favicon.ico" },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-slate-950 text-slate-100">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}

