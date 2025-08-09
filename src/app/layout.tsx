import type { Metadata } from "next";
import { Open_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Use Open Sans as the primary sans-serif font. We intentionally map it to
// the same CSS variable that Tailwind's inline theme expects for --font-sans
// to keep the configuration minimal and consistent with the template.
const openSans = Open_Sans({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "CNC Ahşap | Profesyonel CNC Ahşap Çözümleri",
    template: "%s | CNC Ahşap",
  },
  description:
    "En kaliteli ahşap CNC kesim ve dekorasyon ürünleri ile fark yaratıyoruz.",
  metadataBase: new URL("https://example.com"),
  icons: [{ rel: "icon", url: "/favicon.ico" }],
  openGraph: {
    title: "CNC Ahşap | Profesyonel CNC Ahşap Çözümleri",
    description:
      "En kaliteli ahşap CNC kesim ve dekorasyon ürünleri ile fark yaratıyoruz.",
    url: "https://example.com",
    siteName: "CNC Ahşap",
    images: [
      {
        url: "/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "CNC Ahşap",
      },
    ],
    locale: "tr_TR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CNC Ahşap",
    description:
      "En kaliteli ahşap CNC kesim ve dekorasyon ürünleri ile fark yaratıyoruz.",
    images: ["/og-default.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className={`${openSans.variable} ${geistMono.variable} antialiased`}>
        <div className="min-h-screen flex flex-col bg-background text-foreground">
          <Navbar />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
