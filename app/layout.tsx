import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "SOLUTIC.TECH | Energize Your Business",
  description:
    "SOLUTIC est une société congolaise basée à Lubumbashi, spécialisée dans les services informatiques : gestion de projets, conseil, infogérance, génie logiciel, intégration de systèmes, formations et vente d'accessoires informatiques.",
  keywords: [
    "SOLUTIC",
    "informatique",
    "Lubumbashi",
    "RDC",
    "Congo",
    "gestion de projets informatiques",
    "infogérance",
    "génie logiciel",
    "formations informatiques",
    "accessoires informatiques",
  ],
  authors: [{ name: "SOLUTIC" }],
  creator: "SOLUTIC.TECH",
  publisher: "SOLUTIC.TECH",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "fr_CD",
    url: "https://www.solutic.tech",
    siteName: "SOLUTIC.TECH",
    title: "SOLUTIC.TECH | Energize Your Business",
    description:
      "Votre partenaire technologique de confiance pour propulser la croissance de votre entreprise.",
    images: [
      {
        url: "https://www.solutic.tech/android-chrome-512x512.png",
        width: 512,
        height: 512,
        alt: "SOLUTIC.TECH Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SOLUTIC.TECH | Energize Your Business",
    description:
      "Votre partenaire technologique de confiance pour propulser la croissance de votre entreprise.",
    images: ["https://www.solutic.tech/android-chrome-512x512.png"],
  },
  verification: {
    google: "",
  },
  alternates: {
    canonical: "https://www.solutic.tech",
  },
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: ["/favicon-32x32.png"],
  },
  manifest: "/site.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "SOLUTIC.TECH",
  },
  formatDetection: {
    telephone: true,
    date: true,
    address: true,
    email: true,
    url: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={inter.variable}>
      <body className="font-sans antialiased min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
