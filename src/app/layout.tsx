import type { Metadata } from "next";
import { Playfair_Display, Manrope, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import LoadingScreen from "@/components/LoadingScreen";
import GlobalImageFallback from "@/components/GlobalImageFallback";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-heading", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400","600","700"], variable: "--font-cormorant", display: "swap" });

export const metadata: Metadata = {
  title: "JSMT EXPORT | Quality Agricultural Products • Fresh Fruits • Premium Spices",
  description: "JSMT EXPORT — Quality agricultural products, fresh fruits, premium spices. Professional sourcing & reliable supply from Aurangabad, Maharashtra. Enquire at 7887669999.",
  keywords: ["JSMT EXPORT","Agricultural products Aurangabad","Fresh fruits supplier","Indian spices supplier","Agricultural produce supplier"],
  openGraph: {
    title: "JSMT EXPORT | Quality Agriculture. Trusted Trade.",
    description: "Fresh fruits, premium spices & agricultural produce — professionally sourced. Contact 7887669999.",
    type: "website",
    locale: "en_IN",
  },
  icons: { icon: "/logo.jpg" }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${manrope.variable} ${cormorant.variable} scroll-smooth`}>
      <body className="min-h-screen bg-[#FFFDF7] antialiased overflow-x-hidden">
        <GlobalImageFallback />
        <LoadingScreen />
        <Header />
        <main className="overflow-x-hidden">{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
