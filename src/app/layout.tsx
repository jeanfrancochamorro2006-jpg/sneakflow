import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SneakFlow | Camina con estilo, destaca con confianza",
  description: "Descubre zapatillas exclusivas diseñadas para quienes buscan comodidad, calidad y personalidad. Compra las mejores zapatillas urbanas, deportivas y casuales con atención directa por WhatsApp.",
  keywords: ["zapatillas urbanas", "zapatillas deportivas", "sneakers premium", "comprar zapatillas", "SneakFlow", "calzado casual", "zapatillas Perú"],
  openGraph: {
    title: "SneakFlow | Tienda de Zapatillas Premium",
    description: "Camina con estilo, destaca con confianza. Catálogo exclusivo de zapatillas con asesoría personalizada vía WhatsApp.",
    url: "https://sneakflow.com",
    siteName: "SneakFlow",
    images: [
      {
        url: "/images/hero-sneaker.png",
        width: 1200,
        height: 630,
        alt: "SneakFlow Premium Sneakers",
      },
    ],
    locale: "es_PE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
