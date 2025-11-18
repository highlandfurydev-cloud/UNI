import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { universityData } from "@/data/university";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: universityData.name,
    template: `%s | ${universityData.name}`,
  },
  description: universityData.description,
  keywords: [
    "university",
    "education",
    "technology",
    "engineering",
    "Nigeria",
    "higher education",
    "research",
    "innovation"
  ],
  authors: [{ name: universityData.name }],
  creator: universityData.name,
  publisher: universityData.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: universityData.website,
    title: universityData.name,
    description: universityData.description,
    siteName: universityData.name,
  },
  twitter: {
    card: "summary_large_image",
    title: universityData.name,
    description: universityData.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
